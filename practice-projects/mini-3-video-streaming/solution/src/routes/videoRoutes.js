const fs = require('fs');
const path = require('path');
const router = require('express').Router();
const Video = require('../models/Video');

const VIDEO_DIR = path.join(__dirname, '..', '..', 'media', 'videos');

// GET /api/videos            -> list every video (newest first)
// GET /api/videos?q=guitar   -> search by title
// GET /api/videos?sort=views -> trending (most viewed first)
router.get('/', async (req, res) => {
  const filter = req.query.q ? { title: { $regex: req.query.q, $options: 'i' } } : {};
  const sort = req.query.sort === 'views' ? { views: -1 } : { createdAt: -1 };
  res.json(await Video.find(filter).sort(sort));
});

// GET /api/videos/:id   -> one video's details
router.get('/:id', async (req, res) => {
  const video = await Video.findById(req.params.id);
  if (!video) return res.status(404).json({ message: 'Video not found' });
  res.json(video);
});

// POST /api/videos/:id/view  -> count a view
router.post('/:id/view', async (req, res) => {
  const video = await Video.findByIdAndUpdate(req.params.id, { $inc: { views: 1 } }, { new: true });
  if (!video) return res.status(404).json({ message: 'Video not found' });
  res.json({ views: video.views });
});

// POST /api/videos/:id/like  -> like a video
router.post('/:id/like', async (req, res) => {
  const video = await Video.findByIdAndUpdate(req.params.id, { $inc: { likes: 1 } }, { new: true });
  if (!video) return res.status(404).json({ message: 'Video not found' });
  res.json({ likes: video.likes });
});

// GET /api/videos/:id/stream  -> send the video in small pieces ("chunks")
// The browser's <video> tag asks for a "Range" (e.g. bytes=0-) and we reply with status 206.
router.get('/:id/stream', async (req, res) => {
  const video = await Video.findById(req.params.id);
  if (!video) return res.status(404).json({ message: 'Video not found' });

  const filePath = path.join(VIDEO_DIR, path.basename(video.filename));
  if (!fs.existsSync(filePath)) return res.status(404).json({ message: 'Video file missing' });
  const fileSize = fs.statSync(filePath).size;
  const range = req.headers.range;

  if (!range) {                                   // no range: send the whole file
    res.writeHead(200, { 'Content-Length': fileSize, 'Content-Type': 'video/mp4' });
    return fs.createReadStream(filePath).pipe(res);
  }

  const CHUNK = 1024 * 1024;                      // 1 MB at a time
  const start = Number(range.replace(/bytes=/, '').split('-')[0]);
  const end = Math.min(start + CHUNK - 1, fileSize - 1);
  res.writeHead(206, {                            // 206 = "Partial Content"
    'Content-Range': `bytes ${start}-${end}/${fileSize}`,
    'Accept-Ranges': 'bytes',
    'Content-Length': end - start + 1,
    'Content-Type': 'video/mp4',
  });
  fs.createReadStream(filePath, { start, end }).pipe(res);
});

module.exports = router;

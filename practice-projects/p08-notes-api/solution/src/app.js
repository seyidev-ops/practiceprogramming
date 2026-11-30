const express = require('express');
const Note = require('./Note');

const app = express();
app.use(express.json());

// CREATE  - POST /notes
app.post('/notes', async (req, res) => {
  const note = await Note.create({ title: req.body.title, body: req.body.body, pinned: req.body.pinned });
  res.status(201).json(note);                         // 201 = Created
});

// READ ALL - GET /notes   (optional ?search=word)
app.get('/notes', async (req, res) => {
  const filter = req.query.search ? { title: { $regex: req.query.search, $options: 'i' } } : {};
  res.json(await Note.find(filter).sort({ pinned: -1, updatedAt: -1 }));
});

// READ ONE - GET /notes/:id
app.get('/notes/:id', async (req, res) => {
  const note = await Note.findById(req.params.id);
  if (!note) return res.status(404).json({ message: 'Note not found' });   // 404 = Not Found
  res.json(note);
});

// UPDATE - PUT /notes/:id
app.put('/notes/:id', async (req, res) => {
  const note = await Note.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!note) return res.status(404).json({ message: 'Note not found' });
  res.json(note);
});

// DELETE - DELETE /notes/:id
app.delete('/notes/:id', async (req, res) => {
  const note = await Note.findByIdAndDelete(req.params.id);
  if (!note) return res.status(404).json({ message: 'Note not found' });
  res.status(204).end();                              // 204 = No Content
});

// Error handler: bad ids and validation problems become 400 (Bad Request)
app.use((err, req, res, next) => {  // eslint-disable-line no-unused-vars
  const status = ['ValidationError', 'CastError'].includes(err.name) ? 400 : 500;
  res.status(status).json({ message: err.message });
});

module.exports = app;

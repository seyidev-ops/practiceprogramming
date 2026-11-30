const { Schema, model } = require('mongoose');

const noteSchema = new Schema({
  title: { type: String, required: [true, 'A note needs a title'], trim: true, maxlength: 100 },
  body: { type: String, default: '' },
  pinned: { type: Boolean, default: false },
}, { timestamps: true });   // adds createdAt and updatedAt automatically

module.exports = model('Note', noteSchema);

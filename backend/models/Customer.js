const mongoose = require('mongoose');

const CustomerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  company: { type: String },
  email: { type: String, required: true },
  phone: { type: String },
  notes: { type: String },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // owner of record
}, { timestamps: true });

module.exports = mongoose.model('Customer', CustomerSchema);

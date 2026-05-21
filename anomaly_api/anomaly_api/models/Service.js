// models/Service.js
const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema(
  {
    designation: { type: String, required: true, trim: true, unique: true }
  },
  { timestamps: true }
);

serviceSchema.virtual('id').get(function () {
  return this._id.toHexString();
});
serviceSchema.set('toJSON', { virtuals: true, versionKey: false, transform: (_, ret) => { delete ret._id; } });

module.exports = mongoose.model('Service', serviceSchema);

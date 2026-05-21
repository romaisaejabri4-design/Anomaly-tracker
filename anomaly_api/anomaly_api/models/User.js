// models/User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true, trim: true },
    password: { type: String, required: true },
    type: { type: String, enum: ['admin', 'technicien'], required: true, default: 'admin' }
  },
  { timestamps: true }
);

// virtual "id" (string) au lieu de _id ObjectId
userSchema.virtual('id').get(function () {
  return this._id.toHexString();
});
userSchema.set('toJSON', { virtuals: true, versionKey: false, transform: (_, ret) => { delete ret._id; } });

module.exports = mongoose.model('User', userSchema);

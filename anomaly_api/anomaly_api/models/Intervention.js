// models/Intervention.js
const mongoose = require('mongoose');
const { Schema } = mongoose;

const interventionSchema = new Schema(
  {
    // FK -> Service
    idService: { type: Schema.Types.ObjectId, ref: 'Service', required: true },

    // Infos déclaration
    nature_panne: { type: String, default: '' },
    photo_panne: { type: String, default: '' }, // URL ou chemin

    mle_admin: { type: String, default: '' },
    nom_admin: { type: String, default: '' },
    prenom_admin: { type: String, default: '' },

    date_declaration: { type: Date, default: Date.now },

    // Suivi / résolution
    date_resolution: { type: Date, default: null },

    mle_technicien: { type: String, default: '' },
    nom_technicien: { type: String, default: '' },
    prenom_technicien: { type: String, default: '' },

    rapport_intervention: { type: String, default: '' },
    photo_resolution: { type: String, default: '' }, // URL ou chemin

    // Etat: en attente / en cours / résolu
    etat: { type: String, enum: ['en cours', 'resolu', 'non resolu'], default: 'en cours', index: true }
  },
  { timestamps: true }
);

// quelques index utiles
interventionSchema.index({ idService: 1, etat: 1, date_declaration: -1 });

// virtual "id"
interventionSchema.virtual('id').get(function () {
  return this._id.toHexString();
});
interventionSchema.set('toJSON', { virtuals: true, versionKey: false, transform: (_, ret) => { delete ret._id; } });

module.exports = mongoose.model('Intervention', interventionSchema);

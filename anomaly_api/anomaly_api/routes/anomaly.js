// // routes/interventions.routes.js
// const express = require('express');
// const mongoose = require('mongoose');
// const auth = require('../middleware/auth');
// const Intervention = require('../models/Intervention');
// const Service = require('../models/Service');

// const router = express.Router();

// /**
//  * GET /api/interventions
//  * Optionnel: ?etat=en_attente|en_cours|resolu&?idService=<ObjectId>
//  */
// router.get('/anomaly', auth, async (req, res) => {
//   try {
//     const rows = await Intervention
//       .find({})                                  // ⬅️ important
//       .populate({ path: 'idService', select: 'designation' }); // renvoie l’objet Service
//     res.json(rows);
//   } catch (err) {
//     console.error('List interventions error:', err);
//     res.status(500).json({ message: 'Erreur serveur.' });
//   }
// });


// /**
//  * POST /api/interventions
//  * Body (admin):
//  * { idService, titre, nature_panne?, photo_panne?, mle_admin?, nom_admin?, prenom_admin? }
//  * Les champs technicien restent vides ici.
//  */
// router.post('/addAnomaly', auth, async (req, res) => {
//   try {
//     if (req.user?.type !== 'admin') {
//       return res.status(403).json({ message: 'Réservé aux administrateurs.' });
//     }

//     const {
//       idService,
//       titre,
//       nature_panne = '',
//       photo_panne = '',
//       mle_admin = '',
//       nom_admin = '',
//       prenom_admin = ''
//     } = req.body || {};

//     if (!idService || !mongoose.Types.ObjectId.isValid(idService)) {
//       return res.status(400).json({ message: 'idService invalide.' });
//     }
//     if (!titre || typeof titre !== 'string') {
//       return res.status(400).json({ message: 'titre est requis.' });
//     }

//     // vérifier que le service existe
//     const svc = await Service.findById(idService);
//     if (!svc) return res.status(400).json({ message: 'Service introuvable.' });

//     const doc = await Intervention.create({
//       idService,
//       titre,
//       nature_panne,
//       photo_panne,
//       mle_admin,
//       nom_admin,
//       prenom_admin,
//       etat: 'en cours',
//     });

//     const populated = await doc.populate('idService', 'designation');
//     res.status(201).json(populated);
//   } catch (err) {
//     console.error('Create intervention error:', err);
//     res.status(500).json({ message: 'Erreur serveur.' });
//   }
// });

// /**
//  * PATCH /api/interventions/:id/technician
//  * Body (technicien):
//  * { mle_technicien?, nom_technicien?, prenom_technicien?, rapport_intervention?, photo_resolution?, etat? }
//  * - etat ∈ ['en_attente','en_cours','resolu']
//  * - si etat passe à 'resolu' et pas de date_resolution fournie → on met maintenant.
//  */
// router.post('/updateAnomaly', auth, async (req, res) => {
//   try {


//     const { id , type} = req.body;

//     if (type !== 'technicien') {
//       return res.status(403).json({ message: 'Réservé aux techniciens.' });
//     }

//     if (!mongoose.Types.ObjectId.isValid(id)) {
//       return res.status(400).json({ message: 'ID invalide.' });
//     }

//     const {
//       mle_technicien,
//       nom_technicien,
//       prenom_technicien,
//       rapport_intervention,
//       photo_resolution,
//       etat
//     } = req.body || {};

//     const allowedEtat = ['en cours', 'non resolu', 'resolu'];
//     if (etat && !allowedEtat.includes(etat)) {
//       return res.status(400).json({ message: 'etat invalide.' });
//     }

//     const update = {};
//     if (mle_technicien !== undefined) update.mle_technicien = mle_technicien;
//     if (nom_technicien !== undefined) update.nom_technicien = nom_technicien;
//     if (prenom_technicien !== undefined) update.prenom_technicien = prenom_technicien;
//     if (rapport_intervention !== undefined) update.rapport_intervention = rapport_intervention;
//     if (photo_resolution !== undefined) update.photo_resolution = photo_resolution;
//     if (etat !== undefined) {update.etat = etat;}
//     update.date_resolution = new Date();
//     if (Object.keys(update).length === 0) {
//       return res.status(400).json({ message: 'Aucune donnée à mettre à jour.' });
//     }

//     const doc = await Intervention.findByIdAndUpdate(id, update, { new: true });
//     if (!doc) return res.status(404).json({ message: 'Intervention introuvable.' });

//     const populated = await doc.populate('idService', 'designation');
//     res.json(populated);
//   } catch (err) {
//     console.error('Technician update error:', err);
//     res.status(500).json({ message: 'Erreur serveur.' });
//   }
// });

// module.exports = router;


// routes/interventions.routes.js
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const fs = require('fs');
const multer = require('multer');

const auth = require('../middleware/auth');
const Intervention = require('../models/Intervention');
const Service = require('../models/Service');

const router = express.Router();

// --- Dossiers uploads ---
const UPLOAD_BASE = path.join(__dirname, '..', 'uploads');
const DIR_ANOMALIES = path.join(UPLOAD_BASE, 'anomalies');
const DIR_RESOLUTIONS = path.join(UPLOAD_BASE, 'resolutions');
fs.mkdirSync(DIR_ANOMALIES, { recursive: true });
fs.mkdirSync(DIR_RESOLUTIONS, { recursive: true });

// --- Multer storage: destination selon le champ, nom de fichier safe + suffixe unique ---
const storage = multer.diskStorage({
  destination: (_req, file, cb) => {
    if (file.fieldname === 'photo_resolution') return cb(null, DIR_RESOLUTIONS);
    return cb(null, DIR_ANOMALIES); // par défaut: photo_panne
  },
  filename: (_req, file, cb) => {
    const original = (file.originalname || 'file').replace(/[^\w.\-]+/g, '_');
    const dot = original.lastIndexOf('.');
    const base = (dot > -1 ? original.slice(0, dot) : original).slice(0, 80);
    const ext = dot > -1 ? original.slice(dot).toLowerCase() : '';
    const unique = Date.now().toString(36);
    cb(null, `${base || 'img'}_${unique}${ext}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB
});



// ==============================
// ==============================
router.get('/anomaly', auth, async (req, res) => {
  try {
    const rows = await Intervention
      .find({})                                  // ⬅️ important
      .populate({ path: 'idService', select: 'designation' }); // renvoie l’objet Service
    res.json(rows);
  } catch (err) {
    console.error('List interventions error:', err);
    res.status(500).json({ message: 'Erreur serveur.' });
  }
});

// ==============================
// POST /api/addAnomaly  (admin)
// FormData (multipart):
//  - serviceDesignation (OBLIGATOIRE)
//  - titre? (sinon fabriqué depuis nature_panne)
//  - nature_panne, mle_admin, nom_admin, prenom_admin
//  - etat?  ("en cours" accepté -> normalisé "en_cours")
//  - createdAt? (Date ISO)
//  - photo_panne (file)
// ==============================
router.post('/addAnomaly', auth, upload.single('photo_panne'), async (req, res) => {
  try {
    if (req.user?.type !== 'admin') {
      return res.status(403).json({ message: 'Réservé aux administrateurs.' });
    }


    const {
      serviceType,
      nature_panne = '',
      mle_admin = '',
      nom_admin = '',
      prenom_admin = '',
      createdAt,
    } = req.body || {};

    if (!serviceType || typeof serviceType !== 'string') {
      return res.status(400).json({ message: 'service est requis.' });
    }

    const svc = await Service.findOne({ designation: serviceType.trim() });
    if (!svc) return res.status(400).json({ message: 'Service introuvable.' });

    // chemin web de l'image panne
    let photo_panne_path = '';
    if (req.file) {
      photo_panne_path = `/uploads/anomalies/${req.file.filename}`;
    }

   
    const finalEtat = 'en cours';
    const date_declaration = createdAt ? new Date(createdAt) : new Date();

    const doc = await Intervention.create({
      idService: svc._id,
      nature_panne,
      photo_panne: photo_panne_path,
      mle_admin,
      nom_admin,
      prenom_admin,
      etat: finalEtat,
      date_declaration
    });

    const populated = await doc.populate('idService', 'designation');
    res.status(201).json(populated);
  } catch (err) {
    console.error('Create intervention error:', err);
    res.status(500).json({ message: 'Erreur serveur.' });
  }
});

// ==============================
// POST /api/updateAnomaly  (technicien)
// FormData (multipart):
//  - id (OBLIGATOIRE)  -> id de l'intervention à modifier
//  - mle_technicien?, nom_technicien?, prenom_technicien?
//  - rapport_intervention?, etat? ("resolu" => date_resolution = now)
//  - photo_resolution (file)
// ==============================
router.post('/updateAnomaly', auth, upload.single('photo_resolution'), async (req, res) => {
  try {
    // if (req.user?.type !== 'technicien') {
    //   return res.status(403).json({ message: 'Réservé aux techniciens.' });
    // }

    console.log(req.body);
    
    const { id } = req.body || {};
    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'ID invalide.' });
    }

    const {
      mle_technicien,
      nom_technicien,
      prenom_technicien,
      rapport_intervention,
      etat
    } = req.body || {};

    const update = {};

    if (mle_technicien !== undefined) update.mle_technicien = mle_technicien;
    if (nom_technicien !== undefined) update.nom_technicien = nom_technicien;
    if (prenom_technicien !== undefined) update.prenom_technicien = prenom_technicien;
    if (rapport_intervention !== undefined) update.rapport_intervention = rapport_intervention;

    if (req.file) {
      update.photo_resolution = `/uploads/resolutions/${req.file.filename}`;
    }

     if (etat !== undefined) {update.etat = etat;}
     update.date_resolution = new Date();

    if (Object.keys(update).length === 0) {
      return res.status(400).json({ message: 'Aucune donnée à mettre à jour.' });
    }

    const doc = await Intervention.findByIdAndUpdate(id, update, { new: true });
    if (!doc) return res.status(404).json({ message: 'Intervention introuvable.' });

    const populated = await doc.populate('idService', 'designation');
    res.json(populated);
  } catch (err) {
    console.error('Technician update error:', err);
    res.status(500).json({ message: 'Erreur serveur.' });
  }
});


router.post('/deleteAnomaly', auth, async (req, res) => {
  try {
    if (req.user?.type !== 'admin') {
      return res.status(403).json({ message: 'Réservé aux administrateurs.' });
    }

    const { id } = req.body || {};
    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'ID invalide.' });
    }

    const doc = await Intervention.findById(id);
    if (!doc) return res.status(404).json({ message: 'Intervention introuvable.' });

    const safeUnlink = (absPath) => {
      try {
        if (absPath && fs.existsSync(absPath)) fs.unlinkSync(absPath);
      } catch (e) {
        console.warn('⚠️ Suppression fichier échouée:', absPath, e?.message);
      }
    };
    const toDiskPath = (webPath) => {
      if (!webPath || typeof webPath !== 'string') return null;
      const rel = webPath.replace(/^\/?uploads[\\/]/, '');
      return path.join(UPLOAD_BASE, rel);
    };

    await Intervention.findByIdAndDelete(id);
    safeUnlink(toDiskPath(doc.photo_panne));
    safeUnlink(toDiskPath(doc.photo_resolution));

    return res.status(200).json({ message: 'Anomalie supprimée avec succès.' });
  } catch (err) {
    console.error('Delete intervention error:', err);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
});



// ==============================
// POST /api/updateAnomalyAdmin  (admin)
// FormData (multipart):
//  - id (OBLIGATOIRE)
//  - serviceType?           (string -> désignation du service)
//  - nature_panne?          (string)
//  - mle_admin?, nom_admin?, prenom_admin? (strings)
//  - createdAt?             (Date ISO) -> mettra à jour date_declaration
//  - photo_panne            (file) -> remplace l'ancienne et la supprime du disque
//  - remove_photo_panne?    ('1' | 'true') -> supprime la photo existante sans en envoyer une nouvelle
// ==============================
router.post('/updateAnomalyAdmin', auth, upload.single('photo_panne'), async (req, res) => {
  try {
    if (req.user?.type !== 'admin') {
      return res.status(403).json({ message: 'Réservé aux administrateurs.' });
    }

    const { id } = req.body || {};
    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'ID invalide.' });
    }

    // Récupérer le doc existant pour gérer la suppression/remplacement d'image
    const current = await Intervention.findById(id);
    if (!current) return res.status(404).json({ message: 'Intervention introuvable.' });

    const {
      serviceType,
      nature_panne,
      mle_admin,
      nom_admin,
      prenom_admin,
      createdAt,
      remove_photo_panne
    } = req.body || {};

    const update = {};

    // Service (via designation)
    if (typeof serviceType === 'string' && serviceType.trim()) {
      const svc = await Service.findOne({ designation: serviceType.trim() });
      if (!svc) return res.status(400).json({ message: 'Service introuvable.' });
      update.idService = svc._id;
    }

    if (nature_panne !== undefined) update.nature_panne = nature_panne;
    if (mle_admin !== undefined)    update.mle_admin = mle_admin;
    if (nom_admin !== undefined)    update.nom_admin = nom_admin;
    if (prenom_admin !== undefined) update.prenom_admin = prenom_admin;

    // date_declaration (si tu veux garder l’historique, ne l’expose pas; ici on assume que l’admin peut corriger)
    if (createdAt) {
      const d = new Date(createdAt);
      if (!isNaN(d.getTime())) update.date_declaration = d;
      else return res.status(400).json({ message: 'createdAt invalide.' });
    }

    // Helpers fichiers
    const safeUnlink = (absPath) => {
      try {
        if (absPath && fs.existsSync(absPath)) fs.unlinkSync(absPath);
      } catch (e) {
        console.warn('⚠️ Suppression fichier échouée:', absPath, e?.message);
      }
    };
    const toDiskPath = (webPath) => {
      if (!webPath || typeof webPath !== 'string') return null;
      const rel = webPath.replace(/^\/?uploads[\\/]/, '');
      return path.join(UPLOAD_BASE, rel);
    };

    // Gestion photo_panne
    const askedRemoval = ['1','true',1,true].includes(remove_photo_panne);
    if (req.file) {
      // nouveau fichier -> supprimer l'ancien si existant
      if (current.photo_panne) safeUnlink(toDiskPath(current.photo_panne));
      update.photo_panne = `/uploads/anomalies/${req.file.filename}`;
    } else if (askedRemoval && current.photo_panne) {
      // suppression sans nouvelle image
      safeUnlink(toDiskPath(current.photo_panne));
      update.photo_panne = '';
    }

    if (Object.keys(update).length === 0) {
      return res.status(400).json({ message: 'Aucune donnée à mettre à jour.' });
    }

    const updated = await Intervention.findByIdAndUpdate(id, update, { new: true });
    const populated = await updated.populate('idService', 'designation');
    return res.json(populated);
  } catch (err) {
    console.error('Admin update error:', err);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
});





module.exports = router;

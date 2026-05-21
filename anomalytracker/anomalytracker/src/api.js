// src/api.js
export const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

export async function loginRequest(code, password) {
  const res = await fetch(`${API_BASE}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code, password })
  });

  if (!res.ok) {
    // 400/401/500...
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.message || 'Identifiants invalides.');
  }

  const data = await res.json(); // { token, user }
  // Option: stocker le token pour les requêtes protégées
  localStorage.setItem('token', data.token);
  localStorage.setItem('user', JSON.stringify(data.user));
  return data; // { token, user }
}

export function authHeader() {
  const t = localStorage.getItem('token');
  return t ? { Authorization: `Bearer ${t}` } : {};
}

export async function getAnomalies()  {
  const res = await fetch(`${API_BASE}/api/anomaly?t=${Date.now()}`, {
    method: 'GET',
    cache: 'no-store',                    // ⬅️ important
    headers: { 
      'Cache-Control': 'no-cache',        // ⬅️ utile si proxy
      'Pragma': 'no-cache',
      'Content-Type': 'application/json',
      ...authHeader(),
    },
  });

  if (res.status === 401) {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Impossible de récupérer les anomalies');
  }
  return res.json();
}

// export async function getAnomalies()  {


//     const res = await fetch(`${API_BASE}/api/anomaly`, {
//     method: 'GET',
//     headers: { 
//       'Content-Type': 'application/json',
//             ...authHeader(),

//     },
   
//   });
 
//   if (res.status === 401) {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//   }

//   if (!res.ok) {
//     const err = await res.json().catch(() => ({}));
//     throw new Error(err.message || 'Impossible de récupérer les anomalies');
//   }

//   const data = await res.json();
//   return data;


// }

// nom de fichier utile & safe
function buildSafeName(serviceType, file) {
  const ts = new Date().toISOString().replace(/[:.]/g, '-');
  const base = (serviceType || 'SERVICE').replace(/[^\w\-]+/g, '');
  const ext = file.name?.split('.').pop()?.toLowerCase() || 'png';
  return `${base}_${ts}.${ext}`;
}

/**
 * Ajoute une anomalie (POST /api/addAnomaly)
 * payload = {
 *   serviceType: "IT",
 *   nature_panne, mle_admin, nom_admin, prenom_admin,
 *   etat: "en cours", createdAt: Date,
 *   photo_panne: File | null
 * }
 */
export async function addAnomalie(payload) {
  const fd = new FormData();
  if (payload.serviceType) fd.append('serviceType', payload.serviceType);
  if (payload.nature_panne) fd.append('nature_panne', payload.nature_panne);
  if (payload.mle_admin) fd.append('mle_admin', payload.mle_admin);
  if (payload.nom_admin) fd.append('nom_admin', payload.nom_admin);
  if (payload.prenom_admin) fd.append('prenom_admin', payload.prenom_admin);
  if (payload.etat) fd.append('etat', payload.etat); // "en cours" -> normalisé serveur
  if (payload.createdAt instanceof Date) fd.append('createdAt', payload.createdAt.toISOString());

  if (payload.photo_panne instanceof File) {
    const safeName = buildSafeName(payload.serviceType, payload.photo_panne);
    fd.append('photo_panne', payload.photo_panne, safeName);
  }

  const res = await fetch(`${API_BASE}/api/addAnomaly`, {
    method: 'POST',
    headers: {
      ...authHeader(),
    },
    body: fd
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Erreur ajout anomalie');
  }
  return res.json();
}



export async function updateAnomalie(id,payload) {
  const fd = new FormData();

  if (payload.mle_technicien) fd.append('mle_technicien', payload.mle_technicien);
  if (payload.nom_technicien) fd.append('nom_technicien', payload.nom_technicien);
  if (payload.prenom_technicien) fd.append('prenom_technicien', payload.prenom_technicien);
    if (payload.rapport_intervention) fd.append('rapport_intervention', payload.rapport_intervention);
  if (payload.etat) fd.append('etat', payload.etat); // "en cours" -> normalisé serveur
  if (payload.createdAt instanceof Date) fd.append('createdAt', payload.createdAt.toISOString());

  if (payload.photo_resolution instanceof File) {
    const safeName = buildSafeName(payload.serviceType, payload.photo_resolution);
    fd.append('photo_resolution', payload.photo_resolution, safeName);
  }

  fd.append('id',id);

  const res = await fetch(`${API_BASE}/api/updateAnomaly`, {
    method: 'POST',
    headers: {
      ...authHeader(),
    },
    body: fd
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Erreur modification anomalie');
  }
  return res.json();
}



export async function deleteAnomalie(id) {
  const res = await fetch(`${API_BASE}/api/deleteAnomaly`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...authHeader(),
    },
    body: JSON.stringify({ id }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Erreur suppression anomalie');
  }
  return res.json();
}



/**
 * Met à jour une anomalie côté ADMIN (POST /api/updateAnomalyAdmin)
 * @param {string} id - _id de l'intervention à modifier
 * @param {{
 *   serviceType?: string,
 *   nature_panne?: string,
 *   mle_admin?: string,
 *   nom_admin?: string,
 *   prenom_admin?: string,
 *   createdAt?: Date,
 *   photo_panne?: File,              // pour remplacer l'ancienne photo
 *   remove_photo_panne?: boolean     // true => supprimer l'ancienne photo sans en envoyer une nouvelle
 * }} payload
 */
export async function updateAnomalieAdmin(id, payload = {}) {
  const fd = new FormData();

  // Champ obligatoire
  fd.append('id', id);

  // Champs texte optionnels
  if (payload.serviceType)   fd.append('serviceType', payload.serviceType);
  if (payload.nature_panne)  fd.append('nature_panne', payload.nature_panne);
  if (payload.mle_admin)     fd.append('mle_admin', payload.mle_admin);
  if (payload.nom_admin)     fd.append('nom_admin', payload.nom_admin);
  if (payload.prenom_admin)  fd.append('prenom_admin', payload.prenom_admin);

  // Date (mettra à jour date_declaration côté serveur)
  if (payload.createdAt instanceof Date) {
    fd.append('createdAt', payload.createdAt.toISOString());
  }

  // Gestion image (remplacement)
  if (payload.photo_panne instanceof File) {
    const safeName = buildSafeName(payload.serviceType || 'SERVICE', payload.photo_panne);
    fd.append('photo_panne', payload.photo_panne, safeName);
  }

  // Suppression de la photo existante sans nouvelle image
  if (payload.remove_photo_panne === true) {
    fd.append('remove_photo_panne', '1');
  }

  const res = await fetch(`${API_BASE}/api/updateAnomalyAdmin`, {
    method: 'POST',
    headers: {
      // ⚠️ ne pas mettre Content-Type en multipart : le browser le gère
      ...authHeader(),
    },
    body: fd,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Erreur mise à jour anomalie (admin)');
  }
  return res.json();
}

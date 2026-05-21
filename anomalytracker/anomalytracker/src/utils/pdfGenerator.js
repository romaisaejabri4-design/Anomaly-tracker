import jsPDF from 'jspdf';
import 'jspdf-autotable';
import autoTable from 'jspdf-autotable';
import { API_BASE } from '../api';

// Function to fetch image and convert to base64
const getImageBase64 = async (url) => {
    const response = await fetch(url);
    const blob = await response.blob();
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
    });
};

// const addHeader = async (doc) => {
//     // Add Logo
//     try {
//         const logo = await getImageBase64('/onda_oujda.png');
//         doc.addImage(logo, 'PNG', 150, 10, 40, 20);
//     } catch (error) {
//         console.error("Error loading logo:", error);
//     }

//     // Header
//     doc.setFontSize(10);
//     doc.text('OFFICE NATIONAL DES AEROPOTS', 15, 15);
//     doc.text('AEROPORT OUJDA ANGAD', 15, 20);
//     doc.text('Division Technique', 15, 25);

//     // Title
//     doc.setFontSize(14);
//     doc.setFont(undefined, 'bold');
//     doc.text("Historique des anomalies", 105, 40, { align: 'center' });
// };

// const formatDateFRFull = (d) => {
//   if (!d) return '-';
//   const date = new Date(d);
//   if (isNaN(date)) return '-';
//   return date.toLocaleString('fr-FR');
// };

// ── Entête propre + ligne séparatrice ─────────────────────────────────────────
const addHeader = async (doc) => {
  const pageW = doc.internal.pageSize.getWidth();
  const left = 40;

  // Logo (mets bien /public/onda_oujda.png)
  try {
    const logo = await getImageBase64('/onda_oujda.png');
    //  Placer le logo en haut droite, dimension raisonnable
    doc.addImage(logo, 'PNG', pageW - 160, 20, 120, 40);
  } catch (e) {
    console.error('Logo error:', e);
  }

  // Texte entête
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text('OFFICE NATIONAL DES AEROPORTS', left, 28);
  doc.text('AEROPORT OUJDA ANGAD', left, 42);
  doc.text('Division Technique', left, 56);

  // Titre centré
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('Historique des anomalies', pageW / 2, 86, { align: 'center' });

  // Infos export
//   doc.setFontSize(10);
//   doc.setFont('helvetica', 'normal');
//   doc.text(`Date: ${new Date().toLocaleString('fr-FR')}`, left, 100);

  // Ligne séparatrice
  doc.setLineWidth(0.6);
  doc.line(left, 110, pageW - left, 110);
};

// ── Helpers format ────────────────────────────────────────────────────────────
const formatDateFRFull = (d) => {
  if (!d) return '-';
  const date = new Date(d);
  if (Number.isNaN(date.getTime())) return '-';
  return date.toLocaleString('fr-FR', {
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
};

const clip = (s, max = 60) => {
  if (!s && s !== 0) return '-';
  const str = String(s).trim();
  return str.length > max ? str.slice(0, max - 1) + '…' : str;
};

// ── Génération PDF tableau (sans colonne ID) ──────────────────────────────────
export const generateHistoryTablePDF = async (anomalies = []) => {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'pt', format: 'A4' });
  await addHeader(doc);

  const head = [[
    'Service',
    'Admin',
    'Date de\ncréation',
    'Statut',
    'Technicien',
    "Date\nd'intervention",
    'Temps de\nrésolution'
  ]];

  const body = (anomalies || []).map((a) => {
    const formatFR = (d) =>
      d ? new Date(d).toLocaleString('fr-FR', {
        day: '2-digit', month: '2-digit', year: 'numeric',
        hour: '2-digit', minute: '2-digit'
      }) : '-';

    const duration = (() => {
      if (!a?.date_resolution || !a?.createdAt) return '-';
      const start = new Date(a.createdAt);
      const end = new Date(a.date_resolution);
      if (isNaN(start) || isNaN(end)) return '-';
      const ms = end - start;
      const h = Math.floor(ms / 3_600_000);
      const m = Math.floor((ms % 3_600_000) / 60_000);
      return `${h}h ${m}min`;
    })();

    const admin = [a?.mle_admin || '-', `${a?.nom_admin || ''} ${a?.prenom_admin || ''}`.trim() || '-'].join('\n');
    const tech = [a?.mle_technicien || '-', `${a?.nom_technicien || ''} ${a?.prenom_technicien || ''}`.trim() || '-'].join('\n');

    return [
      a?.idService?.designation || '-',
      admin,
      formatFR(a?.createdAt),
      a?.etat || '-',
      tech,
      a?.date_resolution ? formatFR(a.date_resolution) : '-',
      duration
    ];
  });

  autoTable(doc, {
    head,
    body,
    startY: 120,
    tableWidth: 'auto', // Utilise toute la largeur
    styles: {
      font: 'helvetica',
      fontSize: 8,      // Plus petit
      cellPadding: 3,
      overflow: 'linebreak',
      valign: 'middle',
      halign: 'left'
    },
    headStyles: {
      fontStyle: 'bold',
      fillColor: [245, 245, 245],
      textColor: [30, 30, 30],
    },
    columnStyles: {
      0: { cellWidth: 110 }, // Service
      1: { cellWidth: 150 }, // Admin
      2: { cellWidth: 110 }, // Date création
      3: { cellWidth: 60  }, // Statut
      4: { cellWidth: 150 }, // Technicien
      5: { cellWidth: 110 }, // Date intervention
      6: { cellWidth: 90  }, // Temps résolution
    },
    margin: { left: 25, right: 25 }, // Utilise bien toute la page
    didDrawPage: () => {
      const pageW = doc.internal.pageSize.getWidth();
      const pageH = doc.internal.pageSize.getHeight();
      doc.setFontSize(9);
      doc.text(`Page ${doc.internal.getNumberOfPages()}`, pageW - 70, pageH - 20);
    },
  });

  doc.save(`historique_anomalies_${new Date().toISOString().slice(0, 10)}.pdf`);
};



export const generateInterventionForm = async (anomaly) => {
    const doc = new jsPDF();
    const page_width = doc.internal.pageSize.getWidth();
    let y = 55;
    const left_margin = 15;
    const right_margin = 15;
    const content_width = page_width - left_margin - right_margin;

    // Helper to draw titles
    const drawTitle = (text, y_pos) => {
        doc.setFontSize(12);
        doc.setFont(undefined, 'bold');
        doc.text(text, left_margin, y_pos);
        doc.setFont(undefined, 'normal');
        doc.setFontSize(10);
        return y_pos + 4; // Return next y position
    };

    // Helper to draw text content
    const drawText = (text, y_pos) => {
        const lines = doc.splitTextToSize(text, content_width);
        doc.text(lines, left_margin, y_pos);
        return y_pos + (lines.length * 5); // Return next y position
    };

    // Add Logo
    try {
        const logo = await getImageBase64('/onda_oujda.png');
        doc.addImage(logo, 'PNG', 150, 10, 40, 20);
    } catch (error) {
        console.error("Error loading logo:", error);
    }

    // Header
    doc.setFontSize(10);
    doc.text('OFFICE NATIONAL DES AEROPOTS', 15, 15);
    doc.text('AEROPORT OUJDA ANGAD', 15, 20);
    doc.text('Division Technique', 15, 25);

    // Title
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text("Demande d'Intervention et Récépetion", 105, 40, { align: 'center' });

    // Details
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');

    y = drawTitle('Nature de panne:', y);
    y = drawText(anomaly.nature_panne || '-', y);
    y += 5;

    y = drawTitle('Service:', y);
    y = drawText(anomaly.idService?.designation || '-', y);
    y += 5;

    y = drawTitle('Demandeur:', y);
    y = drawText(`${anomaly.mle_admin || ''} - ${anomaly.nom_admin || ''} ${anomaly.prenom_admin || ''}`, y);
    doc.text(`Date de création: ${new Date(anomaly.createdAt).toLocaleString('fr-FR')}`, 130, y - 5);
    y += 5;

    y = drawTitle('Intervention effectué par:', y);
    y = drawText(`${anomaly.mle_technicien || ''} - ${anomaly.nom_technicien || ''} ${anomaly.prenom_technicien || ''}`, y);
    if (anomaly.date_resolution) {
        const creationDate = new Date(anomaly.createdAt);
        const resolutionDate = new Date(anomaly.date_resolution);
        const durationMs = resolutionDate - creationDate;
        const durationHours = Math.floor(durationMs / (1000 * 60 * 60));
        const durationMinutes = Math.floor((durationMs % (1000 * 60 * 60)) / (1000 * 60));
        const durationStr = `${durationHours}h ${durationMinutes}min`;

        doc.text(`Date et heure de controle: ${resolutionDate.toLocaleString('fr-FR')}`, 130, y - 5);
        doc.text(`Durée d'intervention: ${durationStr}`, 130, y);
    }
    y += 10;

    y = drawTitle("Rapport d'intervention:", y);
    y = drawText(anomaly.rapport_intervention || '-', y);
    y += 10;

    // Images
    doc.setFontSize(12);
    doc.setFont(undefined, 'bold');
    doc.text('Photo panne', 15, y);
    doc.text('Photo résolution', 110, y);
    doc.setFont(undefined, 'normal');
    y += 10;

    try {
        if (anomaly.photo_panne) {
            const panneImage = await getImageBase64(`${API_BASE}${anomaly.photo_panne}`);
            doc.addImage(panneImage, 'PNG', 15, y, 80, 80);
        }
    } catch (error) {
        console.error("Error loading panne image:", error);
    }

    try {
        if (anomaly.photo_resolution) {
            const resolutionImage = await getImageBase64(`${API_BASE}${anomaly.photo_resolution}`);
            doc.addImage(resolutionImage, 'PNG', 110, y, 80, 80);
        }
    } catch (error) {
        console.error("Error loading resolution image:", error);
    }

    doc.save(`fiche_intervention_${anomaly.id}.pdf`);
};

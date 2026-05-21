import React from 'react';
import Button from '../../../components/ui/Button';

const DeleteConfirmationModal = ({ anomaly, onConfirm, onCancel, open }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-surface rounded-lg shadow-lg p-6 w-full max-w-md">
        <h2 className="text-lg font-bold text-text-primary mb-4">Confirmer la suppression</h2>
        <p className="text-text-secondary mb-4">
          Voulez-vous vraiment supprimer cette anomalie ? Cette action est irréversible.
        </p>
        <div className="border rounded-lg p-4 mb-4 space-y-2 text-sm">
          <p><strong>Service:</strong> {anomaly?.idService.designation}</p>
          <p><strong>Date de création:</strong> {new Date(anomaly?.createdAt).toLocaleString('fr-FR')}</p>
          <p><strong>Admin:</strong> {`${anomaly?.mle_admin} - ${anomaly?.nom_admin} ${anomaly?.prenom_admin}`}</p>
        </div>
        <div className="flex justify-end gap-4">
          <Button variant="outline" onClick={onCancel}>Annuler</Button>
          <Button variant="danger" onClick={() => onConfirm(anomaly.id)}>Supprimer</Button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmationModal;

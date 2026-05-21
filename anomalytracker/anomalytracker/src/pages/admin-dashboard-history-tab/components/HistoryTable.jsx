import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';
import { API_BASE } from '../../../api';
import DeleteConfirmationModal from './DeleteConfirmationModal';
import EditAnomalyModal from './EditAnomalyModal';

const HistoryTable = ({ 
  anomalies = [],
  user,
  loading = false,
  onSort = () => {},
  sortConfig = { key: 'createdAt', direction: 'desc' },
  onRowClick = () => {},
  onPhotoClick = () => {},
  onValidateClick = () => {},
  showValidationAction = false,
  className = '',
  onDeleteConfirm = () => {},
  onUpdateConfirm = () => {},
}) => {
  const [hoveredRow, setHoveredRow] = useState(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedAnomaly, setSelectedAnomaly] = useState(null);

  const handleDeleteClick = (e, anomaly) => {
    e.stopPropagation();
    setSelectedAnomaly(anomaly);
    setDeleteModalOpen(true);
  };

  const handleEditClick = (e, anomaly) => {
    e.stopPropagation();
    setSelectedAnomaly(anomaly);
    setEditModalOpen(true);
  };

  const handleCloseModals = () => {
    setDeleteModalOpen(false);
    setEditModalOpen(false);
    setSelectedAnomaly(null);
  };

  const handleConfirmDelete = (id) => {
    onDeleteConfirm(id);
    handleCloseModals();
  };

  const handleConfirmUpdate = (id, payload) => {
    onUpdateConfirm(id, payload);
    handleCloseModals();
  };


  const columns = [
    { key: 'type', label: 'Service', sortable: true, width: 'w-32' },
    { key: 'createdAt', label: 'Date de création', sortable: true, width: 'w-40' },
    { key: 'admin', label: 'Admin', sortable: false, width: 'w-40' },
    { key: 'status', label: 'Statut', sortable: true, width: 'w-32' },
    { key: 'technician', label: 'Technicien', sortable: true, width: 'w-40' },
    { key: 'intervAt', label: `Date d'intervention`, sortable: true, width: 'w-40' },
    { key: 'photo', label: 'Photo Panne', sortable: false, width: 'w-24' },
    { key: 'resolutionPhoto', label: 'Photo Résolution', sortable: false, width: 'w-24' },
    { key: 'actions', label: 'Actions', sortable: false, width: 'w-32' }
  ];

  const handleSort = (key) => {
    if (columns?.find(col => col?.key === key)?.sortable) {
      const direction = sortConfig?.key === key && sortConfig?.direction === 'asc' ? 'desc' : 'asc';
      onSort({ key, direction });
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      'non resolu': { 
        label: 'Non résolu', 
        className: 'bg-error/10 text-error border-error/20 text-[11px]' 
      },
      'en cours': { 
        label: 'En cours', 
        className: 'bg-warning/10 text-warning border-warning/20 text-[11px]' 
      },
      'resolu': { 
        label: 'Résolu', 
        className: 'bg-success/10 text-success border-success/20 text-[11px]' 
      }
    };

    const config = statusConfig?.[status] || statusConfig?.['not-resolved'];
    
    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-[11px] font-medium border ${config?.className}`}>
        {config?.label}
      </span>
    );
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatAdminTechInfo = (mle,nom,prenom) => {
    return `${mle} - ${nom} ${prenom}`;
  };

  
  const PhotoThumbnail = ({ src, anomalyId }) => {

    if (!src) {
      return <div className="w-10 h-10 bg-muted rounded-md flex items-center justify-center text-text-secondary">-</div>;
    }
    return (
      <div 
        className="w-10 h-10 rounded-md overflow-hidden cursor-pointer group relative"
        onClick={(e) => { 
          e.stopPropagation(); 
          onPhotoClick(src, anomalyId); 
        }}
      >
        <Image src={`${API_BASE}${src}`} alt={`Thumbnail for ${anomalyId}`} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors flex items-center justify-center">
          <Icon name="ZoomIn" size={16} className="text-white opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className={`bg-surface border border-enterprise rounded-lg overflow-hidden ${className}`}>
        <div className="overflow-x-auto">
          <table className="w-full"> 
            <thead className="bg-muted border-b border-enterprise">
              <tr>
                {columns?.map((column) => (
                  <th key={column?.key} className={`px-4 py-3 text-left text-sm font-medium text-text-primary ${column?.width}`}>
                    <div className="h-4 bg-muted-foreground/20 rounded animate-pulse"></div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[...Array(10)]?.map((_, index) => (
                <tr key={index} className="border-b border-enterprise">
                  {columns?.map((column) => (
                    <td key={column?.key} className={`px-4 py-3 ${column?.width}`}>
                      <div className="h-5 bg-muted-foreground/10 rounded animate-pulse"></div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (anomalies?.length === 0) {
    return (
      <div className={`bg-surface border border-enterprise rounded-lg p-12 text-center ${className}`}>
        <div className="flex flex-col items-center space-y-4">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center">
            <Icon name="Search" size={24} className="text-text-secondary" />
          </div>
          <div>
            <h3 className="text-lg font-medium text-text-primary mb-2">
              Aucune anomalie trouvée
            </h3>
            <p className="text-text-secondary max-w-md">
              Aucun résultat ne correspond à vos critères de recherche actuels. 
              Essayez d'ajuster vos filtres ou de supprimer certains critères.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <DeleteConfirmationModal
        anomaly={selectedAnomaly}
        open={deleteModalOpen}
        onConfirm={handleConfirmDelete}
        onCancel={handleCloseModals}
      />
      <EditAnomalyModal
        anomaly={selectedAnomaly}
        open={editModalOpen}
        onSave={handleConfirmUpdate}
        onCancel={handleCloseModals}
      />
      <div className={`bg-surface border border-enterprise rounded-lg overflow-hidden shadow-sm ${className}`}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1200px]">
            <thead className="bg-muted/50 border-b border-border">
              <tr>
                {columns?.map((column) => (
                  <th 
                    key={column?.key} 
                    className={`px-4 py-3 text-left text-sm font-semibold text-text-primary ${column?.width}`}
                  >
                    {column?.sortable ? (
                      <button
                        onClick={() => handleSort(column?.key)}
                        className="flex items-center gap-1 hover:text-primary transition-colors duration-200"
                      >
                        <span>{column?.label}</span>
                        <Icon 
                          name={sortConfig?.key === column?.key ? (sortConfig.direction === 'asc' ? 'ArrowUp' : 'ArrowDown') : 'ArrowUpDown'} 
                          size={14} 
                        />
                      </button>
                    ) : (
                      column?.label
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {anomalies?.map((anomaly) => (
                <tr
                  key={anomaly?.id}
                  onMouseEnter={() => setHoveredRow(anomaly?.id)}
                  onMouseLeave={() => setHoveredRow(null)}
                  className="hover:bg-muted/40 transition-colors duration-150 cursor-pointer"
                >
                  <td onClick={() => onRowClick(anomaly)} className="px-4 py-3 text-[11px] text-text-primary whitespace-nowrap">
                    {anomaly?.idService.designation}
                  </td>
                  <td onClick={() => onRowClick(anomaly)} className="px-4 py-3 text-[11px] text-text-secondary whitespace-nowrap">
                    {formatDate(anomaly?.createdAt)}
                  </td>
                  <td onClick={() => onRowClick(anomaly)} className="px-4 py-3 text-[11px] text-text-primary whitespace-nowrap">
                    {formatAdminTechInfo(anomaly?.mle_admin,anomaly?.nom_admin,anomaly?.prenom_admin)}
                  </td>
                  <td onClick={() => onRowClick(anomaly)} className="px-4 py-3">
                    {getStatusBadge(anomaly?.etat)}
                  </td>
                  <td onClick={() => onRowClick(anomaly)} className="px-4 py-3 text-[11px] text-text-primary whitespace-nowrap">
                    {formatAdminTechInfo(anomaly?.mle_technicien,anomaly?.nom_technicien,anomaly?.prenom_technicien)}
                  </td>
                   <td onClick={() => onRowClick(anomaly)} className="px-4 py-3 text-[11px] text-text-secondary whitespace-nowrap">
                    {anomaly?.date_resolution ? formatDate(anomaly?.date_resolution) : '-'}
                  </td>
                  <td className="px-4 py-3">
                    <PhotoThumbnail src={anomaly.photo_panne} anomalyId={anomaly.id} />
                  </td>
                  <td className="px-4 py-3">
                    <PhotoThumbnail src={anomaly.photo_resolution} anomalyId={anomaly.id} />
                  </td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={(e) => {
                          e?.stopPropagation();
                          onRowClick(anomaly);
                        }}
                        className="hover:bg-primary/10 text-primary"
                        title="Consulter"
                      >
                        <Icon name="Eye" size={16} />
                      </Button>
                      {anomaly.etat === 'en cours' && user && user.type ==="admin" && (
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={(e) => handleEditClick(e, anomaly)}
                          className="hover:bg-yellow-500/10 text-yellow-500"
                          title="Modifier"
                        >
                          <Icon name="Edit" size={16} />
                        </Button>
                      )}
                      {user && user.type ==="admin" && <Button
                        variant="ghost"
                        size="icon"
                        onClick={(e) => handleDeleteClick(e, anomaly)}
                        className="hover:bg-error/10 text-error"
                        title="Supprimer"
                      >
                        <Icon name="Trash2" size={16} />
                      </Button> }
                      {showValidationAction && (
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={(e) => {
                            e?.stopPropagation();
                            onValidateClick(anomaly);
                          }}
                          className="hover:bg-success/10 text-success"
                          title="Valider"
                        >
                          <Icon name="CheckCircle" size={16} />
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default HistoryTable;
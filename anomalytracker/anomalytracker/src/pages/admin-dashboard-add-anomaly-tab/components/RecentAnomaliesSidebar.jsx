
import React, { useEffect, useMemo, useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import { getAnomalies,API_BASE } from 'api';
import { useNavigate } from 'react-router-dom';



const RecentAnomaliesSidebar = ({ className = '', limit = 5, onItemClick, onViewAll }) => {
  const [loading, setLoading] = useState(true);
  const [anomalies, setAnomalies] = useState([]);
  const [error, setError] = useState(null);

  const navigate = useNavigate();
  // ---- helpers UI ----
  const getStatusColor = (status) => {
    switch (status) {
      case 'Résolu': return 'text-success bg-success/10';
      case 'En cours': return 'text-warning bg-warning/10';
      case 'Non résolu': return 'text-error bg-error/10';
      default: return 'text-text-secondary bg-muted';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Résolu': return 'CheckCircle';
      case 'En cours': return 'Clock';
      case 'Non résolu': return 'AlertCircle';
      default: return 'Circle';
    }
  };

  const formatRelativeTime = (date) => {
    const now = new Date();
    const d = new Date(date);
    const diffInMs = now - d;
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
    if (diffInHours < 1) return "Il y a moins d'1h";
    if (diffInHours === 1) return 'Il y a 1h';
    if (diffInHours < 24) return `Il y a ${diffInHours}h`;
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays === 1) return 'Il y a 1 jour';
    return `Il y a ${diffInDays} jours`;
  };

  const labelFromEtat = (etat) => {
    const e = (etat || '').toLowerCase();
    if (e === 'resolu') return 'Résolu';
    if (e === 'en cours') return 'En cours';
    return 'Non résolu';
  };

  const toAbsUrl = (path) => {
    if (!path) return null;
    if (/^https?:\/\//i.test(path)) return path;
    // si API_BASE est vide et que le path commence par '/', on tente tel quel
    if (!API_BASE) return path;
    // jointure propre (évite //)
    return `${API_BASE.replace(/\/+$/, '')}/${String(path).replace(/^\/+/, '')}`;
  };

  const choosePhoto = (a) => {
    // priorité à la photo de résolution si présente, sinon photo de panne
    return toAbsUrl(a?.photo_resolution || a?.photo_panne || null);
  };

  const shortId = (id) => (id ? String(id).slice(-6).toUpperCase() : '—');

  // ---- fetch ----
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setLoading(true);
        const data = await getAnomalies(); // suppose un tableau comme ceux que tu as montré
        if (!mounted) return;
        setAnomalies(Array.isArray(data) ? data : []);
        setError(null);
      } catch (e) {
        if (!mounted) return;
        setError("Impossible de charger les anomalies.");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  // ---- 5 dernières par updatedAt desc ----
  const recent = useMemo(() => {
    const sorted = [...anomalies].sort((a, b) => {
      const da = new Date(a?.updatedAt || a?.createdAt || 0);
      const db = new Date(b?.updatedAt || b?.createdAt || 0);
      return db - da;
    });
    return sorted.slice(0, limit);
  }, [anomalies, limit]);

  return (
    <div className={`bg-surface border border-enterprise rounded-lg ${className}`}>
      <div className="p-4 border-b border-enterprise">
        <div className="flex items-center space-x-2">
          <Icon name="Clock" size={18} className="text-primary" />
          <h3 className="text-lg font-semibold text-text-primary">
            Anomalies récentes
          </h3>
        </div>
        <p className="text-sm text-text-secondary mt-1">
          Dernières activités (triées par mise à jour)
        </p>
      </div>

      <div className="p-4 space-y-4 max-h-96 overflow-y-auto">
        {loading && (
          <div className="text-sm text-text-secondary">Chargement…</div>
        )}

        {error && !loading && (
          <div className="text-sm text-error">{error}</div>
        )}

        {!loading && !error && recent.length === 0 && (
          <div className="text-sm text-text-secondary">Aucune anomalie récente</div>
        )}

        {!loading && !error && recent.map((a) => {
          const statusLabel = labelFromEtat(a?.etat);
          const type = a?.idService?.designation || '—';
          const description = a?.nature_panne || a?.rapport_intervention || '—';
          const photoUrl = choosePhoto(a);
          const updatedAt = a?.updatedAt || a?.createdAt;

          return (
            <div
              key={a?.id}
              className="border border-enterprise rounded-lg p-3 hover:shadow-enterprise-md transition-enterprise cursor-pointer"
              onClick={() => onItemClick?.(a)}
            >
              <div className="flex items-start space-x-3">
                {photoUrl ? (
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg overflow-hidden border border-enterprise">
                    <Image
                      src={photoUrl}
                      alt={`Photo anomalie ${a?._id}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex-shrink-0 w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
                    <Icon name="FileText" size={16} className="text-text-secondary" />
                  </div>
                )}

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-text-secondary">
                      MAJ · {formatRelativeTime(updatedAt)}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-sm font-medium text-primary">
                      {type}
                    </span>
                    <div
                      className={`
                        inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium
                        ${getStatusColor(statusLabel)}
                      `}
                    >
                      <Icon name={getStatusIcon(statusLabel)} size={10} />
                      <span>{statusLabel}</span>
                    </div>
                  </div>

                  <p className="text-xs text-text-secondary line-clamp-2">
                    {description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="p-4 border-t border-enterprise">
        <button
          onClick={() => navigate('/admin-dashboard-history-tab')}
          className="w-full flex items-center justify-center space-x-2 py-2 text-sm text-primary hover:bg-primary/5 rounded-lg transition-enterprise"
        >
          <Icon name="ArrowRight" size={14} />
          <span>Voir toutes les anomalies</span>
        </button>
      </div>
    </div>
  );
};

export default RecentAnomaliesSidebar;

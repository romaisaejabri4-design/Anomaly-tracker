
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import GlobalHeader from '../../components/ui/GlobalHeader';
import AdminTabNavigation from '../../components/ui/AdminTabNavigation';
import KPICard from './components/KPICard';
import StatusDistributionChart from './components/StatusDistributionChart';
import TemporalEvolutionChart from './components/TemporalEvolutionChart';
import ServiceTypeChart from './components/ServiceTypeChart';
import RefreshControls from './components/RefreshControls';
import TimePeriodFilter from './components/TimePeriodFilter';
import { useNavigate } from 'react-router-dom';
import { getAnomalies } from 'api';
import { countBy, formatFR, rangeDaysLabels, toStartOfDay, withinLastNDays } from 'utils/dashboard';

const AdminDashboardGlobalStatusTab = () => {
  // 'all' | '7' | '30' | '90' | 'custom'
  const [selectedPeriod, setSelectedPeriod] = useState(() => {
    return localStorage.getItem('dashPeriod') || 'all';
  });
  const [customRange, setCustomRange] = useState(() => {
    const raw = localStorage.getItem('dashPeriodCustom');
    try {
      return raw ? JSON.parse(raw) : { start: '', end: '' };
    } catch {
      return { start: '', end: '' };
    }
  });

  const [lastRefresh, setLastRefresh] = useState(new Date());
  const [user, setUser] = useState({});
  const [interventions, setInterventions] = useState([]);

      const [errorMsg, setErrorMsg] = useState("");
  

  const navigate = useNavigate();
  const SERVICE_ORDER = ['IT', 'Equipements aérogares', 'Infrastructure'];

  // ---------- persist state ----------
  useEffect(() => {
    localStorage.setItem('dashPeriod', selectedPeriod);
  }, [selectedPeriod]);

  useEffect(() => {
    localStorage.setItem('dashPeriodCustom', JSON.stringify(customRange));
  }, [customRange]);

  // ---------- data fetch ----------
  const allAnomalies = async () => {
    const data = await getAnomalies();
    setInterventions(Array.isArray(data) ? data : []);
  };


   useEffect(()=>{
      
          const user = localStorage.getItem('user');
          const token = localStorage.getItem('token');
      
         if (user && token) {
         
          const userJson = JSON.parse(user);
          if (userJson.type === "technicien"){
             setErrorMsg("Page résérvée aux Administrateurs");
             return;
          }else {
                 setUser (userJson);
                 allAnomalies();
           }
         }
          else {
            navigate('/login-screen')
          }
      
        },[])

  const handleRefresh = async () => {
    await allAnomalies();
    setLastRefresh(new Date());
  };

  const handleLogout = useCallback(() => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    navigate('/login-screen', { replace: true });
  }, [navigate]);

  const handlePeriodChange = (period) => setSelectedPeriod(period);
  const handleCustomChange = ({ start, end }) =>
    setCustomRange((prev) => ({ start: start ?? prev.start, end: end ?? prev.end }));
  const handleApplyCustom = () => setLastRefresh(new Date()); // re-render soft (optionnel)

  // ---------- helpers ----------
  const isNumericPeriod = (p) => ['7', '30', '90'].includes(String(p));

  const inRange = (d, start, end) => {
    const x = new Date(d);
    const s = toStartOfDay(new Date(start));
    const e = new Date(end);
    e.setHours(23, 59, 59, 999);
    return x >= s && x <= e;
  };

  const rangeDaysBetween = (start, end) => {
    const out = [];
    const s = toStartOfDay(new Date(start));
    const e = toStartOfDay(new Date(end));
    for (let d = new Date(s); d <= e; d.setDate(d.getDate() + 1)) {
      out.push(new Date(d));
    }
    return out;
  };

  // ---------- filtered by period ----------
  const periodN = Number(selectedPeriod) || 30;
  const filtered = useMemo(() => {
    if (selectedPeriod === 'all') return interventions;

    if (selectedPeriod === 'custom') {
      if (!customRange.start || !customRange.end) return interventions; // tant que non défini
      return interventions.filter((i) =>
        inRange(i?.date_declaration, customRange.start, customRange.end)
      );
    }

    // numérique (7/30/90)
    return interventions.filter((i) => withinLastNDays(i?.date_declaration, periodN));
  }, [interventions, selectedPeriod, periodN, customRange]);

  // ---------- previous-period (only numeric) ----------
  const previousPeriod = useMemo(() => {
    if (!isNumericPeriod(selectedPeriod) || interventions.length === 0) return [];
    const now = new Date();
    const startPrev = toStartOfDay(new Date());
    startPrev.setDate(now.getDate() - periodN * 2 + 1);
    const endPrev = new Date();
    endPrev.setDate(now.getDate() - periodN);
    return interventions.filter((i) => {
      const d = new Date(i?.date_declaration);
      return d >= startPrev && d <= endPrev;
    });
  }, [interventions, selectedPeriod, periodN]);

  // ---------- KPIs ----------
  const kpis = useMemo(() => {
    const total = filtered.length;
    const resolved = filtered.filter((i) => (i?.etat || '').toLowerCase() === 'resolu').length;
    const inProgress = filtered.filter((i) => (i?.etat || '').toLowerCase() === 'en cours').length;
    const unresolved = filtered.filter((i) => {
      const e = (i?.etat || '').toLowerCase();
      return e !== 'resolu' && e !== 'en cours';
    }).length;

    const pct = (cur, prev) => {
      if (prev === 0 && cur === 0) return 0;
      if (prev === 0) return 100;
      return ((cur - prev) / prev) * 100;
    };

    // changes visibles uniquement si période numérique
    let changes = { total: undefined, resolved: undefined, inProgress: undefined, unresolved: undefined };
    if (isNumericPeriod(selectedPeriod)) {
      const prevTotal = previousPeriod.length || 0;
      const prevResolved = previousPeriod.filter((i) => (i?.etat || '').toLowerCase() === 'resolu').length;
      const prevInProgress = previousPeriod.filter((i) => (i?.etat || '').toLowerCase() === 'en cours').length;
      const prevUnresolved = previousPeriod.filter((i) => {
        const e = (i?.etat || '').toLowerCase();
        return e !== 'resolu' && e !== 'en cours';
      }).length;
      changes = {
        total: pct(total, prevTotal),
        resolved: pct(resolved, prevResolved),
        inProgress: pct(inProgress, prevInProgress),
        unresolved: pct(unresolved, prevUnresolved),
      };
    }

    return { values: { total, resolved, inProgress, unresolved }, changes };
  }, [filtered, previousPeriod, selectedPeriod]);

  // ---------- status distribution ----------
  const statusDistributionData = useMemo(() => {
    const total = filtered.length || 1;
    const map = countBy(filtered, (i) => (i?.etat || 'inconnu').toLowerCase());
    return [
      { name: 'Résolu', value: map['resolu'] || 0, total },
      { name: 'En cours', value: map['en cours'] || 0, total },
      { name: 'Non résolu', value: total - ((map['resolu'] || 0) + (map['en cours'] || 0)), total },
    ];
  }, [filtered]);

  // ---------- temporal evolution ----------
  const temporalEvolutionData = useMemo(() => {
    let labels = [];
    if (isNumericPeriod(selectedPeriod)) {
      labels = rangeDaysLabels(periodN);
    } else {
      if (filtered.length === 0) return [];
      const minD = filtered.reduce((min, i) => {
        const d = new Date(i.date_declaration);
        return (!min || d < min) ? d : min;
      }, null);
      const maxD = filtered.reduce((max, i) => {
        const d = new Date(i.date_declaration);
        return (!max || d > max) ? d : max;
      }, null);
      labels = rangeDaysBetween(minD, maxD);
    }

    const byDay = {};
    labels.forEach((d) => (byDay[formatFR(d)] = { resolved: 0, inProgress: 0, unresolved: 0 }));

    filtered.forEach((i) => {
      const key = formatFR(new Date(i.date_declaration));
      const etat = (i?.etat || '').toLowerCase();
      if (!byDay[key]) byDay[key] = { resolved: 0, inProgress: 0, unresolved: 0 };
      if (etat === 'resolu') byDay[key].resolved += 1;
      else if (etat === 'en cours') byDay[key].inProgress += 1;
      else byDay[key].unresolved += 1;
    });

    return labels.map((d) => ({
      date: formatFR(d),
      resolved: byDay[formatFR(d)].resolved,
      inProgress: byDay[formatFR(d)].inProgress,
      unresolved: byDay[formatFR(d)].unresolved,
    }));
  }, [filtered, selectedPeriod, periodN]);

  // ---------- by service ----------
  const serviceTypeData = useMemo(() => {
    const counts = countBy(filtered, (i) => i?.idService?.designation || 'Inconnu');
    const inOrder = SERVICE_ORDER.map((name) => ({ name, value: counts[name] || 0 }));
    const extras = Object.keys(counts)
      .filter((name) => !SERVICE_ORDER.includes(name))
      .map((name) => ({ name, value: counts[name] }));
    return [...inOrder, ...extras];
  }, [filtered]);

  // ---------- detailed stats ----------
  const avgResolutionMs = useMemo(() => {
    const done = filtered.filter((i) => i.date_resolution);
    if (done.length === 0) return null;
    const sum = done.reduce(
      (acc, i) => acc + (new Date(i.date_resolution) - new Date(i.date_declaration)),
      0
    );
    return sum / done.length;
  }, [filtered]);

  const formatDuration = (ms) => {
    if (ms == null) return '—';
    const min = Math.round(ms / 60000);
    const h = Math.floor(min / 60);
    const m = min % 60;
    return `${h}h ${m}min`;
  };

  const resolutionRate = useMemo(() => {
    const total = filtered.length || 1;
    const res = filtered.filter((i) => (i?.etat || '').toLowerCase() === 'resolu').length;
    return (res / total) * 100;
  }, [filtered]);

  // ---------- label période pour l’entête ----------
  const periodLabel = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedPeriod === 'all') return 'Toutes les données';

    if (isNumericPeriod(selectedPeriod)) {
      const n = Number(selectedPeriod);
      const from = new Date(today);
      from.setDate(today.getDate() - n + 1);
      const to = new Date();
      return `Derniers ${n} jours (${from.toLocaleDateString('fr-FR')} → ${to.toLocaleDateString('fr-FR')})`;
    }

    if (selectedPeriod === 'custom') {
      if (!customRange.start || !customRange.end) return 'Période personnalisée — sélectionnez une plage';
      const s = new Date(customRange.start);
      const e = new Date(customRange.end);
      return `Personnalisée (${s.toLocaleDateString('fr-FR')} → ${e.toLocaleDateString('fr-FR')})`;
    }
    return '';
  }, [selectedPeriod, customRange]);

     if (errorMsg) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px", color: "red" }}>
        <h2>{errorMsg}</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <GlobalHeader user={user} onLogout={handleLogout} />
      <div className="pt-16">
        <AdminTabNavigation />
      </div>

      <main className="px-6 py-8 max-w-7xl mx-auto">
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
            <div>
              <h1 className="text-2xl font-bold text-text-primary">Statut global du système</h1>
              <p className="text-text-secondary mt-1">Vue d'ensemble des anomalies et analyses statistiques</p>
            </div>
            <div className="text-sm text-text-secondary text-right">
              <div>Dernière mise à jour : {lastRefresh?.toLocaleString('fr-FR')}</div>
              <div className="mt-1">
                <span className="inline-flex items-center rounded-full border border-enterprise px-2 py-0.5 text-xs bg-surface text-text-secondary">
                  {periodLabel}
                </span>
              </div>
            </div>
          </div>
        </div>

        <TimePeriodFilter
          selectedPeriod={selectedPeriod}
          onPeriodChange={handlePeriodChange}
          customStart={customRange.start}
          customEnd={customRange.end}
          onCustomChange={handleCustomChange}
          onApplyCustom={handleApplyCustom}
          className="mb-6"
        />

        <RefreshControls onRefresh={handleRefresh} autoRefreshInterval={30} className="mb-8" />

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <KPICard
            title="Total des anomalies"
            value={kpis.values.total}
            icon="Activity"
            color="primary"
          />
          <KPICard
            title="Anomalies résolues"
            value={kpis.values.resolved}
            icon="CheckCircle"
            color="success"
          />
          <KPICard
            title="En cours de traitement"
            value={kpis.values.inProgress}
            icon="Clock"
            color="warning"
          />
          <KPICard
            title="Non résolues"
            value={kpis.values.unresolved}
            icon="AlertTriangle"
            color="error"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-1">
            <StatusDistributionChart data={statusDistributionData} />
          </div>
          <div className="lg:col-span-2">
            <TemporalEvolutionChart data={temporalEvolutionData} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ServiceTypeChart data={serviceTypeData} />

          {/* Statistiques détaillées */}
          <div className="bg-surface border border-enterprise rounded-lg p-6 shadow-enterprise">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Statistiques détaillées</h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between py-2 border-b border-enterprise">
                <span className="text-sm text-text-secondary">Temps moyen de résolution</span>
                <span className="text-sm font-medium text-text-primary">{formatDuration(avgResolutionMs)}</span>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-enterprise">
                <span className="text-sm text-text-secondary">Taux de résolution</span>
                <span className="text-sm font-medium text-success">{resolutionRate.toFixed(1)}%</span>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-enterprise">
                <span className="text-sm text-text-secondary">Anomalies en cours</span>
                <span className="text-sm font-medium text-text-primary">{kpis.values.inProgress}</span>
              </div>

              <div className="flex items-center justify-between py-2">
                <span className="text-sm text-text-secondary">Anomalies résolues</span>
                <span className="text-sm font-medium text-success">{kpis.values.resolved}</span>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-enterprise">
                <span className="text-sm text-text-secondary">Anomalies non résolues</span>
                <span className="text-sm font-medium text-error">{kpis.values.unresolved}</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-enterprise">
              <div className="text-center">
                <p className="text-xs text-text-secondary mb-2">Performance globale du système</p>
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-3 h-3 bg-success rounded-full"></div>
                  <span className="text-sm font-medium text-success">
                    {resolutionRate >= 70 ? 'Excellent' : resolutionRate >= 50 ? 'Bon' : 'Moyen'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboardGlobalStatusTab;

import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import NavigationHeader from '../../components/ui/NavigationHeader';
import RoleBasedTabNavigation from '../../components/ui/RoleBasedTabNavigation';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import LoadingNavigationSkeleton from '../../components/ui/LoadingNavigationSkeleton';
import KPICard from './components/KPICard';
import StatusDonutChart from './components/StatusDonutChart';
import TemporalChart from './components/TemporalChart';
import ServiceTypeChart from './components/ServiceTypeChart';
import FilterControls from './components/FilterControls';
import Icon from '../../components/AppIcon';

const AdminAnalyticsDashboard = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [dateRange, setDateRange] = useState({
    start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)?.toISOString()?.split('T')?.[0],
    end: new Date()?.toISOString()?.split('T')?.[0]
  });
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [selectedServiceType, setSelectedServiceType] = useState('all');
  const [lastRefresh, setLastRefresh] = useState(new Date());

  // Mock KPI data
  const kpiData = [
    {
      title: 'Total des anomalies',
      value: '1,247',
      change: '+12,5%',
      changeType: 'positive',
      icon: 'AlertTriangle',
      description: 'Augmentation par rapport au mois dernier'
    },
    {
      title: 'Taux de résolution',
      value: '87,3%',
      change: '+5,2%',
      changeType: 'positive',
      icon: 'CheckCircle',
      description: 'Amélioration de la performance'
    },
    {
      title: 'Temps de réponse moyen',
      value: '2,4h',
      change: '-18min',
      changeType: 'positive',
      icon: 'Clock',
      description: 'Réduction du délai de traitement'
    },
    {
      title: 'Anomalies en attente',
      value: '156',
      change: '+8,1%',
      changeType: 'negative',
      icon: 'Timer',
      description: 'Nécessite une attention immédiate'
    }
  ];

  // Mock status distribution data
  const statusData = [
    { name: 'Résolu', value: 1089, total: 1247 },
    { name: 'En cours', value: 98, total: 1247 },
    { name: 'Non résolu', value: 34, total: 1247 },
    { name: 'En attente', value: 26, total: 1247 }
  ];

  // Mock temporal data
  const temporalData = [
    { date: '01/08', created: 45, resolved: 38 },
    { date: '02/08', created: 52, resolved: 41 },
    { date: '03/08', created: 38, resolved: 45 },
    { date: '04/08', created: 61, resolved: 52 },
    { date: '05/08', created: 49, resolved: 58 },
    { date: '06/08', created: 55, resolved: 49 },
    { date: '07/08', created: 43, resolved: 51 },
    { date: '08/08', created: 58, resolved: 43 },
    { date: '09/08', created: 47, resolved: 55 },
    { date: '10/08', created: 62, resolved: 47 },
    { date: '11/08', created: 51, resolved: 59 },
    { date: '12/08', created: 44, resolved: 52 },
    { date: '13/08', created: 56, resolved: 48 },
    { date: '14/08', created: 39, resolved: 54 },
    { date: '15/08', created: 48, resolved: 42 },
    { date: '16/08', created: 53, resolved: 47 }
  ];

  // Mock service type data
  const serviceTypeData = [
    { name: 'Matériel', total: 342, resolved: 298, pending: 44 },
    { name: 'Logiciel', total: 289, resolved: 251, pending: 38 },
    { name: 'Réseau', total: 234, resolved: 205, pending: 29 },
    { name: 'Installations', total: 198, resolved: 172, pending: 26 },
    { name: 'Sécurité', total: 184, resolved: 163, pending: 21 }
  ];

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  // Auto-refresh functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setLastRefresh(new Date());
    }, 60000); // Refresh every minute

    return () => clearInterval(interval);
  }, []);

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setLastRefresh(new Date());
    }, 1000);
  };

  const handleExport = () => {
    // Mock CSV export functionality
    const csvData = [
      ['Type de service', 'Total', 'Résolues', 'En attente', 'Taux de résolution'],
      ...serviceTypeData?.map(item => [
        item?.name,
        item?.total,
        item?.resolved,
        item?.pending,
        `${((item?.resolved / item?.total) * 100)?.toFixed(1)}%`
      ])
    ];

    const csvContent = csvData?.map(row => row?.join(','))?.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link?.setAttribute('href', url);
    link?.setAttribute('download', `analytics-export-${new Date()?.toISOString()?.split('T')?.[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body?.appendChild(link);
    link?.click();
    document.body?.removeChild(link);
  };

  if (isLoading) {
    return <LoadingNavigationSkeleton showBreadcrumbs={true} />;
  }

  return (
    <>
      <Helmet>
        <title>Tableau de bord analytique - AnomalyTracker</title>
        <meta name="description" content="Tableau de bord analytique complet pour la supervision des performances de gestion des anomalies et la prise de décision opérationnelle." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <NavigationHeader 
          userRole="admin" 
          userName="Marie Dubois"
          onLogout={() => console.log('Logout')}
        />
        <RoleBasedTabNavigation userRole="admin" />
        <BreadcrumbTrail userRole="admin" />

        <main className="px-6 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">
                  Tableau de bord analytique
                </h1>
                <p className="text-muted-foreground">
                  Supervision complète des performances et tendances de gestion des anomalies
                </p>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Icon name="Clock" size={16} />
                <span>Dernière mise à jour: {lastRefresh?.toLocaleTimeString('fr-FR')}</span>
              </div>
            </div>
          </div>

          {/* Filter Controls */}
          <FilterControls
            dateRange={dateRange}
            setDateRange={setDateRange}
            selectedDepartment={selectedDepartment}
            setSelectedDepartment={setSelectedDepartment}
            selectedServiceType={selectedServiceType}
            setSelectedServiceType={setSelectedServiceType}
            onRefresh={handleRefresh}
            onExport={handleExport}
            isLoading={isLoading}
          />

          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {kpiData?.map((kpi, index) => (
              <KPICard
                key={index}
                title={kpi?.title}
                value={kpi?.value}
                change={kpi?.change}
                changeType={kpi?.changeType}
                icon={kpi?.icon}
                description={kpi?.description}
              />
            ))}
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Status Distribution */}
            <StatusDonutChart data={statusData} />

            {/* Temporal Evolution */}
            <TemporalChart
              data={temporalData}
              title="Évolution temporelle"
              icon="TrendingUp"
            />
          </div>

          {/* Service Type Distribution */}
          <div className="mb-8">
            <ServiceTypeChart data={serviceTypeData} />
          </div>

          {/* Summary Statistics */}
          <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center">
                <Icon name="BarChart" size={18} className="text-success" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">Résumé des performances</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <div className="text-2xl font-bold text-primary mb-2">94,2%</div>
                <div className="text-sm text-muted-foreground">Satisfaction client</div>
              </div>
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <div className="text-2xl font-bold text-success mb-2">1,8j</div>
                <div className="text-sm text-muted-foreground">Temps de résolution moyen</div>
              </div>
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <div className="text-2xl font-bold text-accent mb-2">15</div>
                <div className="text-sm text-muted-foreground">Techniciens actifs</div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default AdminAnalyticsDashboard;
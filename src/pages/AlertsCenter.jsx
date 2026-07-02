import { useMemo, useState } from 'react';
import PageHeader from '../components/common/PageHeader.jsx';
import SearchBar from '../components/common/SearchBar.jsx';
import AlertCard from '../components/cards/AlertCard.jsx';
import Skeleton from '../components/feedback/Skeleton.jsx';
import { useAlerts } from '../hooks/useAlerts.js';
import { useToast } from '../context/ToastContext.jsx';

export default function AlertsCenter() {
  const { data = [], isLoading } = useAlerts();
  const [query, setQuery] = useState('');
  const { notify } = useToast();
  const alerts = useMemo(() => data.filter((alert) => `${alert.title} ${alert.machine}`.toLowerCase().includes(query.toLowerCase())), [data, query]);
  if (isLoading) return <Skeleton rows={4} />;
  return (
    <>
      <PageHeader title="Alerts Center" eyebrow="Operational risk queue" description="Filter, inspect, resolve, and mark fleet alerts as read." />
      <div className="mb-4 max-w-xl"><SearchBar value={query} onChange={setQuery} placeholder="Search alerts" /></div>
      <section className="space-y-4">
        {alerts.map((alert) => <AlertCard key={alert.id} alert={alert} onResolve={() => notify('Alert marked resolved')} />)}
      </section>
    </>
  );
}

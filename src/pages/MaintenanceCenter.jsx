import PageHeader from '../components/common/PageHeader.jsx';
import Button from '../components/common/Button.jsx';
import StatusBadge from '../components/common/StatusBadge.jsx';
import Timeline from '../components/common/Timeline.jsx';
import Skeleton from '../components/feedback/Skeleton.jsx';
import { useMaintenance } from '../hooks/useMaintenance.js';

export default function MaintenanceCenter() {
  const { data = [], isLoading } = useMaintenance();
  if (isLoading) return <Skeleton rows={4} />;
  return (
    <>
      <PageHeader title="Maintenance Center" eyebrow="Work orchestration" description="Schedule work, assign engineers, generate reports, and review maintenance timelines." actions={<><Button>Generate Report</Button><Button variant="secondary">Assign Engineer</Button></>} />
      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="glass-panel overflow-hidden rounded-lg">
          <div className="grid grid-cols-5 gap-3 border-b border-white/10 px-4 py-3 text-xs uppercase tracking-[0.16em] text-slate-500">
            <span>Task</span><span>Machine</span><span>Engineer</span><span>Status</span><span>Due</span>
          </div>
          {data.map((item) => (
            <div key={item.id} className="grid grid-cols-1 gap-3 border-b border-white/10 px-4 py-4 text-sm text-slate-300 md:grid-cols-5">
              <span className="font-semibold text-white">{item.title}</span><span>{item.machine}</span><span>{item.engineer}</span><StatusBadge status={item.status} /><span>{item.due}</span>
            </div>
          ))}
        </div>
        <div className="glass-panel rounded-lg p-5">
          <h2 className="font-semibold text-white">Maintenance Timeline</h2>
          <div className="mt-5"><Timeline items={data.map((item) => ({ title: item.title, time: item.due, detail: item.detail }))} /></div>
        </div>
      </section>
    </>
  );
}

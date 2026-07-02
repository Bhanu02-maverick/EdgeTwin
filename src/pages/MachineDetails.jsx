import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { FiCpu, FiDownload, FiMessageSquare, FiTool } from 'react-icons/fi';
import PageHeader from '../components/common/PageHeader.jsx';
import StatusBadge from '../components/common/StatusBadge.jsx';
import HealthMeter from '../components/common/HealthMeter.jsx';
import CircularProgress from '../components/common/CircularProgress.jsx';
import Button from '../components/common/Button.jsx';
import ChartShell from '../components/charts/ChartShell.jsx';
import { AppAreaChart, AppBarChart, TrendLineChart } from '../components/charts/AppCharts.jsx';
import Timeline from '../components/common/Timeline.jsx';
import Skeleton from '../components/feedback/Skeleton.jsx';
import { useMachine } from '../hooks/useMachines.js';

export default function MachineDetails() {
  const { id } = useParams();
  const { data: machine, isLoading } = useMachine(id);
  if (isLoading || !machine) return <Skeleton rows={4} />;
  const sensorItems = Object.entries(machine.sensors);
  return (
    <>
      <PageHeader
        title={machine.name}
        eyebrow="Machine intelligence profile"
        description={`${machine.type} at ${machine.location}`}
        actions={<><Link to="/digital-twin"><Button variant="secondary">Open Digital Twin</Button></Link><Link to="/maintenance"><Button icon={FiTool}>Generate Maintenance</Button></Link><Link to="/reports"><Button variant="secondary" icon={FiDownload}>Export Report</Button></Link></>}
      />
      <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="glass-panel rounded-lg p-5">
          <div className="grid aspect-video place-items-center rounded-lg border border-white/10 bg-[linear-gradient(135deg,rgba(37,99,235,0.18),rgba(15,23,42,0.7))]">
            <FiCpu className="text-7xl text-blue-200" />
          </div>
          <div className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
            {[
              ['Installation Date', machine.installationDate],
              ['Last Maintenance', machine.lastMaintenance],
              ['Operating Hours', machine.operatingHours],
              ['Remaining Useful Life', machine.remainingUsefulLife],
              ['Expected Downtime', machine.expectedDowntime],
              ['Failure Cause', machine.failureCause],
            ].map(([label, value]) => (
              <div key={label} className="rounded-lg bg-white/[0.04] p-3"><p className="text-slate-500">{label}</p><p className="mt-1 font-semibold text-white">{value}</p></div>
            ))}
          </div>
        </div>
        <div className="glass-panel rounded-lg p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <StatusBadge status={machine.status} />
            <CircularProgress value={machine.failureProbability} label="Failure Probability" />
            <CircularProgress value={machine.confidence || 0} label="Confidence Score" />
          </div>
          <div className="mt-6"><HealthMeter value={machine.healthScore} /></div>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {sensorItems.map(([label, value]) => (
              <div key={label} className="rounded-lg bg-white/[0.04] p-4">
                <p className="capitalize text-slate-400">{label}</p>
                <p className="mt-2 text-xl font-semibold text-white">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="mt-6 grid gap-6 xl:grid-cols-3">
        <ChartShell title="Temperature Trend"><AppAreaChart data={machine.trends?.temperature || []} /></ChartShell>
        <ChartShell title="Vibration Trend"><AppBarChart data={machine.trends?.vibration || []} /></ChartShell>
        <ChartShell title="Pressure Trend"><TrendLineChart data={machine.trends?.pressure || []} /></ChartShell>
      </section>
      <section className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <ChartShell title="Historical Health"><TrendLineChart data={machine.history} /></ChartShell>
        <div className="glass-panel rounded-lg p-5">
          <h2 className="font-semibold text-white">Maintenance History</h2>
          <div className="mt-5"><Timeline items={(machine.maintenanceHistory || []).map((task) => ({ title: task.title, time: task.due || task.createdAt, detail: task.detail || task.status }))} /></div>
        </div>
      </section>
      <section className="mt-6 grid gap-6 xl:grid-cols-[1fr_1fr_1fr]">
        <div className="glass-panel rounded-lg p-5">
          <h2 className="font-semibold text-white">AI Generated Summary</h2>
          <div className="mt-4 space-y-3 text-sm text-slate-300">
            {(machine.aiExplanation || []).map((item) => <p key={item} className="rounded-lg bg-white/[0.04] p-3">{item}</p>)}
          </div>
          <Link to="/copilot"><Button className="mt-5" variant="secondary" icon={FiMessageSquare}>Ask Copilot</Button></Link>
        </div>
        <div className="glass-panel rounded-lg p-5">
          <h2 className="font-semibold text-white">Repair Recommendations</h2>
          <div className="mt-4 space-y-2">
            {(machine.repairRecommendations || []).map((item) => <p key={item} className="rounded-lg bg-white/[0.04] px-3 py-2 text-sm text-slate-300">{item}</p>)}
          </div>
        </div>
        <div className="glass-panel rounded-lg p-5">
          <h2 className="font-semibold text-white">Repair Checklist</h2>
          <div className="mt-4 space-y-2">
            {(machine.repairChecklist || []).map((item) => <label key={item} className="flex items-center gap-3 rounded-lg bg-white/[0.04] px-3 py-2 text-sm text-slate-300"><input type="checkbox" className="accent-primary" />{item}</label>)}
          </div>
        </div>
      </section>
      <section className="mt-6 glass-panel rounded-lg p-5">
        <h2 className="font-semibold text-white">Alert Timeline</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {(machine.currentAlerts || []).map((alert) => (
            <div key={alert._id} className="rounded-lg bg-white/[0.04] p-4">
              <StatusBadge status={alert.severity} />
              <p className="mt-3 font-semibold text-white">{alert.title}</p>
              <p className="mt-2 text-sm text-slate-400">{alert.description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

import { Link } from 'react-router-dom';
import { FiActivity, FiAlertTriangle, FiCpu, FiTool, FiWifiOff, FiZap } from 'react-icons/fi';
import PageHeader from '../components/common/PageHeader.jsx';
import StatCard from '../components/common/StatCard.jsx';
import ChartShell from '../components/charts/ChartShell.jsx';
import { AppAreaChart, AppBarChart, AppPieChart } from '../components/charts/AppCharts.jsx';
import Timeline from '../components/common/Timeline.jsx';
import Button from '../components/common/Button.jsx';
import StatusBadge from '../components/common/StatusBadge.jsx';
import Skeleton from '../components/feedback/Skeleton.jsx';
import { useDashboard } from '../hooks/useDashboard.js';

export default function Dashboard() {
  const { data, isLoading } = useDashboard();
  if (isLoading) return <Skeleton rows={5} />;
  const stats = data.stats;
  return (
    <>
      <PageHeader
        eyebrow="Factory command center"
        title="EdgeTwin Operations Overview"
        description="Live predictive maintenance intelligence from machine telemetry, ML scoring, alerts, maintenance planning, and production risk."
        actions={<><Button>Generate Report</Button><Button variant="secondary">Schedule Maintenance</Button></>}
      />
      <section className="glass-panel mb-6 grid gap-4 rounded-lg p-4 lg:grid-cols-[1fr_1.2fr_1fr]">
        <label className="text-sm text-slate-400">Plant Selector
          <select className="focus-ring mt-2 w-full rounded-lg border border-white/10 bg-industrial-850 px-3 py-3 text-sm text-white">
            {(data.plants || [{ id: 'all', name: 'All Plants' }]).map((plant) => <option key={plant.id}>{plant.name}</option>)}
          </select>
        </label>
        <div>
          <p className="text-sm text-slate-400">Machine Categories</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {(data.machineCategories || []).map((item) => <span key={item.name} className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs text-slate-200">{item.name}: {item.value}</span>)}
          </div>
        </div>
        <div>
          <p className="text-sm text-slate-400">Real-Time Notifications</p>
          <p className="mt-2 text-2xl font-semibold text-white">{data.liveNotifications?.length || 0}</p>
        </div>
      </section>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Machines" value={stats.totalMachines} icon={FiCpu} trend="Across 5 plants" />
        <StatCard label="Healthy Machines" value={stats.healthyMachines} icon={FiActivity} tone="green" trend="73% of monitored fleet" />
        <StatCard label="Warning Machines" value={stats.warningMachines} icon={FiAlertTriangle} tone="amber" trend="Needs inspection planning" />
        <StatCard label="Critical Machines" value={stats.criticalMachines} icon={FiAlertTriangle} tone="red" trend="Immediate attention" />
        <StatCard label="Offline Machines" value={stats.offlineMachines} icon={FiWifiOff} tone="slate" />
        <StatCard label="Predictions Today" value={stats.predictionsToday} icon={FiActivity} />
        <StatCard label="Maintenance Scheduled" value={stats.maintenanceScheduled} icon={FiTool} tone="amber" />
        <StatCard label="Average Health Score" value={`${stats.averageHealthScore}%`} icon={FiActivity} tone="green" />
      </section>
      <section className="mt-6 grid gap-6 xl:grid-cols-[1.45fr_0.85fr]">
        <ChartShell title="Health Timeline"><AppAreaChart data={data.healthTrend} /></ChartShell>
        <ChartShell title="Fleet Status"><AppPieChart data={data.machineStatus} /></ChartShell>
      </section>
      <section className="mt-6 grid gap-6 xl:grid-cols-3">
        <ChartShell title="Energy Consumption Analytics"><AppAreaChart data={data.energyTrend || []} /></ChartShell>
        <ChartShell title="Failure Probability Distribution"><AppPieChart data={data.failureDistribution || []} /></ChartShell>
        <ChartShell title="Maintenance KPI"><AppBarChart data={[{ name: 'Open', value: data.maintenanceKpi?.open || 0 }, { name: 'Completed', value: data.maintenanceKpi?.completed || 0 }, { name: 'Accuracy', value: data.predictionAccuracy || 0 }]} /></ChartShell>
      </section>
      <section className="mt-6 grid gap-6 xl:grid-cols-[1fr_1fr]">
        <div className="glass-panel rounded-lg p-5">
          <h2 className="font-semibold text-white">Machine Status Heatmap</h2>
          <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
            {(data.heatmap || []).map((machine) => (
              <Link key={machine.id} to={`/machines/${machine.id}`} className="rounded-lg border border-white/10 bg-white/[0.04] p-3 transition hover:bg-white/10">
                <div className={`mb-3 h-2 rounded-full ${machine.status === 'Critical' ? 'bg-red-400' : machine.status === 'Warning' ? 'bg-amber-400' : 'bg-green-400'}`} />
                <p className="truncate text-sm font-semibold text-white">{machine.name}</p>
                <p className="mt-1 text-xs text-slate-500">Health {machine.healthScore}%</p>
              </Link>
            ))}
          </div>
        </div>
        <div className="glass-panel rounded-lg p-5">
          <h2 className="font-semibold text-white">Top Risk Assets</h2>
          <div className="mt-5 space-y-3">
            {(data.topRiskMachines || []).map((machine) => (
              <Link key={machine.code || machine._id} to={`/machines/${machine.code}`} className="flex items-center justify-between rounded-lg bg-white/[0.04] px-3 py-3 text-sm transition hover:bg-white/10">
                <span className="min-w-0 truncate text-slate-200">{machine.name}</span>
                <span className="font-semibold text-red-200">{Math.round(machine.failureProbability || 0)}%</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="mt-6 grid gap-6 xl:grid-cols-3">
        <div className="glass-panel rounded-lg p-5 xl:col-span-2">
          <h2 className="font-semibold text-white">System Event Timeline</h2>
          <div className="mt-5"><Timeline items={data.eventTimeline || data.activity} /></div>
        </div>
        <div className="glass-panel rounded-lg p-5">
          <h2 className="font-semibold text-white">Live Alerts Feed</h2>
          <div className="mt-5 space-y-4">
            {(data.recentAlerts || []).map((alert) => (
              <div key={alert.id} className="rounded-lg bg-white/[0.04] px-3 py-3 text-sm">
                <div className="flex items-center justify-between gap-3"><StatusBadge status={alert.severity} /><span className="text-xs text-slate-500">{alert.time}</span></div>
                <p className="mt-2 text-slate-200">{alert.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="mt-6 grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <div className="glass-panel rounded-lg p-5">
          <h2 className="font-semibold text-white">System Health</h2>
          <div className="mt-5 space-y-3">
            {Object.entries(data.systemHealth || {}).map(([key, value]) => (
              <div key={key} className="flex items-center justify-between rounded-lg bg-white/[0.04] px-3 py-3 text-sm capitalize">
                <span className="text-slate-400">{key}</span>
                <span className="text-green-300">{value}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="glass-panel rounded-lg p-5">
          <h2 className="font-semibold text-white">Upcoming Maintenance Calendar</h2>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {(data.upcomingMaintenance || []).map((task) => (
              <Link key={task._id} to="/maintenance" className="rounded-lg bg-white/[0.04] p-4 transition hover:bg-white/10">
                <p className="font-semibold text-white">{task.title}</p>
                <p className="mt-1 text-sm text-slate-400">{task.machineId} / {task.engineer || 'Unassigned'}</p>
                <p className="mt-3 text-xs text-blue-200">{task.due}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

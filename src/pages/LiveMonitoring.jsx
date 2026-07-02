import { useMemo, useState } from 'react';
import { FiActivity, FiDownload, FiPause, FiPlay, FiZap, FiThermometer } from 'react-icons/fi';
import PageHeader from '../components/common/PageHeader.jsx';
import SensorCard from '../components/cards/SensorCard.jsx';
import ChartShell from '../components/charts/ChartShell.jsx';
import { AppAreaChart, TrendLineChart } from '../components/charts/AppCharts.jsx';
import Button from '../components/common/Button.jsx';
import Skeleton from '../components/feedback/Skeleton.jsx';
import { useSensors } from '../hooks/useSensors.js';
import { useMachines } from '../hooks/useMachines.js';

export default function LiveMonitoring() {
  const { data, isLoading } = useSensors();
  const { data: machines = [] } = useMachines();
  const [paused, setPaused] = useState(false);
  const [machineId, setMachineId] = useState('all');
  const packetCount = useMemo(() => data?.trend?.length || 0, [data]);
  if (isLoading) return <Skeleton rows={4} />;
  const icons = [FiThermometer, FiActivity, FiZap];
  return (
    <>
      <PageHeader
        title="Live Monitoring"
        eyebrow="Streaming telemetry"
        description="Realtime sensor values, connection state, packet cadence, live charts, filtering, and export controls."
        actions={<><Button variant="secondary" icon={paused ? FiPlay : FiPause} onClick={() => setPaused((value) => !value)}>{paused ? 'Resume Stream' : 'Pause Stream'}</Button><Button icon={FiDownload}>Export Telemetry</Button></>}
      />
      <section className="glass-panel mb-6 grid gap-4 rounded-lg p-4 md:grid-cols-4">
        <label className="text-sm text-slate-400">Machine Selection
          <select className="focus-ring mt-2 w-full rounded-lg border border-white/10 bg-industrial-850 px-3 py-3 text-white" value={machineId} onChange={(event) => setMachineId(event.target.value)}>
            <option value="all">All Machines</option>
            {machines.map((machine) => <option key={machine.id} value={machine.id}>{machine.name}</option>)}
          </select>
        </label>
        <div><p className="text-sm text-slate-400">Connection Status</p><p className="mt-2 text-xl font-semibold text-green-300">{paused ? 'Paused' : 'Socket Live'}</p></div>
        <div><p className="text-sm text-slate-400">Packet Count</p><p className="mt-2 text-xl font-semibold text-white">{packetCount}</p></div>
        <div><p className="text-sm text-slate-400">Sensor Latency</p><p className="mt-2 text-xl font-semibold text-white">~120 ms</p></div>
      </section>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {data.cards.map((sensor, index) => <SensorCard key={sensor.label} {...sensor} icon={icons[index % icons.length]} />)}
      </section>
      <section className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <ChartShell title="Real-time Vibration Trend"><TrendLineChart data={data.trend} /></ChartShell>
        <ChartShell title="Historical Comparison"><AppAreaChart data={data.trend} /></ChartShell>
      </section>
      <section className="mt-6 grid gap-4 md:grid-cols-3">
        {['Temperature Sensor', 'Vibration Sensor', 'Electrical Sensor'].map((name, index) => (
          <div key={name} className="glass-panel rounded-lg p-5">
            <p className="font-semibold text-white">{name}</p>
            <p className="mt-2 text-sm text-slate-400">Frequency {index + 1}.0 Hz / Health {98 - index * 3}%</p>
            <div className="mt-4 h-2 rounded-full bg-white/10"><div className="h-2 rounded-full bg-green-400" style={{ width: `${98 - index * 3}%` }} /></div>
          </div>
        ))}
      </section>
    </>
  );
}

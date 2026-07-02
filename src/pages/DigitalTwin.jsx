import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import PageHeader from '../components/common/PageHeader.jsx';
import StatusBadge from '../components/common/StatusBadge.jsx';
import HealthMeter from '../components/common/HealthMeter.jsx';
import Skeleton from '../components/feedback/Skeleton.jsx';
import { useMachines } from '../hooks/useMachines.js';
import { useSensors } from '../hooks/useSensors.js';

const componentMap = [
  { name: 'Motor', x: 96, y: 178, w: 150, h: 94, metric: 'current' },
  { name: 'Bearing', x: 266, y: 195, w: 70, h: 60, metric: 'vibration' },
  { name: 'Gearbox', x: 360, y: 158, w: 150, h: 124, metric: 'rpm' },
  { name: 'Cooling Fan', x: 555, y: 108, w: 108, h: 108, metric: 'temperature' },
  { name: 'Hydraulic Pump', x: 570, y: 258, w: 160, h: 88, metric: 'pressure' },
  { name: 'Power Supply', x: 68, y: 318, w: 120, h: 72, metric: 'voltage' },
  { name: 'Drive Shaft', x: 232, y: 220, w: 342, h: 20, metric: 'rpm' },
  { name: 'Belts', x: 462, y: 288, w: 106, h: 16, metric: 'energy' },
  { name: 'Valves', x: 736, y: 285, w: 46, h: 46, metric: 'pressure' },
  { name: 'Sensors', x: 300, y: 90, w: 54, h: 54, metric: 'frequency' },
];

const tone = (status) => {
  if (status === 'Critical') return '#ef4444';
  if (status === 'Warning') return '#f59e0b';
  return '#22c55e';
};

export default function DigitalTwin() {
  const { data: machines = [], isLoading: machinesLoading } = useMachines();
  const { data: sensors, isLoading: sensorsLoading } = useSensors();
  const [selectedMachineId, setSelectedMachineId] = useState('');
  const [selectedComponent, setSelectedComponent] = useState(componentMap[0]);
  const machine = useMemo(() => machines.find((item) => item.id === selectedMachineId) || machines[0], [machines, selectedMachineId]);
  const sensorLookup = useMemo(() => Object.fromEntries((sensors?.cards || []).map((item) => [item.label.toLowerCase(), `${item.value}${item.unit || ''}`])), [sensors]);

  if (machinesLoading || sensorsLoading) return <Skeleton rows={5} />;
  const componentStatus = selectedComponent.name === 'Bearing' && machine?.failureProbability > 50 ? 'Critical' : machine?.status || 'Healthy';

  return (
    <>
      <PageHeader title="Digital Twin" eyebrow="Interactive industrial machine" description="Component-level live diagnostics, prediction overlays, RUL, telemetry hotspots, and maintenance context." />
      <section className="mb-6 glass-panel grid gap-4 rounded-lg p-4 lg:grid-cols-[1fr_1fr_1fr]">
        <label className="text-sm text-slate-400">Machine
          <select className="focus-ring mt-2 w-full rounded-lg border border-white/10 bg-industrial-850 px-3 py-3 text-white" value={machine?.id || ''} onChange={(event) => setSelectedMachineId(event.target.value)}>
            {machines.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select>
        </label>
        <div><p className="text-sm text-slate-400">Failure Probability</p><p className="mt-2 text-3xl font-semibold text-white">{Math.round(machine?.failureProbability || 0)}%</p></div>
        <div><p className="text-sm text-slate-400">Remaining Useful Life</p><p className="mt-2 text-3xl font-semibold text-white">{machine?.remainingUsefulLife || 'Unknown'}</p></div>
      </section>
      <section className="grid gap-6 xl:grid-cols-[1.4fr_0.6fr]">
        <div className="glass-panel relative overflow-hidden rounded-lg p-5">
          <svg viewBox="0 0 860 500" className="h-[560px] w-full">
            <defs>
              <filter id="hotGlow"><feGaussianBlur stdDeviation="4" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
              <linearGradient id="steel" x1="0" x2="1"><stop offset="0%" stopColor="#6b7b93" /><stop offset="100%" stopColor="#d4e0ef" /></linearGradient>
            </defs>
            <rect x="40" y="410" width="780" height="28" rx="8" fill="#1f2937" />
            <rect x="80" y="250" width="680" height="40" rx="20" fill="#24324a" />
            <motion.circle cx="610" cy="162" r="42" fill="#0f172a" stroke={tone(machine?.status)} strokeWidth="5" animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }} style={{ transformOrigin: '610px 162px' }} />
            {[0, 60, 120, 180, 240, 300].map((angle) => <motion.rect key={angle} x="605" y="120" width="10" height="84" rx="5" fill="#8ba3c7" animate={{ rotate: [angle, angle + 360] }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }} style={{ transformOrigin: '610px 162px' }} />)}
            <motion.rect x="250" y="220" width="340" height="18" rx="9" fill="url(#steel)" animate={{ opacity: [0.75, 1, 0.75] }} transition={{ duration: 1.4, repeat: Infinity }} />
            <motion.path d="M190 354 C330 306 442 332 556 296" stroke="#38bdf8" strokeWidth="7" fill="none" strokeDasharray="14 18" animate={{ strokeDashoffset: [0, -64] }} transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }} />
            {componentMap.map((part) => {
              const isSelected = selectedComponent.name === part.name;
              const status = part.name === 'Bearing' && machine?.failureProbability > 50 ? 'Critical' : machine?.status || 'Healthy';
              return (
                <g key={part.name} onClick={() => setSelectedComponent(part)} className="cursor-pointer">
                  <motion.rect
                    x={part.x}
                    y={part.y}
                    width={part.w}
                    height={part.h}
                    rx="12"
                    fill={isSelected ? 'rgba(37,99,235,0.42)' : 'rgba(148,163,184,0.12)'}
                    stroke={tone(status)}
                    strokeWidth={isSelected ? 5 : 3}
                    filter={status === 'Critical' ? 'url(#hotGlow)' : undefined}
                    animate={status === 'Critical' ? { opacity: [0.55, 1, 0.55], x: [part.x, part.x + 2, part.x] } : { opacity: 1 }}
                    transition={{ duration: 0.7, repeat: status === 'Critical' ? Infinity : 0 }}
                  />
                  <text x={part.x + 12} y={part.y + 28} fill="#e5edf8" fontSize="16" fontWeight="700">{part.name}</text>
                  <text x={part.x + 12} y={part.y + 52} fill="#94a3b8" fontSize="13">{sensorLookup[part.metric] || `${Math.round(machine?.healthScore || 0)}%`}</text>
                </g>
              );
            })}
          </svg>
        </div>
        <aside className="space-y-6">
          <div className="glass-panel rounded-lg p-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-semibold text-white">{selectedComponent.name} Diagnostics</h2>
              <StatusBadge status={componentStatus} />
            </div>
            <div className="mt-5"><HealthMeter value={selectedComponent.name === 'Bearing' ? Math.max(0, (machine?.healthScore || 0) - 8) : machine?.healthScore || 0} /></div>
            <div className="mt-5 grid gap-3 text-sm">
              <div className="rounded-lg bg-white/[0.04] p-3"><p className="text-slate-500">Live Telemetry</p><p className="mt-1 font-semibold text-white">{sensorLookup[selectedComponent.metric] || 'Waiting for stream'}</p></div>
              <div className="rounded-lg bg-white/[0.04] p-3"><p className="text-slate-500">Failure Probability</p><p className="mt-1 font-semibold text-white">{Math.round(machine?.failureProbability || 0)}%</p></div>
              <div className="rounded-lg bg-white/[0.04] p-3"><p className="text-slate-500">Maintenance History</p><p className="mt-1 font-semibold text-white">Latest task synced from maintenance center</p></div>
            </div>
          </div>
          <div className="glass-panel rounded-lg p-5">
            <h2 className="font-semibold text-white">Live Sensor Overlay</h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {(sensors?.cards || []).slice(0, 6).map((sensor) => (
                <div key={sensor.label} className="rounded-lg bg-white/[0.04] p-3">
                  <p className="text-xs text-slate-500">{sensor.label}</p>
                  <p className="mt-1 font-semibold text-white">{sensor.value}{sensor.unit}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </>
  );
}

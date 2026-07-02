import { FiMapPin } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import HealthMeter from '../common/HealthMeter.jsx';
import StatusBadge from '../common/StatusBadge.jsx';

export default function MachineCard({ machine }) {
  return (
    <Link to={`/machines/${machine.id}`} className="glass-panel block rounded-lg p-5 transition hover:-translate-y-1 hover:bg-white/[0.09]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-semibold text-white">{machine.name}</p>
          <p className="mt-1 flex items-center gap-1 text-sm text-slate-400"><FiMapPin /> {machine.location}</p>
        </div>
        <StatusBadge status={machine.status} />
      </div>
      <div className="mt-5">
        <HealthMeter value={machine.healthScore} />
      </div>
    </Link>
  );
}

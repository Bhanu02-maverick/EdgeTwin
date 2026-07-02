import { motion } from 'framer-motion';

export default function StatCard({ label, value, icon: Icon, tone = 'blue', trend }) {
  const tones = {
    blue: 'from-blue-500/25 to-blue-400/5 text-blue-200',
    green: 'from-green-500/25 to-green-400/5 text-green-200',
    amber: 'from-amber-500/25 to-amber-400/5 text-amber-200',
    red: 'from-red-500/25 to-red-400/5 text-red-200',
    slate: 'from-slate-500/25 to-slate-400/5 text-slate-200',
  };
  return (
    <motion.div whileHover={{ y: -3 }} className="glass-panel rounded-lg p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-400">{label}</p>
          <p className="mt-3 text-3xl font-semibold text-white">{value}</p>
        </div>
        {Icon && (
          <div className={`grid h-11 w-11 place-items-center rounded-lg bg-gradient-to-br ${tones[tone]}`}>
            <Icon size={20} />
          </div>
        )}
      </div>
      {trend && <p className="mt-4 text-xs text-slate-400">{trend}</p>}
    </motion.div>
  );
}

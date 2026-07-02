import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const tooltip = { contentStyle: { background: '#101827', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 8, color: '#fff' } };
const grid = '#25324a';

export function TrendLineChart({ data, dataKey = 'value' }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <CartesianGrid stroke={grid} strokeDasharray="3 3" />
        <XAxis dataKey="name" stroke="#94a3b8" />
        <YAxis stroke="#94a3b8" />
        <Tooltip {...tooltip} />
        <Line type="monotone" dataKey={dataKey} stroke="#2563EB" strokeWidth={3} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function AppAreaChart({ data, dataKey = 'value' }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data}>
        <defs>
          <linearGradient id="areaBlue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#2563EB" stopOpacity={0.45} />
            <stop offset="95%" stopColor="#2563EB" stopOpacity={0.04} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke={grid} strokeDasharray="3 3" />
        <XAxis dataKey="name" stroke="#94a3b8" />
        <YAxis stroke="#94a3b8" />
        <Tooltip {...tooltip} />
        <Area type="monotone" dataKey={dataKey} stroke="#2563EB" fill="url(#areaBlue)" strokeWidth={2} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function AppBarChart({ data, dataKey = 'value' }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data}>
        <CartesianGrid stroke={grid} strokeDasharray="3 3" />
        <XAxis dataKey="name" stroke="#94a3b8" />
        <YAxis stroke="#94a3b8" />
        <Tooltip {...tooltip} />
        <Bar dataKey={dataKey} fill="#38bdf8" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function AppPieChart({ data }) {
  const colors = ['#22c55e', '#f59e0b', '#ef4444', '#64748b'];
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Tooltip {...tooltip} />
        <Legend />
        <Pie data={data} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={3}>
          {data.map((entry, index) => <Cell key={entry.name} fill={colors[index % colors.length]} />)}
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  );
}

export function AppRadarChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <RadarChart data={data}>
        <PolarGrid stroke={grid} />
        <PolarAngleAxis dataKey="name" stroke="#cbd5e1" />
        <Tooltip {...tooltip} />
        <Radar dataKey="value" stroke="#22c55e" fill="#22c55e" fillOpacity={0.24} />
      </RadarChart>
    </ResponsiveContainer>
  );
}

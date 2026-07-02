import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/common/PageHeader.jsx';
import SearchBar from '../components/common/SearchBar.jsx';
import StatusBadge from '../components/common/StatusBadge.jsx';
import Pagination from '../components/common/Pagination.jsx';
import Skeleton from '../components/feedback/Skeleton.jsx';
import { useMachines } from '../hooks/useMachines.js';

export default function MachineList() {
  const { data = [], isLoading } = useMachines();
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('All');
  const [page, setPage] = useState(1);
  const pageSize = 4;
  const filtered = useMemo(() => data.filter((machine) => (status === 'All' || machine.status === status) && machine.name.toLowerCase().includes(query.toLowerCase())), [data, query, status]);
  const pageData = filtered.slice((page - 1) * pageSize, page * pageSize);
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));

  if (isLoading) return <Skeleton rows={4} />;
  return (
    <>
      <PageHeader title="Machine List" eyebrow="Asset registry" description="Search, filter, and drill into connected industrial assets." />
      <div className="glass-panel overflow-hidden rounded-lg">
        <div className="flex flex-col gap-3 border-b border-white/10 p-4 md:flex-row md:items-center md:justify-between">
          <SearchBar value={query} onChange={setQuery} placeholder="Search machines" />
          <select className="focus-ring rounded-lg border border-white/10 bg-industrial-850 px-3 py-2 text-sm text-slate-100" value={status} onChange={(event) => setStatus(event.target.value)}>
            {['All', 'Healthy', 'Warning', 'Critical', 'Offline'].map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-white/[0.04] text-xs uppercase tracking-[0.16em] text-slate-500">
              <tr><th className="px-4 py-3">Machine</th><th>Location</th><th>Type</th><th>Status</th><th>Health</th><th>Failure Risk</th><th className="px-4">Action</th></tr>
            </thead>
            <tbody>
              {pageData.map((machine) => (
                <tr key={machine.id} className="border-t border-white/10 text-slate-300">
                  <td className="px-4 py-4 font-semibold text-white">{machine.name}</td>
                  <td>{machine.location}</td>
                  <td>{machine.type}</td>
                  <td><StatusBadge status={machine.status} /></td>
                  <td>{machine.healthScore}%</td>
                  <td>{machine.failureProbability}%</td>
                  <td className="px-4"><Link className="text-blue-200 hover:text-blue-100" to={`/machines/${machine.id}`}>Details</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
      </div>
    </>
  );
}

import { FiDownload } from 'react-icons/fi';
import PageHeader from '../components/common/PageHeader.jsx';
import Button from '../components/common/Button.jsx';
import ChartShell from '../components/charts/ChartShell.jsx';
import { AppAreaChart, AppBarChart } from '../components/charts/AppCharts.jsx';
import { reportService } from '../services/reportService.js';
import { useToast } from '../context/ToastContext.jsx';
import { useDashboard } from '../hooks/useDashboard.js';
import { usePredictions } from '../hooks/usePredictions.js';

export default function Reports() {
  const { notify } = useToast();
  const { data: dashboard } = useDashboard();
  const { data: predictions } = usePredictions();
  const generate = async (type) => {
    await reportService.generateReport({ type });
    notify(`${type} report generated`);
  };
  return (
    <>
      <PageHeader title="Reports" eyebrow="Export center" description="Generate and export machine, maintenance, and prediction summaries." actions={<><Button icon={FiDownload} onClick={() => generate('PDF')}>Export PDF</Button><Button variant="secondary" icon={FiDownload} onClick={() => generate('CSV')}>Export CSV</Button></>} />
      <section className="grid gap-4 md:grid-cols-3 xl:grid-cols-5">
        {['Machine Report', 'Plant Report', 'Prediction Report', 'Maintenance Report', 'Risk Analysis'].map((item) => (
          <div key={item} className="glass-panel rounded-lg p-5">
            <h2 className="font-semibold text-white">{item}</h2>
            <p className="mt-2 text-sm text-slate-400">Generated through backend reports with charts, tables, timeline, and download metadata.</p>
            <Button className="mt-5" variant="secondary" onClick={() => generate(item)}>Generate</Button>
          </div>
        ))}
      </section>
      <section className="mt-6 grid gap-6 xl:grid-cols-2">
        <ChartShell title="Report Preview: Health Chart"><AppAreaChart data={dashboard?.healthTrend || []} /></ChartShell>
        <ChartShell title="Report Preview: Prediction Summary"><AppBarChart data={predictions?.history || []} /></ChartShell>
      </section>
      <section className="mt-6 glass-panel rounded-lg p-5">
        <h2 className="font-semibold text-white">Event Timeline Included In Reports</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {['Sensor Received', 'Prediction Generated', 'Alert Created', 'Maintenance Scheduled', 'Engineer Assigned', 'Issue Resolved'].map((item) => (
            <div key={item} className="rounded-lg bg-white/[0.04] p-4 text-sm text-slate-300">{item}</div>
          ))}
        </div>
      </section>
    </>
  );
}

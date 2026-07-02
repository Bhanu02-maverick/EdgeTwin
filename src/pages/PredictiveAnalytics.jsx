import PageHeader from '../components/common/PageHeader.jsx';
import StatCard from '../components/common/StatCard.jsx';
import ChartShell from '../components/charts/ChartShell.jsx';
import { AppBarChart, AppRadarChart } from '../components/charts/AppCharts.jsx';
import Skeleton from '../components/feedback/Skeleton.jsx';
import { usePredictions } from '../hooks/usePredictions.js';

export default function PredictiveAnalytics() {
  const { data, isLoading } = usePredictions();
  if (isLoading) return <Skeleton rows={4} />;
  const summary = data.summary;
  return (
    <>
      <PageHeader title="Predictive Analytics" eyebrow="ML risk intelligence" description="Failure probability, remaining useful life, explanation signals, and risk trends." />
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard label="Failure Probability" value={`${summary.failureProbability}%`} tone="red" />
        <StatCard label="Health Score" value={`${summary.healthScore}%`} tone="amber" />
        <StatCard label="Risk Level" value={summary.riskLevel} tone="red" />
        <StatCard label="Confidence" value={`${summary.confidenceScore}%`} tone="green" />
        <StatCard label="RUL" value={summary.remainingUsefulLife} />
      </section>
      <section className="mt-6 grid gap-6 xl:grid-cols-2">
        <ChartShell title="Prediction History"><AppBarChart data={data.history} /></ChartShell>
        <ChartShell title="Anomaly Heatmap Radar"><AppRadarChart data={data.radar} /></ChartShell>
      </section>
      <div className="glass-panel mt-6 rounded-lg p-5">
        <h2 className="font-semibold text-white">ML Explanation</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {data.explanations.map((item) => <p key={item} className="rounded-lg bg-white/[0.04] p-4 text-sm text-slate-300">{item}</p>)}
        </div>
      </div>
    </>
  );
}

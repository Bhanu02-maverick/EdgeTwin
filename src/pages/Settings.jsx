import PageHeader from '../components/common/PageHeader.jsx';
import Button from '../components/common/Button.jsx';
import { useToast } from '../context/ToastContext.jsx';

const sections = [
  {
    title: 'User Profile',
    fields: ['Display Name', 'Email', 'Role'],
  },
  {
    title: 'Notification Preferences',
    fields: ['Critical Alerts', 'Maintenance Reminders', 'Daily Reliability Digest'],
  },
  {
    title: 'ML Threshold Configuration',
    fields: ['Alert Threshold (%)', 'Prediction Sensitivity', 'Minimum Confidence (%)'],
  },
  {
    title: 'API Configuration',
    fields: ['Backend Base URL', 'ML API URL', 'Socket.IO Endpoint'],
  },
  {
    title: 'Security',
    fields: ['JWT Expiry', 'Role Based Access', 'Audit Logging'],
  },
  {
    title: 'System Logs',
    fields: ['Backend Health', 'MongoDB Status', 'Realtime Channel'],
  },
];

export default function Settings() {
  const { notify } = useToast();
  return (
    <>
      <PageHeader title="Settings" eyebrow="Platform governance" description="Operational configuration for roles, thresholds, API integration, security, notifications, and system logs." />
      <section className="grid gap-6 xl:grid-cols-2">
        {sections.map((section) => (
          <div key={section.title} className="glass-panel rounded-lg p-5">
            <h2 className="font-semibold text-white">{section.title}</h2>
            <div className="mt-5 space-y-4">
              {section.fields.map((field, index) => (
                <label key={field} className="block text-sm text-slate-300">
                  {field}
                  {section.title.includes('Notification') || field.includes('Status') || field.includes('Logging') || field.includes('Access') ? (
                    <span className="mt-2 flex items-center justify-between rounded-lg bg-white/[0.04] px-3 py-3">
                      <span className="text-slate-400">{field.includes('Status') ? 'Operational' : 'Enabled'}</span>
                      <input type="checkbox" defaultChecked className="h-5 w-5 accent-primary" />
                    </span>
                  ) : (
                    <input className="focus-ring mt-2 w-full rounded-lg border border-white/10 bg-white/[0.05] px-3 py-3 text-white" defaultValue={index === 0 && section.title.includes('ML') ? '65' : ''} placeholder={field} />
                  )}
                </label>
              ))}
              <Button variant="secondary" onClick={() => notify(`${section.title} saved`)}>Save {section.title}</Button>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}

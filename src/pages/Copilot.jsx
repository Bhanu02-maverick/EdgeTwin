import { useEffect, useRef, useState } from 'react';
import { FiBarChart2, FiFileText, FiSend, FiTool, FiZap } from 'react-icons/fi';
import PageHeader from '../components/common/PageHeader.jsx';
import Button from '../components/common/Button.jsx';
import { chatService } from '../services/chatService.js';

const suggestions = ['Why is CNC-24 unhealthy?', 'Explain vibration anomaly.', 'Predict next failure.', 'Generate maintenance report.', 'Schedule maintenance.', 'Which machine needs immediate attention?'];
const quickActions = [
  { label: 'Generate Report', icon: FiFileText, prompt: 'Generate a maintenance report for the highest risk machine.' },
  { label: 'Assign Engineer', icon: FiTool, prompt: 'Create a maintenance task and assign an engineer.' },
  { label: 'Explain Failure', icon: FiZap, prompt: 'Explain the most likely failure cause with evidence.' },
  { label: 'Estimate Downtime', icon: FiBarChart2, prompt: 'Estimate downtime and spare parts for the current highest risk asset.' },
];

export default function Copilot() {
  const [messages, setMessages] = useState([{ role: 'assistant', content: 'I am ready to analyze sensor anomalies, maintenance actions, and failure predictions.' }]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const endRef = useRef(null);

  useEffect(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), [messages, typing]);

  const send = async (text = input) => {
    if (!text.trim()) return;
    setInput('');
    setMessages((items) => [...items, { role: 'user', content: text }]);
    setTyping(true);
    const response = await chatService.ask({ message: text });
    setTyping(false);
    setMessages((items) => [...items, { role: 'assistant', content: response.answer }]);
  };

  return (
    <>
      <PageHeader title="AI Maintenance Copilot" eyebrow="Enterprise maintenance assistant" description="API-backed assistant for machine references, alert triage, report generation, failure explanation, maintenance actions, and downtime estimates." />
      <section className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className="glass-panel flex min-h-[650px] flex-col rounded-lg">
          <div className="border-b border-white/10 p-4">
            <div className="grid gap-3 md:grid-cols-4">
              {quickActions.map(({ label, icon: Icon, prompt }) => (
                <button key={label} className="focus-ring flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-left text-sm text-slate-200 hover:bg-white/10" onClick={() => send(prompt)}>
                  <Icon className="text-blue-200" /> {label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex-1 space-y-4 overflow-y-auto p-5">
            {messages.map((message, index) => (
              <div key={index} className={`max-w-[82%] whitespace-pre-line rounded-lg px-4 py-3 text-sm leading-6 ${message.role === 'user' ? 'ml-auto bg-primary text-white' : 'bg-white/[0.07] text-slate-200'}`}>
                {message.content}
              </div>
            ))}
            {typing && <div className="w-fit rounded-lg bg-white/[0.07] px-4 py-3 text-sm text-slate-300">Copilot is typing...</div>}
            <div ref={endRef} />
          </div>
          <div className="border-t border-white/10 p-4">
            <div className="flex gap-3">
              <textarea className="focus-ring min-h-12 flex-1 resize-none rounded-lg border border-white/10 bg-white/[0.05] px-3 py-3 text-sm text-white" value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about failures, maintenance, anomalies..." />
              <Button icon={FiSend} onClick={() => send()}>Send</Button>
            </div>
          </div>
        </div>
        <div className="glass-panel rounded-lg p-5">
          <h2 className="font-semibold text-white">Suggested Questions</h2>
          <div className="mt-4 space-y-3">
            {suggestions.map((item) => <button key={item} className="focus-ring w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-3 text-left text-sm text-slate-300 hover:bg-white/10" onClick={() => send(item)}>{item}</button>)}
          </div>
          <div className="mt-6 rounded-lg border border-white/10 bg-white/[0.04] p-4">
            <h3 className="text-sm font-semibold text-white">Conversation Context</h3>
            <p className="mt-2 text-sm text-slate-400">Copilot references latest machine risk, active alerts, predictions, and generated maintenance evidence from MongoDB.</p>
          </div>
        </div>
      </section>
    </>
  );
}

import AIConversation from '../models/AIConversation.js';
import Machine from '../models/Machine.js';
import Alert from '../models/Alert.js';
import Prediction from '../models/Prediction.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const askCopilot = asyncHandler(async (req, res) => {
  const message = req.body.message || req.body.prompt || '';
  const [machine, alert, prediction] = await Promise.all([
    Machine.findOne().sort({ failureProbability: -1 }),
    Alert.findOne().sort({ createdAt: -1 }),
    Prediction.findOne().sort({ createdAt: -1 }),
  ]);
  const answer = [
    `Based on current EdgeTwin telemetry, ${machine?.name || 'the highest-risk machine'} has ${Math.round(machine?.failureProbability || 0)}% failure probability.`,
    `Latest risk level: ${prediction?.riskLevel || 'Low'} with ${Math.round(prediction?.confidence || 0)}% confidence.`,
    alert ? `Open alert: ${alert.title}.` : 'No active critical alert is currently stored.',
    'Recommended action: inspect bearing vibration, motor temperature, lubrication, and schedule maintenance if risk remains above threshold.',
  ].join('\n\n');
  await AIConversation.create({ messages: [{ role: 'user', content: message }, { role: 'assistant', content: answer }], references: { machine: machine?._id, alert: alert?._id } });
  res.json({ answer });
});

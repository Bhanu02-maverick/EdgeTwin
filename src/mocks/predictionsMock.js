export const predictionsMock = {
  summary: { failureProbability: 71, healthScore: 54, riskLevel: 'High', confidenceScore: 89, remainingUsefulLife: '18 hours' },
  history: [
    { name: 'Day 1', value: 28 },
    { name: 'Day 2', value: 35 },
    { name: 'Day 3', value: 41 },
    { name: 'Day 4', value: 49 },
    { name: 'Day 5', value: 58 },
    { name: 'Today', value: 71 },
  ],
  radar: [
    { name: 'Thermal', value: 78 },
    { name: 'Vibration', value: 91 },
    { name: 'Electrical', value: 62 },
    { name: 'Load', value: 66 },
    { name: 'Oil', value: 59 },
  ],
  explanations: ['Bearing vibration harmonics increased 34% over baseline.', 'Thermal drift correlates with high load cycles.', 'Confidence strengthened by 216 recent sensor windows.'],
};

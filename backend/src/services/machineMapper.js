export const machineCodeFromSimulatorId = (machineId) => {
  const value = String(machineId);
  if (value.startsWith('cnc') || value.startsWith('hp') || value.startsWith('cmp') || value.startsWith('rbt') || value.startsWith('conv')) return value;
  return `machine-${value.padStart(2, '0')}`;
};

export const machineToClient = (machine) => ({
  id: machine.code,
  _id: machine._id,
  name: machine.name,
  location: machine.location,
  status: machine.status,
  healthScore: Math.round(machine.healthScore || 0),
  failureProbability: Math.round(machine.failureProbability || 0),
  confidence: Math.round(machine.confidence || 0),
  remainingUsefulLife: machine.remainingUsefulLife || 'Unknown',
  installationDate: machine.installationDate?.toISOString?.().slice(0, 10) || '',
  lastMaintenance: machine.lastMaintenance?.toISOString?.().slice(0, 10) || '',
  operatingHours: machine.operatingHours || 0,
  type: machine.type,
  category: machine.category,
  imageUrl: machine.imageUrl,
  components: machine.components || [],
});

export const predictionToClient = (prediction) => ({
  id: prediction._id,
  machineId: prediction.machineId,
  prediction: prediction.prediction,
  failureProbability: prediction.failureProbability,
  healthScore: prediction.healthScore,
  riskLevel: prediction.riskLevel,
  confidenceScore: prediction.confidence,
  remainingUsefulLife: `${prediction.rul} days`,
  createdAt: prediction.createdAt,
  explanation: prediction.explanation || [],
});

export const sensorCards = (reading) => [
  { label: 'Temperature', value: Number(reading?.temperature || 0), unit: 'C', tone: Number(reading?.temperature || 0) > 70 ? 'red' : 'blue' },
  { label: 'Humidity', value: Number(reading?.humidity || 0), unit: '%', tone: 'blue' },
  { label: 'Current', value: Number(reading?.current || 0), unit: 'A', tone: Number(reading?.current || 0) > 12 ? 'amber' : 'blue' },
  { label: 'Voltage', value: Number(reading?.voltage || 0), unit: 'V', tone: 'blue' },
  { label: 'RPM', value: Number(reading?.rpm || 0), unit: '', tone: 'amber' },
  { label: 'Vibration', value: Number(reading?.vibration || 0), unit: 'mm/s', tone: Number(reading?.vibration || 0) > 4 ? 'red' : 'blue' },
  { label: 'Pressure', value: Number(reading?.pressure || 0), unit: 'bar', tone: 'blue' },
  { label: 'Energy', value: Number(reading?.energy || 0), unit: 'kWh', tone: 'blue' },
  { label: 'Frequency', value: Number(reading?.frequency || 49.8), unit: 'Hz', tone: 'blue' },
];

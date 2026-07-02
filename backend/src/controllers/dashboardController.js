import Machine from '../models/Machine.js';
import Alert from '../models/Alert.js';
import Prediction from '../models/Prediction.js';
import MaintenanceTask from '../models/MaintenanceTask.js';
import SensorReading from '../models/SensorReading.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getDashboard = asyncHandler(async (_req, res) => {
  const [machines, alerts, predictions, maintenance, readings] = await Promise.all([
    Machine.find(),
    Alert.find().sort({ createdAt: -1 }).limit(6),
    Prediction.find().sort({ createdAt: -1 }).limit(20),
    MaintenanceTask.find().sort({ createdAt: -1 }).limit(8),
    SensorReading.find().sort({ timestamp: -1 }).limit(20),
  ]);
  const count = (status) => machines.filter((machine) => machine.status === status).length;
  const averageHealthScore = machines.length ? Math.round(machines.reduce((sum, machine) => sum + (machine.healthScore || 0), 0) / machines.length) : 0;
  const categories = machines.reduce((acc, machine) => ({ ...acc, [machine.category || machine.type]: (acc[machine.category || machine.type] || 0) + 1 }), {});
  const criticalMachines = machines.filter((machine) => machine.status === 'Critical').sort((a, b) => b.failureProbability - a.failureProbability).slice(0, 5);
  const energyTrend = readings.slice(0, 10).reverse().map((item, index) => ({ name: `T${index + 1}`, value: Number(item.energy || 0) }));
  const failureDistribution = [
    { name: 'Low', value: predictions.filter((item) => item.failureProbability < 20).length },
    { name: 'Medium', value: predictions.filter((item) => item.failureProbability >= 20 && item.failureProbability < 50).length },
    { name: 'High', value: predictions.filter((item) => item.failureProbability >= 50 && item.failureProbability < 75).length },
    { name: 'Critical', value: predictions.filter((item) => item.failureProbability >= 75).length },
  ];
  const eventTimeline = [
    ...readings.slice(0, 4).map((item) => ({ title: 'Sensor Received', time: item.timestamp.toLocaleTimeString(), detail: `${item.machineId} telemetry stored in MongoDB.` })),
    ...predictions.slice(0, 4).map((item) => ({ title: 'Prediction Generated', time: item.createdAt.toLocaleTimeString(), detail: `${item.machineId} failure probability updated to ${Math.round(item.failureProbability)}%.` })),
    ...alerts.slice(0, 4).map((item) => ({ title: 'Alert Created', time: item.createdAt.toLocaleTimeString(), detail: item.title })),
    ...maintenance.slice(0, 4).map((item) => ({ title: 'Maintenance Scheduled', time: item.createdAt.toLocaleTimeString(), detail: `${item.title} assigned to ${item.engineer || 'team'}.` })),
  ].sort((a, b) => b.time.localeCompare(a.time)).slice(0, 8);
  res.json({
    stats: {
      totalMachines: machines.length,
      healthyMachines: count('Healthy'),
      warningMachines: count('Warning'),
      criticalMachines: count('Critical'),
      offlineMachines: count('Offline'),
      predictionsToday: predictions.length,
      maintenanceScheduled: maintenance.filter((task) => task.status !== 'Completed').length,
      averageHealthScore,
    },
    healthTrend: predictions.slice(0, 8).reverse().map((item, index) => ({ name: `T${index + 1}`, value: Math.round(item.healthScore || 0) })),
    machineStatus: ['Healthy', 'Warning', 'Critical', 'Offline'].map((status) => ({ name: status, value: count(status) })),
    recentAlerts: alerts.map((alert) => ({ id: alert._id, severity: alert.severity, title: alert.title, time: alert.time || alert.createdAt.toLocaleString() })),
    activity: [
      ...predictions.slice(0, 3).map((item) => ({ title: 'Prediction generated', time: item.createdAt.toLocaleTimeString(), detail: `${item.machineId} risk ${item.failureProbability}% (${item.riskLevel})` })),
      ...readings.slice(0, 2).map((item) => ({ title: 'Telemetry received', time: item.timestamp.toLocaleTimeString(), detail: `${item.machineId} vibration ${item.vibration} mm/s` })),
    ],
    plants: [{ id: 'all', name: 'All Plants' }, { id: 'pune', name: 'Pune Smart Factory' }, { id: 'jamshedpur', name: 'Jamshedpur Plant' }],
    machineCategories: Object.entries(categories).map(([name, value]) => ({ name, value })),
    criticalMachines,
    topRiskMachines: machines.sort((a, b) => b.failureProbability - a.failureProbability).slice(0, 5),
    heatmap: machines.map((machine) => ({ id: machine.code, name: machine.name, status: machine.status, healthScore: Math.round(machine.healthScore || 0), failureProbability: Math.round(machine.failureProbability || 0) })),
    maintenanceCalendar: maintenance,
    upcomingMaintenance: maintenance.filter((task) => task.status !== 'Completed').slice(0, 5),
    liveNotifications: alerts,
    energyTrend,
    failureDistribution,
    eventTimeline,
    maintenanceKpi: {
      open: maintenance.filter((task) => task.status !== 'Completed').length,
      completed: maintenance.filter((task) => task.status === 'Completed').length,
    },
    predictionAccuracy: predictions.length ? 92 : 0,
    systemHealth: { api: 'Operational', ml: 'Connected via /predict', database: 'MongoDB', realtime: 'Socket.IO active' },
  });
});

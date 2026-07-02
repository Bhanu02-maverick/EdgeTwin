export const dashboardMock = {
  stats: {
    totalMachines: 128,
    healthyMachines: 94,
    warningMachines: 22,
    criticalMachines: 7,
    offlineMachines: 5,
    predictionsToday: 14,
    maintenanceScheduled: 18,
    averageHealthScore: 82,
  },
  healthTrend: [
    { name: 'Mon', value: 78 },
    { name: 'Tue', value: 81 },
    { name: 'Wed', value: 79 },
    { name: 'Thu', value: 84 },
    { name: 'Fri', value: 82 },
    { name: 'Sat', value: 86 },
    { name: 'Sun', value: 83 },
  ],
  machineStatus: [
    { name: 'Healthy', value: 94 },
    { name: 'Warning', value: 22 },
    { name: 'Critical', value: 7 },
    { name: 'Offline', value: 5 },
  ],
  recentAlerts: [
    { id: 'a1', severity: 'Critical', title: 'Bearing vibration exceeded threshold', time: '8 min ago' },
    { id: 'a2', severity: 'Warning', title: 'Compressor temperature drifting upward', time: '24 min ago' },
    { id: 'a3', severity: 'Information', title: 'PLC gateway reconnected', time: '1 hr ago' },
  ],
  activity: [
    { title: 'Prediction generated', time: '10:42', detail: 'CNC-24 risk increased to 71% due to vibration harmonics.' },
    { title: 'Maintenance completed', time: '09:15', detail: 'Hydraulic Press HP-08 lubrication cycle verified.' },
    { title: 'Report exported', time: '08:30', detail: 'Fleet reliability summary generated for operations review.' },
  ],
};

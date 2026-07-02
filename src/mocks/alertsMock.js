export const alertsMock = [
  { id: 'a1', severity: 'Critical', title: 'Bearing vibration exceeded threshold', description: 'CNC-24 vibration reached 8.2 mm/s with rising temperature.', time: '8 min ago', machine: 'CNC-24' },
  { id: 'a2', severity: 'Warning', title: 'Hydraulic pressure instability', description: 'HP-08 pressure oscillation detected during stamping cycle.', time: '24 min ago', machine: 'HP-08' },
  { id: 'a3', severity: 'Information', title: 'Gateway reconnected', description: 'PLC telemetry stream recovered after network failover.', time: '1 hr ago', machine: 'CONV-05' },
  { id: 'a4', severity: 'Warning', title: 'Energy consumption anomaly', description: 'Compressor CMP-17 consumed 14% more energy than expected.', time: '2 hr ago', machine: 'CMP-17' },
];

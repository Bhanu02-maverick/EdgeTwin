export const sensorsMock = {
  cards: [
    { label: 'Temperature', value: 84, unit: 'C', tone: 'red' },
    { label: 'Humidity', value: 44, unit: '%', tone: 'blue' },
    { label: 'Current', value: 18.5, unit: 'A', tone: 'amber' },
    { label: 'Voltage', value: 412, unit: 'V', tone: 'blue' },
    { label: 'RPM', value: 3200, unit: '', tone: 'amber' },
    { label: 'Vibration', value: 8.2, unit: 'mm/s', tone: 'red' },
    { label: 'Pressure', value: 6.4, unit: 'bar', tone: 'blue' },
    { label: 'Energy', value: 128, unit: 'kWh', tone: 'blue' },
    { label: 'Frequency', value: 49.8, unit: 'Hz', tone: 'blue' },
  ],
  trend: [
    { name: '10:00', value: 4.1 },
    { name: '10:10', value: 4.9 },
    { name: '10:20', value: 5.5 },
    { name: '10:30', value: 7.1 },
    { name: '10:40', value: 8.2 },
  ],
};

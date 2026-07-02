import {
  FiActivity,
  FiAlertTriangle,
  FiBarChart2,
  FiCpu,
  FiGrid,
  FiMessageSquare,
  FiMonitor,
  FiSettings,
  FiTool,
  FiFileText,
} from 'react-icons/fi';

export const navItems = [
  { label: 'Dashboard', path: '/', icon: FiGrid },
  { label: 'Machines', path: '/machines', icon: FiCpu },
  { label: 'Live Monitoring', path: '/live-monitoring', icon: FiMonitor },
  { label: 'Digital Twin', path: '/digital-twin', icon: FiActivity },
  { label: 'Predictive Analytics', path: '/analytics', icon: FiBarChart2 },
  { label: 'Alerts Center', path: '/alerts', icon: FiAlertTriangle },
  { label: 'Maintenance', path: '/maintenance', icon: FiTool },
  { label: 'AI Copilot', path: '/copilot', icon: FiMessageSquare },
  { label: 'Reports', path: '/reports', icon: FiFileText },
  { label: 'Settings', path: '/settings', icon: FiSettings },
];

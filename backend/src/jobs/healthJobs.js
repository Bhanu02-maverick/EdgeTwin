import cron from 'node-cron';
import { logger } from '../utils/logger.js';

cron.schedule('*/5 * * * *', () => {
  logger.info('Scheduled health heartbeat');
});

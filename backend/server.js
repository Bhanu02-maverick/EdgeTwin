import dotenv from 'dotenv';
dotenv.config();

import http from 'http';
import app from './src/app.js';
import { connectDatabase } from './src/config/db.js';
import { initSocket } from './src/socket/index.js';
import { logger } from './src/utils/logger.js';
import './src/jobs/healthJobs.js';

const port = process.env.PORT || 5000;
const server = http.createServer(app);

initSocket(server);

connectDatabase()
  .then(() => {
    server.listen(port, () => logger.info(`EdgeTwin backend running on port ${port}`));
  })
  .catch((error) => {
    logger.error(`Database connection failed: ${error.message}`);
    server.listen(port, () => logger.warn(`Backend running without MongoDB on port ${port}`));
  });

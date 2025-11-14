import fs from 'node:fs';
import path from 'node:path';
import pino from 'pino';

const LOG_FOLDER = path.resolve(process.cwd(), 'logs');
const LOG_FILE = path.join(LOG_FOLDER, 'application.log');

if (!fs.existsSync(LOG_FOLDER)) {
  fs.mkdirSync(LOG_FOLDER, { recursive: true });
}

const transport = pino.transport({
  targets: [
    {
      target: 'pino-pretty',
      options: {
        destination: 1,
        singleLine: true,
        translateTime: 'SYS:standard',
      },
      level: 'info',
    },
    {
      target: 'pino/file',
      options: {
        destination: LOG_FILE,
      },
      level: 'trace',
    },
  ],
});

export const logger = pino(
  {
    level: process.env.LOG_LEVEL ?? 'info',
    base: null,
  },
  transport,
);

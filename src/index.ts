import 'reflect-metadata';

import app from './app.js';
import { AppDataSource } from './data-source.js';

(async () => {
  try {
    await AppDataSource.initialize();
    app.listen(3000, () => console.log('running'));
  } catch (error) {
    console.error('Error initializing app:', error);
  }
})();

try {
  app.listen(3000, () => {
    console.log('running');
  });
} catch (error) {
  console.error({ error });
}


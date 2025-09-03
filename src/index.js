import app from './app.js';
import { AppDataSource } from './data-source.js';

await AppDataSource.initialize();

try {
  app.listen(3000, () => {
    console.log('running');
  });  
} catch (error) {
  console.error({ error });
}


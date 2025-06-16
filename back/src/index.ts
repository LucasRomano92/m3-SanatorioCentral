import { AppDataSource }  from "./config/data-source";
import { PORT } from "./config/envs";
import server from "./server";
import 'reflect-metadata';

AppDataSource.initialize()
  .then(() => {
    console.info("DB_Connection stablished");

    server.listen(PORT, () => {
      console.info(`Server listening on http://localhost:${PORT}`);
    });
  })
  .catch((error: unknown) => {
    console.error("Error al conectar la base de datos:", error);
  });



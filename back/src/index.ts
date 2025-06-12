import { PORT } from "./config/envs";
import server from "./server";
server.listen(PORT, () => {
  console.info(`server listening on port http://localhost:${PORT}`);

});

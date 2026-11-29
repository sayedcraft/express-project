import app from "./app";
import config from "./config";


const startServer = () => {
  try {
    app.listen(config.port, () => {
      console.log(`Listening on port ${config.port}`);
    });
  } catch (error) {
    console.error("Faild to connect", error);
  }
};

startServer();

import app from "./src/app.js";
import { connectionDB } from "./src/config/db.js";
import { setAuthDB } from "./src/controllers/auth_controller.js";

const startServer = async () => {
  const db = await connectionDB();
  setAuthDB(db);

  const PORT = process.env.PORT || 3000;
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
  });
};

startServer();

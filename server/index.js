import { app } from "./app.js";
import { connectDb } from "./src/configs/db.js";
import dotenv from "dotenv";

dotenv.config({
  path: "./.env.local",
});

const port = process.env.PORT || 4001;

connectDb()
  .then(() => {
    app.listen(port, () => {
      console.log(`server is running at http://localhost:${port}`);
    });
  })
  .catch((error) => console.log(error));

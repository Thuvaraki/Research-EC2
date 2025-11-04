import express from "express";
import dotenv from "dotenv/config";
import cors from "cors";
import insertRoute from "./routes/insertRoute.js";
import selectRoute from "./routes/selectRoute.js";
import updateRoute from "./routes/updateRoute.js";
import deleteRoute from "./routes/deleteRoute.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/insert", insertRoute);
app.use("/api/select", selectRoute);
app.use("/api/update", updateRoute);
app.use("/api/delete", deleteRoute);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server listening on PORT ${PORT}`);
});

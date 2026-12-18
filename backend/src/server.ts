import express from "express";
import { vehicleRouter } from "./modules/vehicles/vehicle.routes";
import { inspectionRouter } from "./modules/inspections/inspection.routes";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/vehicles", vehicleRouter);
app.use("/api/inspections", inspectionRouter);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

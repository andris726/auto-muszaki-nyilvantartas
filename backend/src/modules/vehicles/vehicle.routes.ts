import { Router, Request, Response } from "express";
import { parseVehicleFilter } from "./vehicle.filter";
import {
  createVehicle,
  deleteVehicle,
  findVehicleById,
  searchVehicles,
  updateVehicle,
} from "./vehicle.repository";
import { validateVehicleInput } from "./vehicle.validation";

export const vehicleRouter = Router();

vehicleRouter.get("/", async (req: Request, res: Response) => {
  try {
    const filter = parseVehicleFilter(req.query as Record<string, unknown>);
    const vehicles = await searchVehicles(filter);
    res.json(vehicles);
  } catch {
    res
      .status(500)
      .json({ error: "Adatbázis hiba a járművek lekérdezésekor." });
  }
});

vehicleRouter.get("/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    res.status(400).json({ error: "Érvénytelen jármű azonosító." });
    return;
  }

  try {
    const vehicle = await findVehicleById(id);
    if (!vehicle) {
      res.status(404).json({ error: "A jármű nem található." });
      return;
    }
    res.json(vehicle);
  } catch {
    res.status(500).json({ error: "Adatbázis hiba a jármű lekérdezésekor." });
  }
});

vehicleRouter.post("/", async (req: Request, res: Response) => {
  const validation = validateVehicleInput(req.body);
  if (!validation.valid) {
    res.status(400).json({ errors: validation.errors });
    return;
  }

  try {
    const created = await createVehicle(req.body);
    res.status(201).json(created);
  } catch {
    res.status(500).json({
      error:
        "Nem sikerült létrehozni a járművet (lehet, hogy a rendszám vagy VIN már létezik).",
    });
  }
});

vehicleRouter.put("/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    res.status(400).json({ error: "Érvénytelen jármű azonosító." });
    return;
  }

  const validation = validateVehicleInput(req.body);
  if (!validation.valid) {
    res.status(400).json({ errors: validation.errors });
    return;
  }

  try {
    const updated = await updateVehicle(id, req.body);
    if (!updated) {
      res.status(404).json({ error: "A jármű nem található." });
      return;
    }
    res.json(updated);
  } catch {
    res.status(500).json({ error: "Adatbázis hiba a jármű frissítésekor." });
  }
});

vehicleRouter.delete("/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    res.status(400).json({ error: "Érvénytelen jármű azonosító." });
    return;
  }

  try {
    const deleted = await deleteVehicle(id);
    if (!deleted) {
      res.status(404).json({ error: "A jármű nem található." });
      return;
    }
    res.status(204).send();
  } catch {
    res.status(500).json({ error: "Adatbázis hiba a jármű törlésekor." });
  }
});

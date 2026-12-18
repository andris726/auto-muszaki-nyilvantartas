import { Router, Request, Response } from "express";
import {
  createService,
  deleteService,
  findAllServices,
  findServiceById,
  updateService,
} from "./service.repository";
import { validateServiceInput } from "./service.validation";

export const serviceRouter = Router();

serviceRouter.get("/", async (req: Request, res: Response) => {
  try {
    let vehicleId: number | undefined;

    if (
      typeof req.query.vehicle_id === "string" &&
      req.query.vehicle_id.trim() !== ""
    ) {
      const parsed = Number(req.query.vehicle_id);
      if (!Number.isInteger(parsed) || parsed <= 0) {
        res.status(400).json({ error: "Érvénytelen vehicle_id paraméter." });
        return;
      }
      vehicleId = parsed;
    }

    const services = await findAllServices(vehicleId);
    res.json(services);
  } catch {
    res
      .status(500)
      .json({ error: "Adatbázis hiba a szervizek lekérdezésekor." });
  }
});

serviceRouter.get("/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: "Érvénytelen szerviz azonosító." });
    return;
  }

  try {
    const service = await findServiceById(id);
    if (!service) {
      res.status(404).json({ error: "A szervizbejegyzés nem található." });
      return;
    }
    res.json(service);
  } catch {
    res.status(500).json({ error: "Adatbázis hiba a szerviz lekérdezésekor." });
  }
});

serviceRouter.post("/", async (req: Request, res: Response) => {
  const validation = validateServiceInput(req.body);
  if (!validation.valid) {
    res.status(400).json({ errors: validation.errors });
    return;
  }

  try {
    const created = await createService(req.body);
    res.status(201).json(created);
  } catch {
    res.status(500).json({
      error:
        "Nem sikerült létrehozni a szervizbejegyzést (ellenőrizd a vehicle_id-t).",
    });
  }
});

serviceRouter.put("/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: "Érvénytelen szerviz azonosító." });
    return;
  }

  const validation = validateServiceInput(req.body);
  if (!validation.valid) {
    res.status(400).json({ errors: validation.errors });
    return;
  }

  try {
    const updated = await updateService(id, req.body);
    if (!updated) {
      res.status(404).json({ error: "A szervizbejegyzés nem található." });
      return;
    }
    res.json(updated);
  } catch {
    res.status(500).json({ error: "Adatbázis hiba a szerviz frissítésekor." });
  }
});

serviceRouter.delete("/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: "Érvénytelen szerviz azonosító." });
    return;
  }

  try {
    const deleted = await deleteService(id);
    if (!deleted) {
      res.status(404).json({ error: "A szervizbejegyzés nem található." });
      return;
    }
    res.status(204).send();
  } catch {
    res.status(500).json({ error: "Adatbázis hiba a szerviz törlésekor." });
  }
});

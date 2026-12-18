import { Router, Request, Response } from "express";
import {
  createInspection,
  deleteInspection,
  findAllInspections,
  findExpiringInspections,
  findInspectionById,
  updateInspection,
} from "./inspection.repository";
import { validateInspectionInput } from "./inspection.validation";

export const inspectionRouter = Router();

inspectionRouter.get("/", async (req: Request, res: Response) => {
  try {
    const vehicleId = req.query.vehicle_id
      ? Number(req.query.vehicle_id)
      : undefined;
    if (
      vehicleId !== undefined &&
      (!Number.isInteger(vehicleId) || vehicleId <= 0)
    ) {
      res.status(400).json({ error: "Érvénytelen vehicle_id paraméter." });
      return;
    }
    const inspections = await findAllInspections(vehicleId);
    res.json(inspections);
  } catch {
    res
      .status(500)
      .json({ error: "Adatbázis hiba a műszaki vizsgák lekérdezésekor." });
  }
});

inspectionRouter.get("/expiring", async (req: Request, res: Response) => {
  try {
    const days = req.query.days ? Number(req.query.days) : 30;
    if (Number.isNaN(days) || days < 0) {
      res.status(400).json({ error: "Érvénytelen days paraméter." });
      return;
    }
    const inspections = await findExpiringInspections(days);
    res.json(inspections);
  } catch {
    res
      .status(500)
      .json({ error: "Adatbázis hiba a lejáró vizsgák lekérdezésekor." });
  }
});

inspectionRouter.get("/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    res.status(400).json({ error: "Érvénytelen azonosító." });
    return;
  }

  try {
    const inspection = await findInspectionById(id);
    if (!inspection) {
      res.status(404).json({ error: "A műszaki vizsga nem található." });
      return;
    }
    res.json(inspection);
  } catch {
    res
      .status(500)
      .json({ error: "Adatbázis hiba a műszaki vizsga lekérdezésekor." });
  }
});

inspectionRouter.post("/", async (req: Request, res: Response) => {
  const validation = validateInspectionInput(req.body);
  if (!validation.valid) {
    res.status(400).json({ errors: validation.errors });
    return;
  }

  try {
    const created = await createInspection(req.body);
    res.status(201).json(created);
  } catch {
    res
      .status(500)
      .json({ error: "Nem sikerült rögzíteni a műszaki vizsgát." });
  }
});

inspectionRouter.put("/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    res.status(400).json({ error: "Érvénytelen azonosító." });
    return;
  }

  const validation = validateInspectionInput(req.body);
  if (!validation.valid) {
    res.status(400).json({ errors: validation.errors });
    return;
  }

  try {
    const updated = await updateInspection(id, req.body);
    if (!updated) {
      res.status(404).json({ error: "A műszaki vizsga nem található." });
      return;
    }
    res.json(updated);
  } catch {
    res
      .status(500)
      .json({ error: "Adatbázis hiba a műszaki vizsga frissítésekor." });
  }
});

inspectionRouter.delete("/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    res.status(400).json({ error: "Érvénytelen azonosító." });
    return;
  }

  try {
    const deleted = await deleteInspection(id);
    if (!deleted) {
      res.status(404).json({ error: "A műszaki vizsga nem található." });
      return;
    }
    res.status(204).send();
  } catch {
    res
      .status(500)
      .json({ error: "Adatbázis hiba a műszaki vizsga törlésekor." });
  }
});

export interface Vehicle {
  id: number;
  license_plate: string;
  vin: string;
  make: string;
  model: string;
  year: number;
  owner_name: string;
  created_at: string;
}

export interface CreateVehicleInput {
  license_plate: string;
  vin: string;
  make: string;
  model: string;
  year: number;
  owner_name: string;
}

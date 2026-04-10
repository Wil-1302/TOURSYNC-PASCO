import Dexie, { Table } from "dexie";
import { Tour, Visitor } from "@/types";

class TourSyncDB extends Dexie {
  tours!: Table<Tour>;
  visitors!: Table<Visitor>;

  constructor() {
    super("toursync");
    this.version(1).stores({
      tours: "id, tenantId, status, updatedAt",
      visitors: "id, tenantId, tourId, visitDate",
    });
    this.version(2).stores({
      tours: "id, tenantId, status, updatedAt",
      visitors: "id, tenantId, tourId, visitDate, syncStatus",
    });
  }
}

export const db = new TourSyncDB();

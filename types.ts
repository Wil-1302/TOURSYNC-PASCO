export interface Tour {
  id: string;
  tenantId: string;
  name: string;
  description: string;
  location: string;
  price: number;
  status: "active" | "inactive" | "draft";
  capacity: number;
  createdAt: string;
  updatedAt: string;
}

export interface Visitor {
  id: string;
  tenantId: string;
  tourId: string;
  name: string;
  email: string;
  visitDate: string;
  syncStatus: "pending" | "synced" | "error";
  createdAt: string;
}

export type SyncStatus = "synced" | "pending" | "offline" | "error";

export interface KPIData {
  activeTours: number;
  visitorsToday: number;
  syncStatus: SyncStatus;
}

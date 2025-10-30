export enum Role {
  ADMIN = 'ADMIN',
  USER = 'USER',
}

export interface User {
  id: string;
  username: string;
  role: Role;
}

export interface Farm {
  id: string;
  code: string;
  name: string;
}

export enum TransferStatus {
  PENDING = 'PENDING',
  IN_TRANSIT = 'IN_TRANSIT',
  DELIVERED = 'DELIVERED',
}

export interface FeedTransfer {
  id: string;
  outFarm: Farm;
  inFarm: Farm;
  age: number;
  totalBags: number;
  totalKg: number;
  status: TransferStatus;
  date: string;
}
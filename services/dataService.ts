import { User, Role, Farm, FeedTransfer, TransferStatus } from '../types';

// Mock Users
export let MOCK_USERS: User[] = [
  { id: '1', username: 'admin', role: Role.ADMIN },
  { id: '2', username: 'user', role: Role.USER },
];

// Mock Farms (Master Data)
export const MOCK_FARMS: Farm[] = [
  { id: 'F-001', code: 'NFC01', name: 'North Farm Complex 1' },
  { id: 'F-002', code: 'SFC01', name: 'South Farm Complex 1' },
  { id: 'F-003', code: 'EFC02', name: 'East Farm Complex 2' },
  { id: 'F-004', code: 'WFC03', name: 'West Farm Complex 3' },
];

// Mock Feed Transfers
export const MOCK_TRANSFERS: FeedTransfer[] = [
  {
    id: 'T-001',
    outFarm: MOCK_FARMS[0],
    inFarm: MOCK_FARMS[1],
    age: 45,
    totalBags: 120,
    totalKg: 6000,
    status: TransferStatus.DELIVERED,
    date: '2023-10-25',
  },
  {
    id: 'T-002',
    outFarm: MOCK_FARMS[2],
    inFarm: MOCK_FARMS[3],
    age: 30,
    totalBags: 80,
    totalKg: 4000,
    status: TransferStatus.IN_TRANSIT,
    date: '2023-10-26',
  },
   {
    id: 'T-003',
    outFarm: MOCK_FARMS[1],
    inFarm: MOCK_FARMS[0],
    age: 60,
    totalBags: 150,
    totalKg: 7500,
    status: TransferStatus.PENDING,
    date: '2023-10-27',
  },
];

// Mock Authentication Service
export const authenticate = (username: string, password: string): User | null => {
  if (password === 'password') { // Simplified password check
    return MOCK_USERS.find(u => u.username === username) || null;
  }
  return null;
};

// Mock Registration Service
export const registerUser = (username: string, password: string): {user: User | null, error: string | null} => {
    if (!username || !password) {
        return { user: null, error: 'Username and password are required.' };
    }
    if (MOCK_USERS.find(u => u.username.toLowerCase() === username.toLowerCase())) {
        return { user: null, error: 'Username already exists.' };
    }
    const newUser: User = {
        id: `U-${Date.now()}`,
        username,
        role: Role.USER
    };
    MOCK_USERS.push(newUser);
    return { user: newUser, error: null };
}
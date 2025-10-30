
import React, { createContext, useState, useContext, ReactNode, useCallback } from 'react';
import { Farm, FeedTransfer, TransferStatus } from '../types';
import { MOCK_FARMS, MOCK_TRANSFERS } from '../services/dataService';

interface DataContextType {
  farms: Farm[];
  transfers: FeedTransfer[];
  addTransfer: (transfer: Omit<FeedTransfer, 'id' | 'date' | 'status'>) => void;
  updateTransferStatus: (id: string, status: TransferStatus) => void;
  addFarm: (farm: Omit<Farm, 'id'>) => void;
  updateFarm: (farm: Farm) => void;
  deleteFarm: (id: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [farms, setFarms] = useState<Farm[]>(MOCK_FARMS);
  const [transfers, setTransfers] = useState<FeedTransfer[]>(MOCK_TRANSFERS);

  const addTransfer = useCallback((transferData: Omit<FeedTransfer, 'id' | 'date' | 'status'>) => {
    const newTransfer: FeedTransfer = {
      ...transferData,
      id: `T-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      status: TransferStatus.PENDING,
    };
    setTransfers(prev => [newTransfer, ...prev]);
  }, []);

  const updateTransferStatus = useCallback((id: string, status: TransferStatus) => {
    setTransfers(prev =>
      prev.map(t => (t.id === id ? { ...t, status } : t))
    );
  }, []);

  const addFarm = useCallback((farmData: Omit<Farm, 'id'>) => {
    const newFarm: Farm = { ...farmData, id: `F-${Date.now()}` };
    setFarms(prev => [...prev, newFarm]);
  }, []);

  const updateFarm = useCallback((updatedFarm: Farm) => {
    setFarms(prev =>
      prev.map(f => (f.id === updatedFarm.id ? updatedFarm : f))
    );
  }, []);

  const deleteFarm = useCallback((id: string) => {
    setFarms(prev => prev.filter(f => f.id !== id));
  }, []);

  return (
    <DataContext.Provider value={{ farms, transfers, addTransfer, updateTransferStatus, addFarm, updateFarm, deleteFarm }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = (): DataContextType => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

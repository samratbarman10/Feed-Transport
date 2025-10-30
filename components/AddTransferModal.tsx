
import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Farm } from '../types';
import { XIcon } from './ui/icons';

interface AddTransferModalProps {
  onClose: () => void;
}

const AddTransferModal: React.FC<AddTransferModalProps> = ({ onClose }) => {
  const { farms, addTransfer } = useData();
  const [outFarmId, setOutFarmId] = useState<string>(farms[0]?.id || '');
  const [inFarmId, setInFarmId] = useState<string>(farms[1]?.id || '');
  const [age, setAge] = useState('');
  const [totalBags, setTotalBags] = useState('');
  const [totalKg, setTotalKg] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (outFarmId === inFarmId) {
        setError("Outbound and Inbound farms cannot be the same.");
        return;
    }
     if (!outFarmId || !inFarmId || !age || !totalBags || !totalKg) {
        setError("All fields are required.");
        return;
    }
    setError('');

    const outFarm = farms.find(f => f.id === outFarmId);
    const inFarm = farms.find(f => f.id === inFarmId);

    if (outFarm && inFarm) {
        addTransfer({
            outFarm,
            inFarm,
            age: parseInt(age, 10),
            totalBags: parseInt(totalBags, 10),
            totalKg: parseInt(totalKg, 10),
        });
        onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div className="relative w-full max-w-lg p-8 mx-4 bg-white rounded-lg shadow-xl dark:bg-slate-800">
        <div className="flex items-start justify-between">
            <h2 id="modal-title" className="text-2xl font-bold text-slate-900 dark:text-white">New Feed Transfer</h2>
            <button onClick={onClose} className="p-1 text-slate-400 rounded-full hover:bg-slate-200 hover:text-slate-600 dark:hover:bg-slate-700 dark:hover:text-slate-300">
                <XIcon className="w-6 h-6" />
            </button>
        </div>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                    <label htmlFor="outFarm" className="block text-sm font-medium text-slate-700 dark:text-slate-300">From Farm</label>
                    <select id="outFarm" value={outFarmId} onChange={e => setOutFarmId(e.target.value)} className="block w-full px-3 py-2 mt-1 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600">
                        {farms.map(f => <option key={f.id} value={f.id}>{f.name}</option>)}
                    </select>
                </div>
                 <div>
                    <label htmlFor="inFarm" className="block text-sm font-medium text-slate-700 dark:text-slate-300">To Farm</label>
                    <select id="inFarm" value={inFarmId} onChange={e => setInFarmId(e.target.value)} className="block w-full px-3 py-2 mt-1 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600">
                        {farms.map(f => <option key={f.id} value={f.id}>{f.name}</option>)}
                    </select>
                </div>
            </div>
            <div>
                 <label htmlFor="age" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Age (days)</label>
                 <input type="number" id="age" value={age} onChange={e => setAge(e.target.value)} className="block w-full px-3 py-2 mt-1 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600" />
            </div>
             <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                 <div>
                    <label htmlFor="totalBags" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Total Bags</label>
                    <input type="number" id="totalBags" value={totalBags} onChange={e => setTotalBags(e.target.value)} className="block w-full px-3 py-2 mt-1 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600" />
                 </div>
                 <div>
                    <label htmlFor="totalKg" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Total Kg</label>
                    <input type="number" id="totalKg" value={totalKg} onChange={e => setTotalKg(e.target.value)} className="block w-full px-3 py-2 mt-1 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600" />
                 </div>
            </div>
             {error && <p className="text-sm text-center text-red-500">{error}</p>}
            <div className="pt-4 flex justify-end space-x-3">
                <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:bg-slate-700 dark:text-slate-200 dark:border-slate-600 dark:hover:bg-slate-600 dark:focus:ring-offset-slate-800">Cancel</button>
                <button type="submit" className="inline-flex justify-center px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-slate-800">Add Transfer</button>
            </div>
        </form>
      </div>
    </div>
  );
};

export default AddTransferModal;

import React, { useState } from 'react';
import { useData } from '../context/DataContext';

interface AddTransferPageProps {
  onTransferAdded: () => void;
}

const AddTransferPage: React.FC<AddTransferPageProps> = ({ onTransferAdded }) => {
  const { farms, addTransfer } = useData();
  const [outFarmId, setOutFarmId] = useState<string>(farms[0]?.id || '');
  const [inFarmId, setInFarmId] = useState<string>(farms.length > 1 ? farms[1].id : '');
  const [age, setAge] = useState('');
  const [totalBags, setTotalBags] = useState('');
  const [totalKg, setTotalKg] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const resetForm = () => {
    setOutFarmId(farms[0]?.id || '');
    setInFarmId(farms.length > 1 ? farms[1].id : '');
    setAge('');
    setTotalBags('');
    setTotalKg('');
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!outFarmId || !inFarmId || !age || !totalBags || !totalKg) {
      setError("All fields are required.");
      return;
    }
    if (outFarmId === inFarmId) {
      setError("Outbound and Inbound farms cannot be the same.");
      return;
    }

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
      setSuccess('Transfer added successfully! Redirecting to transfer list...');
      resetForm();
      setTimeout(() => {
        setSuccess('');
        onTransferAdded();
      }, 2000);
    } else {
        setError('Selected farms are not valid. Please refresh.');
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold leading-tight text-slate-900 dark:text-white">Create New Feed Transfer</h2>
      <div className="max-w-xl p-8 mt-4 bg-white border rounded-lg shadow-sm dark:bg-slate-800 dark:border-slate-700">
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                    <label htmlFor="outFarm" className="block text-sm font-medium text-slate-700 dark:text-slate-300">From Farm</label>
                    <select id="outFarm" value={outFarmId} onChange={e => setOutFarmId(e.target.value)} className="block w-full px-3 py-2 mt-1 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600">
                        {farms.map(f => <option key={f.id} value={f.id}>{f.name} ({f.code})</option>)}
                    </select>
                </div>
                 <div>
                    <label htmlFor="inFarm" className="block text-sm font-medium text-slate-700 dark:text-slate-300">To Farm</label>
                    <select id="inFarm" value={inFarmId} onChange={e => setInFarmId(e.target.value)} className="block w-full px-3 py-2 mt-1 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600">
                        {farms.map(f => <option key={f.id} value={f.id}>{f.name} ({f.code})</option>)}
                    </select>
                </div>
            </div>
            <div>
                 <label htmlFor="age" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Age (days)</label>
                 <input type="number" id="age" value={age} onChange={e => setAge(e.target.value)} placeholder="e.g. 45" className="block w-full px-3 py-2 mt-1 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600" />
            </div>
             <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                 <div>
                    <label htmlFor="totalBags" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Total Bags</label>
                    <input type="number" id="totalBags" value={totalBags} onChange={e => setTotalBags(e.target.value)} placeholder="e.g. 120" className="block w-full px-3 py-2 mt-1 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600" />
                 </div>
                 <div>
                    <label htmlFor="totalKg" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Total Kg</label>
                    <input type="number" id="totalKg" value={totalKg} onChange={e => setTotalKg(e.target.value)} placeholder="e.g. 6000" className="block w-full px-3 py-2 mt-1 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600" />
                 </div>
            </div>

            {error && <p className="text-sm text-center text-red-500">{error}</p>}
            {success && <p className="text-sm text-center text-green-500">{success}</p>}

            <div className="pt-2 flex justify-end space-x-3">
                <button type="button" onClick={resetForm} className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:bg-slate-700 dark:text-slate-200 dark:border-slate-600 dark:hover:bg-slate-600 dark:focus:ring-offset-slate-800">Reset</button>
                <button type="submit" className="inline-flex justify-center px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-slate-800">Create Transfer</button>
            </div>
        </form>
      </div>
    </div>
  );
};

export default AddTransferPage;
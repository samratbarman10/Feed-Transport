
import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { Farm } from '../types';
import { XIcon } from './ui/icons';

interface EditFarmModalProps {
  farm: Farm | null;
  onClose: () => void;
}

const EditFarmModal: React.FC<EditFarmModalProps> = ({ farm, onClose }) => {
  const { addFarm, updateFarm } = useData();
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const isEditing = farm !== null;

  useEffect(() => {
    if (isEditing) {
      setCode(farm.code);
      setName(farm.name);
    }
  }, [farm, isEditing]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code || !name) {
      setError('Both farm code and name are required.');
      return;
    }
    setError('');

    if (isEditing) {
      updateFarm({ ...farm, code, name });
    } else {
      addFarm({ code, name });
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div className="relative w-full max-w-lg p-8 mx-4 bg-white rounded-lg shadow-xl dark:bg-slate-800">
        <div className="flex items-start justify-between">
            <h2 id="modal-title" className="text-2xl font-bold text-slate-900 dark:text-white">{isEditing ? 'Edit Farm' : 'Add New Farm'}</h2>
            <button onClick={onClose} className="p-1 text-slate-400 rounded-full hover:bg-slate-200 hover:text-slate-600 dark:hover:bg-slate-700 dark:hover:text-slate-300">
                <XIcon className="w-6 h-6" />
            </button>
        </div>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
                <label htmlFor="farmCode" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Farm Code</label>
                <input
                    type="text"
                    id="farmCode"
                    value={code}
                    onChange={e => setCode(e.target.value)}
                    className="block w-full px-3 py-2 mt-1 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600"
                />
            </div>
            <div>
                <label htmlFor="farmName" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Farm Name</label>
                <input
                    type="text"
                    id="farmName"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="block w-full px-3 py-2 mt-1 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600"
                />
            </div>
            {error && <p className="text-sm text-center text-red-500">{error}</p>}
            <div className="pt-4 flex justify-end space-x-3">
                <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:bg-slate-700 dark:text-slate-200 dark:border-slate-600 dark:hover:bg-slate-600 dark:focus:ring-offset-slate-800">Cancel</button>
                <button type="submit" className="inline-flex justify-center px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-slate-800">
                    {isEditing ? 'Save Changes' : 'Add Farm'}
                </button>
            </div>
        </form>
      </div>
    </div>
  );
};

export default EditFarmModal;


import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Farm } from '../types';
import { EditIcon, PlusCircleIcon, Trash2Icon } from './ui/icons';
import EditFarmModal from './EditFarmModal';

const AdminPanel: React.FC = () => {
  const { farms, deleteFarm } = useData();
  const [editingFarm, setEditingFarm] = useState<Farm | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  const handleEdit = (farm: Farm) => {
    setEditingFarm(farm);
  };
  
  const handleCloseModal = () => {
    setEditingFarm(null);
    setIsCreating(false);
  }

  return (
    <div>
        <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold leading-tight text-slate-900 dark:text-white">Farm Management</h2>
            <button
                onClick={() => setIsCreating(true)}
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-slate-900"
            >
                <PlusCircleIcon className="w-5 h-5 mr-2 -ml-1" />
                Add Farm
            </button>
        </div>
        <div className="mt-4 overflow-x-auto">
            <div className="inline-block min-w-full align-middle">
                <div className="overflow-hidden bg-white border rounded-lg shadow-sm dark:bg-slate-800 dark:border-slate-700">
                    <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
                         <thead className="bg-slate-50 dark:bg-slate-700/50">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-xs font-medium tracking-wider text-left text-slate-500 uppercase dark:text-slate-400">Farm Code</th>
                                <th scope="col" className="px-6 py-3 text-xs font-medium tracking-wider text-left text-slate-500 uppercase dark:text-slate-400">Farm Name</th>
                                <th scope="col" className="relative px-6 py-3"><span className="sr-only">Actions</span></th>
                            </tr>
                        </thead>
                         <tbody className="bg-white divide-y divide-slate-200 dark:bg-slate-800 dark:divide-slate-700">
                            {farms.map((farm) => (
                                <tr key={farm.id}>
                                    <td className="px-6 py-4 text-sm font-medium text-slate-900 whitespace-nowrap dark:text-white">{farm.code}</td>
                                    <td className="px-6 py-4 text-sm text-slate-500 whitespace-nowrap dark:text-slate-400">{farm.name}</td>
                                    <td className="px-6 py-4 text-sm font-medium text-right whitespace-nowrap">
                                        <button onClick={() => handleEdit(farm)} className="p-1 text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300">
                                            <EditIcon className="w-4 h-4" />
                                        </button>
                                        <button onClick={() => deleteFarm(farm.id)} className="p-1 ml-2 text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300">
                                            <Trash2Icon className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
        {(editingFarm || isCreating) && (
            <EditFarmModal farm={editingFarm} onClose={handleCloseModal} />
        )}
    </div>
  );
};

export default AdminPanel;

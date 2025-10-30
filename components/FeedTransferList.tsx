import React from 'react';
import { useData } from '../context/DataContext';
import { FeedTransfer, TransferStatus } from '../types';
import { CheckCircle2, HourglassIcon, RocketIcon } from './ui/icons';

const StatusBadge: React.FC<{ status: TransferStatus }> = ({ status }) => {
    const statusConfig = {
        [TransferStatus.PENDING]: {
            icon: <HourglassIcon className="w-3 h-3 mr-1.5"/>,
            color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
        },
        [TransferStatus.IN_TRANSIT]: {
            icon: <RocketIcon className="w-3 h-3 mr-1.5"/>,
            color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
        },
        [TransferStatus.DELIVERED]: {
            icon: <CheckCircle2 className="w-3 h-3 mr-1.5"/>,
            color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
        }
    }
  
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusConfig[status].color}`}
    >
      {statusConfig[status].icon}
      {status.replace('_', ' ')}
    </span>
  );
};

const FeedTransferList: React.FC = () => {
    const { transfers, updateTransferStatus } = useData();

    return (
        <div>
            <h2 className="text-2xl font-semibold leading-tight text-slate-900 dark:text-white">Recent Transfers</h2>
            <div className="mt-4 overflow-x-auto">
                <div className="inline-block min-w-full align-middle">
                    <div className="overflow-hidden bg-white border rounded-lg shadow-sm dark:bg-slate-800 dark:border-slate-700">
                        <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
                            <thead className="bg-slate-50 dark:bg-slate-700/50">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-xs font-medium tracking-wider text-left text-slate-500 uppercase dark:text-slate-400">Date</th>
                                    <th scope="col" className="px-6 py-3 text-xs font-medium tracking-wider text-left text-slate-500 uppercase dark:text-slate-400">From Farm</th>
                                    <th scope="col" className="px-6 py-3 text-xs font-medium tracking-wider text-left text-slate-500 uppercase dark:text-slate-400">To Farm</th>
                                    <th scope="col" className="px-6 py-3 text-xs font-medium tracking-wider text-left text-slate-500 uppercase dark:text-slate-400">Details</th>
                                    <th scope="col" className="px-6 py-3 text-xs font-medium tracking-wider text-left text-slate-500 uppercase dark:text-slate-400">Status</th>
                                    <th scope="col" className="relative px-6 py-3"><span className="sr-only">Actions</span></th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-slate-200 dark:bg-slate-800 dark:divide-slate-700">
                                {transfers.map((transfer) => (
                                    <tr key={transfer.id}>
                                        <td className="px-6 py-4 text-sm text-slate-500 whitespace-nowrap dark:text-slate-400">{transfer.date}</td>
                                        <td className="px-6 py-4 text-sm font-medium text-slate-900 whitespace-nowrap dark:text-white">{transfer.outFarm.name} ({transfer.outFarm.code})</td>
                                        <td className="px-6 py-4 text-sm font-medium text-slate-900 whitespace-nowrap dark:text-white">{transfer.inFarm.name} ({transfer.inFarm.code})</td>
                                        <td className="px-6 py-4 text-sm text-slate-500 whitespace-nowrap dark:text-slate-400">
                                            Age: {transfer.age}d, Bags: {transfer.totalBags}, Kg: {transfer.totalKg}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <StatusBadge status={transfer.status} />
                                        </td>
                                        <td className="px-6 py-4 text-sm font-medium text-right whitespace-nowrap">
                                            {transfer.status === TransferStatus.PENDING && (
                                                <button
                                                    onClick={() => updateTransferStatus(transfer.id, TransferStatus.IN_TRANSIT)}
                                                    className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300">
                                                    Start Transport
                                                </button>
                                            )}
                                            {transfer.status === TransferStatus.IN_TRANSIT && (
                                                <button
                                                    onClick={() => updateTransferStatus(transfer.id, TransferStatus.DELIVERED)}
                                                    className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300">
                                                    Mark as Delivered
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FeedTransferList;
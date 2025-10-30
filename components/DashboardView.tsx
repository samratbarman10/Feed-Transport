import React, { useMemo } from 'react';
import { useData } from '../context/DataContext';
import { FeedTransfer, TransferStatus } from '../types';
import { CheckCircle2, HourglassIcon, RocketIcon, TruckIcon } from './ui/icons';

const TransferCard: React.FC<{ transfer: FeedTransfer; onUpdateStatus: (id: string, status: TransferStatus) => void; }> = ({ transfer, onUpdateStatus }) => {
    return (
        <div className="p-4 mb-4 bg-white border rounded-lg shadow-sm dark:bg-slate-800 dark:border-slate-700">
            <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{transfer.outFarm.code} ➔ {transfer.inFarm.code}</p>
                 <p className="text-xs text-slate-500 dark:text-slate-400">{transfer.date}</p>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">{transfer.outFarm.name} to {transfer.inFarm.name}</p>
            <div className="py-2 mt-2 border-t border-b border-slate-200 dark:border-slate-700">
                <p className="text-sm text-slate-700 dark:text-slate-300">Bags: <span className="font-medium">{transfer.totalBags}</span></p>
                <p className="text-sm text-slate-700 dark:text-slate-300">Weight: <span className="font-medium">{transfer.totalKg} kg</span></p>
            </div>
             <div className="mt-2 text-right">
                {transfer.status === TransferStatus.PENDING && (
                    <button onClick={() => onUpdateStatus(transfer.id, TransferStatus.IN_TRANSIT)} className="inline-flex items-center px-2.5 py-1.5 border border-transparent text-xs font-medium rounded shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-slate-800">
                       <RocketIcon className="w-4 h-4 mr-2 -ml-1" /> Start
                    </button>
                )}
                 {transfer.status === TransferStatus.IN_TRANSIT && (
                    <button onClick={() => onUpdateStatus(transfer.id, TransferStatus.DELIVERED)} className="inline-flex items-center px-2.5 py-1.5 border border-transparent text-xs font-medium rounded shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 dark:focus:ring-offset-slate-800">
                        <CheckCircle2 className="w-4 h-4 mr-2 -ml-1" /> Deliver
                    </button>
                )}
             </div>
        </div>
    )
}


const DashboardColumn: React.FC<{ title: string; transfers: FeedTransfer[]; icon: React.ReactNode; children: React.ReactNode }> = ({ title, transfers, icon, children }) => (
    <div className="flex-1 p-3 bg-slate-100 rounded-xl dark:bg-slate-800/50">
        <div className="flex items-center mb-4">
            {icon}
            <h3 className="ml-2 text-sm font-semibold tracking-wider text-slate-600 uppercase dark:text-slate-400">{title}</h3>
            <span className="ml-2 text-xs font-semibold text-slate-500 bg-slate-200 dark:text-slate-400 dark:bg-slate-700 rounded-full px-2 py-0.5">{transfers.length}</span>
        </div>
        <div>
            {children}
        </div>
    </div>
);


const DashboardView: React.FC = () => {
    const { transfers, updateTransferStatus } = useData();
    
    const categorizedTransfers = useMemo(() => {
        return transfers.reduce((acc, transfer) => {
            if (!acc[transfer.status]) {
                acc[transfer.status] = [];
            }
            acc[transfer.status].push(transfer);
            return acc;
        }, {} as Record<TransferStatus, FeedTransfer[]>);
    }, [transfers]);

    const pending = categorizedTransfers[TransferStatus.PENDING] || [];
    const inTransit = categorizedTransfers[TransferStatus.IN_TRANSIT] || [];
    const delivered = categorizedTransfers[TransferStatus.DELIVERED] || [];

    return (
        <div>
            <h2 className="text-2xl font-semibold leading-tight text-slate-900 dark:text-white">Transfers Overview</h2>
            <div className="flex flex-col gap-5 mt-4 md:flex-row">
                <DashboardColumn title="Pending" transfers={pending} icon={<HourglassIcon className="w-5 h-5 text-yellow-500"/>}>
                    {pending.map(t => <TransferCard key={t.id} transfer={t} onUpdateStatus={updateTransferStatus}/>)}
                </DashboardColumn>
                <DashboardColumn title="In Transit" transfers={inTransit} icon={<RocketIcon className="w-5 h-5 text-blue-500"/>}>
                    {inTransit.map(t => <TransferCard key={t.id} transfer={t} onUpdateStatus={updateTransferStatus}/>)}
                </DashboardColumn>
                <DashboardColumn title="Delivered" transfers={delivered} icon={<CheckCircle2 className="w-5 h-5 text-green-500"/>}>
                    {delivered.map(t => <TransferCard key={t.id} transfer={t} onUpdateStatus={updateTransferStatus}/>)}
                </DashboardColumn>
            </div>
        </div>
    );
};

export default DashboardView;

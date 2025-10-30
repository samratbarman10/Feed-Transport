import React, { useState } from 'react';
import { User, Role } from '../types';
import Header from './Header';
import FeedTransferList from './FeedTransferList';
import AdminPanel from './AdminPanel';
import DashboardView from './DashboardView';
import AddTransferPage from './DataExplorer';

interface DashboardPageProps {
  user: User;
  onLogout: () => void;
}

enum Tab {
  DASHBOARD,
  TRANSFERS,
  ADD_ENTRY,
  ADMIN
}

const DashboardPage: React.FC<DashboardPageProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.DASHBOARD);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200">
      <Header user={user} onLogout={onLogout} />
      <main className="p-4 mx-auto max-w-7xl sm:p-6 lg:p-8">
        <div className="mb-6 border-b border-slate-200 dark:border-slate-700">
          <nav className="flex -mb-px space-x-6" aria-label="Tabs">
             <button
              onClick={() => setActiveTab(Tab.DASHBOARD)}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === Tab.DASHBOARD
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:border-slate-600'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab(Tab.TRANSFERS)}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === Tab.TRANSFERS
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:border-slate-600'
              }`}
            >
              Transfer List
            </button>
            <button
              onClick={() => setActiveTab(Tab.ADD_ENTRY)}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === Tab.ADD_ENTRY
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:border-slate-600'
              }`}
            >
              Add Transfer
            </button>
            
            {user.role === Role.ADMIN && (
              <button
                onClick={() => setActiveTab(Tab.ADMIN)}
                className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === Tab.ADMIN
                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:border-slate-600'
                }`}
              >
                Admin Panel
              </button>
            )}
          </nav>
        </div>

        <div>
            {activeTab === Tab.DASHBOARD && <DashboardView />}
            {activeTab === Tab.TRANSFERS && <FeedTransferList />}
            {activeTab === Tab.ADD_ENTRY && <AddTransferPage onTransferAdded={() => setActiveTab(Tab.TRANSFERS)} />}
            {activeTab === Tab.ADMIN && user.role === Role.ADMIN && <AdminPanel />}
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
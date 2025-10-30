
import React from 'react';
import { User, Role } from '../types';
import { LogOutIcon, ShieldCheckIcon, TruckIcon, UserIcon } from './ui/icons';

interface HeaderProps {
  user: User;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLogout }) => {
  return (
    <header className="bg-white shadow-sm dark:bg-slate-800/50 backdrop-blur-sm sticky top-0 z-40">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
             <TruckIcon className="w-8 h-8 text-blue-600 dark:text-blue-400"/>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">
              Feed Transport Tracker
            </h1>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              {user.role === Role.ADMIN ? (
                 <ShieldCheckIcon className="w-5 h-5 text-green-500" />
              ) : (
                 <UserIcon className="w-5 h-5 text-slate-500" />
              )}
             
              <span className="hidden text-sm font-medium text-slate-700 dark:text-slate-300 sm:block">
                {user.username}
              </span>
            </div>
            <button
              onClick={onLogout}
              className="p-2 text-slate-500 rounded-full hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:hover:bg-slate-700 dark:text-slate-400 dark:hover:text-slate-200 dark:focus:ring-offset-slate-800"
              aria-label="Logout"
            >
              <LogOutIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

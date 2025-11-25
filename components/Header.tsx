
import React from 'react';
import { Clock, UserCircle, LogOut } from 'lucide-react';
import GlobalSearch from './GlobalSearch';
import { useAppContext } from '../contexts/AppContext';

const Header: React.FC = () => {
  const { currentUser, logout } = useAppContext();
  const [time, setTime] = React.useState(new Date());

  React.useEffect(() => {
    const timerId = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timerId);
  }, []);

  return (
    <header className="bg-white dark:bg-gray-800 shadow-md p-4 flex justify-between items-center gap-4">
      <GlobalSearch />
      <div className="flex items-center space-x-4 flex-shrink-0">
        <div className="hidden sm:flex items-center space-x-2 text-gray-600 dark:text-gray-400">
          <Clock size={20} />
          <span>{time.toLocaleTimeString()}</span>
        </div>
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full">
            <UserCircle size={24} />
            <div className="flex flex-col leading-tight">
              <span className="font-semibold text-sm">{currentUser?.name || 'User'}</span>
              <span className="text-xs text-gray-500 dark:text-gray-400">{currentUser?.role || 'Guest'}</span>
            </div>
          </div>
          <button 
            onClick={logout} 
            className="text-gray-500 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
            title="Logout"
          >
            <LogOut size={20} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
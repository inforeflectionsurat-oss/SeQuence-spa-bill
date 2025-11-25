import React, { useState } from 'react';
import { useAppContext } from '../contexts/AppContext';

const Login: React.FC = () => {
  const { login } = useAppContext();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(username, password)) {
      setError('');
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex flex-col justify-center items-center p-4">
      <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl w-full max-w-md">
        
        {/* Branding Section */}
        <div className="flex flex-col items-center mb-8">
          <div className="relative mb-2">
             {/* Simplified Logo Representation - Gold 'S' */}
             <div className="flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 text-white text-3xl font-bold mb-4 shadow-lg">
                S
             </div>
          </div>
          
          <h1 className="text-5xl font-script text-transparent bg-clip-text bg-gradient-to-r from-yellow-600 via-yellow-500 to-yellow-600 drop-shadow-sm mb-1">
            SeQuence
          </h1>
          <p className="text-yellow-600 font-serif italic text-sm mb-1">Leave Stress Behind</p>
          <div className="h-px w-24 bg-yellow-400 mb-1"></div>
          <p className="text-gray-500 dark:text-gray-400 text-xs uppercase tracking-widest font-semibold">Traditional Spa for Wellness</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Username</label>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full p-3 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white border border-gray-300 dark:border-gray-600 rounded focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all"
              placeholder=""
            />
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white border border-gray-300 dark:border-gray-600 rounded focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all"
              placeholder=""
            />
          </div>

          {error && <p className="text-red-500 text-sm text-center font-medium">{error}</p>}

          <button 
            type="submit" 
            className="w-full bg-gradient-to-r from-teal-700 to-teal-600 hover:from-teal-800 hover:to-teal-700 text-white font-bold py-3 rounded shadow-md transition-all transform hover:scale-[1.02]"
          >
            Login
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400 space-y-1">
          <p className="text-xs text-gray-400 mb-2">Demonstration Credentials:</p>
          <div className="grid grid-cols-2 gap-2 text-xs">
             <div className="bg-gray-50 dark:bg-gray-700 p-2 rounded">Admin: admin / password</div>
             <div className="bg-gray-50 dark:bg-gray-700 p-2 rounded">Manager: manager / password</div>
             <div className="bg-gray-50 dark:bg-gray-700 p-2 rounded">Receptionist: receptionist / password</div>
             <div className="bg-gray-50 dark:bg-gray-700 p-2 rounded">Therapist: therapist / password</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
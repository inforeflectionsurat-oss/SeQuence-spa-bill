import React from 'react';
import Card from '../components/Card';
import { Smartphone, Globe, Layers } from 'lucide-react';

const TechStackInfo: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold mb-4">Technology Stack</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Mobile Application" icon={<Smartphone size={20} />}>
          <div className="space-y-4">
             <div>
                <span className="font-semibold block text-gray-700 dark:text-gray-300 mb-1">Framework</span>
                <span className="text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded text-sm">Flutter</span>
             </div>
             <div>
                <span className="font-semibold block text-gray-700 dark:text-gray-300 mb-1">Platforms Supported</span>
                <span className="text-gray-600 dark:text-gray-400 text-sm">Android, iOS</span>
             </div>
             <div>
                <span className="font-semibold block text-gray-700 dark:text-gray-300 mb-2">Features</span>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 text-sm space-y-1">
                    <li>Customer App / Staff App / Admin App</li>
                    <li>Smooth UI/UX with single codebase</li>
                    <li>High performance, consistent design</li>
                    <li>Push Notifications (Firebase)</li>
                    <li>Offline support (optional)</li>
                </ul>
             </div>
          </div>
        </Card>

        <Card title="Web Browser Application" icon={<Globe size={20} />}>
          <div className="space-y-4">
             <div>
                <span className="font-semibold block text-gray-700 dark:text-gray-300 mb-1">Framework</span>
                <span className="text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded text-sm">Flutter Web</span>
             </div>
             <div>
                <span className="font-semibold block text-gray-700 dark:text-gray-300 mb-1">Supported Browsers</span>
                <span className="text-gray-600 dark:text-gray-400 text-sm">Chrome, Safari, Edge, Firefox</span>
             </div>
             <div>
                <span className="font-semibold block text-gray-700 dark:text-gray-300 mb-2">Features</span>
                 <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 text-sm space-y-1">
                    <li>Admin Dashboard</li>
                    <li>Appointment Scheduling</li>
                    <li>Billing & POS Module</li>
                    <li>CRM & Marketing Tools</li>
                    <li>Inventory & Payroll Management</li>
                    <li>Reports & Analytics</li>
                    <li>Real-time sync with mobile apps</li>
                 </ul>
             </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default TechStackInfo;
import React from 'react';
import WalletSummary from '../components/WalletSummary';
import QuickAccess from '../components/QuickAccess';
import Notifications from '../components/Notifications';

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's an overview of your crypto portfolio.</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <WalletSummary />
          </div>
          <div className="space-y-8">
            <QuickAccess />
            <Notifications />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
import React from 'react';
import TransactionList from '../components/TransactionList';
import FilterOptions from '../components/FilterOptions';

const TransactionHistory = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Transaction History</h1>
          <p className="text-gray-600">View and manage your complete transaction history from your MetaMask wallet with advanced filtering options.</p>
        </div>
        
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
          <div className="xl:col-span-3">
            <TransactionList />
          </div>
          <div>
            <FilterOptions />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionHistory;
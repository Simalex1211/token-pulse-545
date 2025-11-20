import React from 'react';
import LivePriceTable from '../components/LivePriceTable';
import PriceGraph from '../components/PriceGraph';

const LivePrices = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Live Prices</h1>
          <p className="text-gray-600">Real-time cryptocurrency prices and market data with interactive charts.</p>
        </div>
        
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2">
            <LivePriceTable />
          </div>
          <div>
            <PriceGraph />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LivePrices;
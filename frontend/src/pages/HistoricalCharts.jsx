import React from 'react';
import HistoricalChart from '../components/HistoricalChart';
import DateSelector from '../components/DateSelector';

const HistoricalCharts = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Historical Charts</h1>
          <p className="text-gray-600">Analyze historical price trends and patterns with interactive charts and custom date range selection.</p>
        </div>
        
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
          <div className="xl:col-span-3">
            <HistoricalChart />
          </div>
          <div>
            <DateSelector />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HistoricalCharts;
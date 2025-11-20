import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import LivePrices from './pages/LivePrices';
import HistoricalCharts from './pages/HistoricalCharts';
import TransactionHistory from './pages/TransactionHistory';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/live-prices" element={<LivePrices />} />
        <Route path="/historical-charts" element={<HistoricalCharts />} />
        <Route path="/transaction-history" element={<TransactionHistory />} />
      </Routes>
    </div>
  );
}

export default App;
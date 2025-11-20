import React, { useState } from 'react';
import { Filter, Calendar, DollarSign, Activity, Network, X, CheckCircle } from 'lucide-react';

const FilterOptions = () => {
  const [filters, setFilters] = useState({
    transactionType: 'all',
    status: 'all',
    network: 'all',
    dateRange: 'all',
    amountRange: 'all',
    customDateStart: '',
    customDateEnd: '',
    customAmountMin: '',
    customAmountMax: ''
  });
  
  const [activeFiltersCount, setActiveFiltersCount] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);

  const transactionTypes = [
    { value: 'all', label: 'All Types' },
    { value: 'send', label: 'Send', icon: '↗' },
    { value: 'receive', label: 'Receive', icon: '↙' },
    { value: 'swap', label: 'Swap', icon: '🔄' },
    { value: 'contract', label: 'Contract Interaction', icon: '📄' }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'confirmed', label: 'Confirmed', color: 'text-green-600' },
    { value: 'pending', label: 'Pending', color: 'text-yellow-600' },
    { value: 'failed', label: 'Failed', color: 'text-red-600' }
  ];

  const networkOptions = [
    { value: 'all', label: 'All Networks' },
    { value: 'ethereum', label: 'Ethereum', color: '#627EEA' },
    { value: 'bsc', label: 'BSC', color: '#F3BA2F' },
    { value: 'polygon', label: 'Polygon', color: '#8247E5' },
    { value: 'cardano', label: 'Cardano', color: '#0033AD' },
    { value: 'solana', label: 'Solana', color: '#9945FF' }
  ];

  const dateRangeOptions = [
    { value: 'all', label: 'All Time' },
    { value: '1d', label: 'Last 24 Hours' },
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 3 Months' },
    { value: '1y', label: 'Last Year' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const amountRangeOptions = [
    { value: 'all', label: 'Any Amount' },
    { value: 'small', label: 'Under $100' },
    { value: 'medium', label: '$100 - $1,000' },
    { value: 'large', label: '$1,000 - $10,000' },
    { value: 'xlarge', label: 'Over $10,000' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
    
    // Count active filters
    const newFilters = { ...filters, [filterType]: value };
    const count = Object.entries(newFilters).filter(([key, val]) => {
      if (key.startsWith('custom')) return false;
      return val !== 'all' && val !== '';
    }).length;
    setActiveFiltersCount(count);
  };

  const clearAllFilters = () => {
    setFilters({
      transactionType: 'all',
      status: 'all',
      network: 'all',
      dateRange: 'all',
      amountRange: 'all',
      customDateStart: '',
      customDateEnd: '',
      customAmountMin: '',
      customAmountMax: ''
    });
    setActiveFiltersCount(0);
  };

  const applyFilters = () => {
    // This would typically trigger a callback to the parent component or emit an event
    console.log('Applying filters:', filters);
    
    // Simulate applying filters by dispatching a custom event
    window.dispatchEvent(new CustomEvent('filtersChanged', {
      detail: filters
    }));

    // Show success feedback
    const event = new CustomEvent('showNotification', {
      detail: {
        type: 'success',
        message: 'Filters applied successfully'
      }
    });
    window.dispatchEvent(event);
  };

  const getActiveFiltersSummary = () => {
    const summary = [];
    if (filters.transactionType !== 'all') {
      const type = transactionTypes.find(t => t.value === filters.transactionType);
      summary.push(type?.label || filters.transactionType);
    }
    if (filters.status !== 'all') {
      summary.push(filters.status);
    }
    if (filters.network !== 'all') {
      summary.push(filters.network);
    }
    if (filters.dateRange !== 'all') {
      const range = dateRangeOptions.find(d => d.value === filters.dateRange);
      summary.push(range?.label || filters.dateRange);
    }
    if (filters.amountRange !== 'all') {
      const range = amountRangeOptions.find(a => a.value === filters.amountRange);
      summary.push(range?.label || filters.amountRange);
    }
    return summary;
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Filter className="h-5 w-5 text-blue-600" />
          <h2 className="text-xl font-bold text-gray-900">Filters</h2>
          {activeFiltersCount > 0 && (
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              {activeFiltersCount}
            </span>
          )}
        </div>
        {activeFiltersCount > 0 && (
          <button
            onClick={clearAllFilters}
            className="text-sm text-red-600 hover:text-red-700 transition-colors"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Active Filters Summary */}
      {activeFiltersCount > 0 && (
        <div className="mb-6 p-3 bg-blue-50 rounded-lg">
          <div className="text-sm font-medium text-blue-900 mb-2">Active Filters:</div>
          <div className="flex flex-wrap gap-2">
            {getActiveFiltersSummary().map((filter, index) => (
              <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-800">
                {filter}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Transaction Type Filter */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
          <Activity className="h-4 w-4 mr-2" />
          Transaction Type
        </h3>
        <div className="space-y-2">
          {transactionTypes.map((type) => (
            <label key={type.value} className="flex items-center space-x-3 cursor-pointer">
              <input
                type="radio"
                name="transactionType"
                value={type.value}
                checked={filters.transactionType === type.value}
                onChange={(e) => handleFilterChange('transactionType', e.target.value)}
                className="text-blue-600 focus:ring-blue-500"
              />
              <div className="flex items-center space-x-2">
                {type.icon && <span className="text-sm">{type.icon}</span>}
                <span className="text-sm text-gray-700">{type.label}</span>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Status Filter */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
          <CheckCircle className="h-4 w-4 mr-2" />
          Status
        </h3>
        <div className="space-y-2">
          {statusOptions.map((status) => (
            <label key={status.value} className="flex items-center space-x-3 cursor-pointer">
              <input
                type="radio"
                name="status"
                value={status.value}
                checked={filters.status === status.value}
                onChange={(e) => handleFilterChange('status', e.target.value)}
                className="text-blue-600 focus:ring-blue-500"
              />
              <span className={`text-sm ${status.color || 'text-gray-700'}`}>
                {status.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Network Filter */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
          <Network className="h-4 w-4 mr-2" />
          Network
        </h3>
        <div className="space-y-2">
          {networkOptions.map((network) => (
            <label key={network.value} className="flex items-center space-x-3 cursor-pointer">
              <input
                type="radio"
                name="network"
                value={network.value}
                checked={filters.network === network.value}
                onChange={(e) => handleFilterChange('network', e.target.value)}
                className="text-blue-600 focus:ring-blue-500"
              />
              <div className="flex items-center space-x-2">
                {network.color && (
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: network.color }}
                  ></div>
                )}
                <span className="text-sm text-gray-700">{network.label}</span>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Date Range Filter */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
          <Calendar className="h-4 w-4 mr-2" />
          Date Range
        </h3>
        <div className="space-y-2">
          {dateRangeOptions.map((range) => (
            <label key={range.value} className="flex items-center space-x-3 cursor-pointer">
              <input
                type="radio"
                name="dateRange"
                value={range.value}
                checked={filters.dateRange === range.value}
                onChange={(e) => handleFilterChange('dateRange', e.target.value)}
                className="text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700">{range.label}</span>
            </label>
          ))}
        </div>
        
        {filters.dateRange === 'custom' && (
          <div className="mt-3 space-y-2">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">From</label>
              <input
                type="date"
                value={filters.customDateStart}
                onChange={(e) => handleFilterChange('customDateStart', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">To</label>
              <input
                type="date"
                value={filters.customDateEnd}
                onChange={(e) => handleFilterChange('customDateEnd', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>
          </div>
        )}
      </div>

      {/* Amount Range Filter */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
          <DollarSign className="h-4 w-4 mr-2" />
          Amount Range (USD)
        </h3>
        <div className="space-y-2">
          {amountRangeOptions.map((range) => (
            <label key={range.value} className="flex items-center space-x-3 cursor-pointer">
              <input
                type="radio"
                name="amountRange"
                value={range.value}
                checked={filters.amountRange === range.value}
                onChange={(e) => handleFilterChange('amountRange', e.target.value)}
                className="text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700">{range.label}</span>
            </label>
          ))}
        </div>
        
        {filters.amountRange === 'custom' && (
          <div className="mt-3 space-y-2">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Min Amount ($)</label>
              <input
                type="number"
                value={filters.customAmountMin}
                onChange={(e) => handleFilterChange('customAmountMin', e.target.value)}
                placeholder="0"
                min="0"
                step="0.01"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Max Amount ($)</label>
              <input
                type="number"
                value={filters.customAmountMax}
                onChange={(e) => handleFilterChange('customAmountMax', e.target.value)}
                placeholder="No limit"
                min="0"
                step="0.01"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>
          </div>
        )}
      </div>

      {/* Advanced Filters */}
      <div className="mb-6">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center justify-between w-full text-left text-sm font-semibold text-gray-700 hover:text-blue-600 transition-colors"
        >
          <span>Advanced Filters</span>
          <span className={`transform transition-transform ${isExpanded ? 'rotate-180' : ''}`}>▼</span>
        </button>
        
        {isExpanded && (
          <div className="mt-4 space-y-4 pl-4 border-l-2 border-gray-100">
            <div>
              <label className="flex items-center space-x-3">
                <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                <span className="text-sm text-gray-600">Include failed transactions</span>
              </label>
            </div>
            <div>
              <label className="flex items-center space-x-3">
                <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                <span className="text-sm text-gray-600">High gas fee transactions only</span>
              </label>
            </div>
            <div>
              <label className="flex items-center space-x-3">
                <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                <span className="text-sm text-gray-600">Contract interactions only</span>
              </label>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Min Confirmations</label>
              <input
                type="number"
                placeholder="0"
                min="0"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>
          </div>
        )}
      </div>

      {/* Apply Filters Button */}
      <div className="space-y-3">
        <button
          onClick={applyFilters}
          className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
        >
          Apply Filters
        </button>
        
        <div className="text-xs text-gray-500 text-center">
          Filters will be applied to the transaction list
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-6 pt-6 border-t border-gray-100">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Quick Actions</h3>
        <div className="space-y-2">
          <button className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
            View pending transactions
          </button>
          <button className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
            Show failed transactions
          </button>
          <button className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
            Large transactions (>$1000)
          </button>
          <button className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
            Recent activity (24h)
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterOptions;
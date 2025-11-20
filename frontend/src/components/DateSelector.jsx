import React, { useState } from 'react';
import { Calendar, Clock, TrendingUp, BarChart3, Filter } from 'lucide-react';

const DateSelector = () => {
  const [startDate, setStartDate] = useState(new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedPreset, setSelectedPreset] = useState('30d');
  const [analysisType, setAnalysisType] = useState('price');
  const [granularity, setGranularity] = useState('daily');

  const presetRanges = [
    { value: '7d', label: '7 Days', days: 7 },
    { value: '30d', label: '30 Days', days: 30 },
    { value: '90d', label: '90 Days', days: 90 },
    { value: '180d', label: '6 Months', days: 180 },
    { value: '1y', label: '1 Year', days: 365 },
    { value: '2y', label: '2 Years', days: 730 },
    { value: 'ytd', label: 'YTD', days: null },
    { value: 'all', label: 'All Time', days: null }
  ];

  const analysisTypes = [
    { value: 'price', label: 'Price Analysis', icon: TrendingUp, description: 'Price trends and movements' },
    { value: 'volume', label: 'Volume Analysis', icon: BarChart3, description: 'Trading volume patterns' },
    { value: 'volatility', label: 'Volatility Analysis', icon: BarChart3, description: 'Price volatility metrics' },
    { value: 'correlation', label: 'Correlation Analysis', icon: BarChart3, description: 'Asset correlations' }
  ];

  const granularityOptions = [
    { value: 'hourly', label: 'Hourly', available: ['7d', '30d'] },
    { value: 'daily', label: 'Daily', available: ['7d', '30d', '90d', '180d', '1y', '2y', 'ytd', 'all'] },
    { value: 'weekly', label: 'Weekly', available: ['90d', '180d', '1y', '2y', 'ytd', 'all'] },
    { value: 'monthly', label: 'Monthly', available: ['1y', '2y', 'ytd', 'all'] }
  ];

  const handlePresetClick = (preset) => {
    setSelectedPreset(preset.value);
    const today = new Date();
    let startDateTime;

    switch (preset.value) {
      case 'ytd':
        startDateTime = new Date(today.getFullYear(), 0, 1);
        break;
      case 'all':
        startDateTime = new Date(2009, 0, 3); // Bitcoin genesis block date
        break;
      default:
        if (preset.days) {
          startDateTime = new Date(today.getTime() - preset.days * 24 * 60 * 60 * 1000);
        }
    }

    if (startDateTime) {
      setStartDate(startDateTime.toISOString().split('T')[0]);
    }
    setEndDate(today.toISOString().split('T')[0]);
  };

  const handleCustomDateChange = () => {
    setSelectedPreset('custom');
  };

  const getDateRangeInfo = () => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return {
      days: diffDays,
      weeks: Math.ceil(diffDays / 7),
      months: Math.ceil(diffDays / 30),
      isValid: start <= end && start <= new Date() && end <= new Date()
    };
  };

  const dateInfo = getDateRangeInfo();
  const availableGranularities = granularityOptions.filter(g => 
    g.available.includes(selectedPreset) || selectedPreset === 'custom'
  );

  const applyDateRange = () => {
    // This would typically trigger a callback to the parent component
    console.log('Applying date range:', {
      startDate,
      endDate,
      analysisType,
      granularity,
      preset: selectedPreset
    });
    
    // Simulate updating the chart data
    window.dispatchEvent(new CustomEvent('dateRangeChanged', {
      detail: {
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        analysisType,
        granularity
      }
    }));
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center space-x-2 mb-6">
        <Calendar className="h-5 w-5 text-blue-600" />
        <h2 className="text-xl font-bold text-gray-900">Date Range & Analysis</h2>
      </div>

      {/* Preset Date Ranges */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Quick Selection</h3>
        <div className="grid grid-cols-2 gap-2">
          {presetRanges.map((preset) => (
            <button
              key={preset.value}
              onClick={() => handlePresetClick(preset)}
              className={`px-3 py-2 text-sm rounded-lg border transition-colors ${
                selectedPreset === preset.value
                  ? 'bg-blue-100 border-blue-300 text-blue-700'
                  : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Custom Date Selection */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Custom Range</h3>
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => {
                setStartDate(e.target.value);
                handleCustomDateChange();
              }}
              max={new Date().toISOString().split('T')[0]}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">End Date</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => {
                setEndDate(e.target.value);
                handleCustomDateChange();
              }}
              min={startDate}
              max={new Date().toISOString().split('T')[0]}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />
          </div>
        </div>
      </div>

      {/* Date Range Info */}
      {dateInfo.isValid && (
        <div className="mb-6 p-3 bg-blue-50 rounded-lg">
          <div className="text-sm text-blue-800">
            <div className="font-medium mb-1">Selected Range</div>
            <div className="text-xs space-y-1">
              <div>{dateInfo.days} days ({dateInfo.weeks} weeks)</div>
              <div>From: {new Date(startDate).toLocaleDateString()}</div>
              <div>To: {new Date(endDate).toLocaleDateString()}</div>
            </div>
          </div>
        </div>
      )}

      {/* Analysis Type */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Analysis Type</h3>
        <div className="space-y-2">
          {analysisTypes.map((type) => {
            const IconComponent = type.icon;
            return (
              <button
                key={type.value}
                onClick={() => setAnalysisType(type.value)}
                className={`w-full flex items-start space-x-3 p-3 rounded-lg border transition-colors text-left ${
                  analysisType === type.value
                    ? 'bg-blue-50 border-blue-200 text-blue-700'
                    : 'bg-white border-gray-200 hover:bg-gray-50'
                }`}
              >
                <IconComponent className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-sm font-medium">{type.label}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{type.description}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Data Granularity */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Data Granularity</h3>
        <div className="grid grid-cols-1 gap-2">
          {availableGranularities.map((option) => (
            <button
              key={option.value}
              onClick={() => setGranularity(option.value)}
              className={`flex items-center space-x-2 px-3 py-2 text-sm rounded-lg border transition-colors ${
                granularity === option.value
                  ? 'bg-purple-50 border-purple-200 text-purple-700'
                  : 'bg-white border-gray-200 hover:bg-gray-50'
              }`}
            >
              <Clock className="h-3 w-3" />
              <span>{option.label}</span>
            </button>
          ))}
        </div>
        {availableGranularities.length === 0 && (
          <p className="text-xs text-gray-500 italic">No granularity options available for this date range</p>
        )}
      </div>

      {/* Advanced Filters */}
      <div className="mb-6">
        <details className="group">
          <summary className="flex items-center space-x-2 cursor-pointer text-sm font-semibold text-gray-700 hover:text-blue-600 transition-colors">
            <Filter className="h-4 w-4" />
            <span>Advanced Filters</span>
            <span className="ml-auto transform group-open:rotate-180 transition-transform">▼</span>
          </summary>
          <div className="mt-4 space-y-4 pl-6">
            <div>
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                <span className="text-sm text-gray-600">Include weekend data</span>
              </label>
            </div>
            <div>
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" defaultChecked />
                <span className="text-sm text-gray-600">Normalize for splits</span>
              </label>
            </div>
            <div>
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                <span className="text-sm text-gray-600">Show moving averages</span>
              </label>
            </div>
          </div>
        </details>
      </div>

      {/* Apply Button */}
      <div className="space-y-3">
        <button
          onClick={applyDateRange}
          disabled={!dateInfo.isValid}
          className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
            dateInfo.isValid
              ? 'bg-blue-600 hover:bg-blue-700 text-white'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          Apply Date Range
        </button>
        
        {!dateInfo.isValid && (
          <p className="text-xs text-red-600 text-center">
            Please select a valid date range
          </p>
        )}
      </div>

      {/* Data Point Estimate */}
      {dateInfo.isValid && (
        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <div className="text-xs text-gray-600">
            <div className="font-medium mb-1">Estimated Data Points</div>
            <div>
              {granularity === 'hourly' && `~${dateInfo.days * 24} points`}
              {granularity === 'daily' && `~${dateInfo.days} points`}
              {granularity === 'weekly' && `~${dateInfo.weeks} points`}
              {granularity === 'monthly' && `~${dateInfo.months} points`}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DateSelector;
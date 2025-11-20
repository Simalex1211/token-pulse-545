import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, BarChart3, Activity, Calendar } from 'lucide-react';

const PriceGraph = () => {
  const [selectedCrypto, setSelectedCrypto] = useState('BTC');
  const [timeframe, setTimeframe] = useState('24h');
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedDataPoint, setSelectedDataPoint] = useState(null);

  const cryptoOptions = [
    { symbol: 'BTC', name: 'Bitcoin', color: '#F7931A' },
    { symbol: 'ETH', name: 'Ethereum', color: '#627EEA' },
    { symbol: 'ADA', name: 'Cardano', color: '#0033AD' },
    { symbol: 'SOL', name: 'Solana', color: '#9945FF' },
    { symbol: 'DOT', name: 'Polkadot', color: '#E6007A' }
  ];

  const timeframes = [
    { value: '1h', label: '1H' },
    { value: '24h', label: '24H' },
    { value: '7d', label: '7D' },
    { value: '30d', label: '30D' },
    { value: '90d', label: '90D' },
    { value: '1y', label: '1Y' }
  ];

  useEffect(() => {
    const fetchChartData = async () => {
      setLoading(true);
      try {
        // TODO: Connect to the backend API when ready.
        // const response = await fetch(`http://localhost:8000/api/prices/live/chart?symbol=${selectedCrypto}&timeframe=${timeframe}`);
        // const data = await response.json();
        // setChartData(data);
        
        // Generate mock chart data
        const generateMockData = () => {
          const basePrice = {
            'BTC': 43250,
            'ETH': 2654,
            'ADA': 0.4789,
            'SOL': 98.76,
            'DOT': 7.23
          }[selectedCrypto] || 1000;

          const dataPoints = timeframe === '1h' ? 60 : timeframe === '24h' ? 24 : timeframe === '7d' ? 168 : 720;
          const volatility = 0.02; // 2% volatility
          
          const data = [];
          let currentPrice = basePrice;
          const now = new Date();
          
          for (let i = dataPoints; i >= 0; i--) {
            const randomChange = (Math.random() - 0.5) * volatility * currentPrice;
            currentPrice = Math.max(currentPrice + randomChange, basePrice * 0.7); // Prevent negative prices
            
            let timestamp;
            if (timeframe === '1h') {
              timestamp = new Date(now - i * 60 * 1000);
            } else if (timeframe === '24h') {
              timestamp = new Date(now - i * 60 * 60 * 1000);
            } else if (timeframe === '7d') {
              timestamp = new Date(now - i * 60 * 60 * 1000);
            } else {
              timestamp = new Date(now - i * 24 * 60 * 60 * 1000);
            }
            
            data.push({
              timestamp,
              price: currentPrice,
              volume: Math.random() * 1000000000
            });
          }
          
          return {
            symbol: selectedCrypto,
            data,
            currentPrice: data[data.length - 1].price,
            change24h: data[data.length - 1].price - data[0].price,
            changePercent: ((data[data.length - 1].price - data[0].price) / data[0].price) * 100,
            high24h: Math.max(...data.map(d => d.price)),
            low24h: Math.min(...data.map(d => d.price)),
            volume24h: data.reduce((sum, d) => sum + d.volume, 0)
          };
        };
        
        setTimeout(() => {
          setChartData(generateMockData());
          setLoading(false);
        }, 800);
      } catch (error) {
        console.error('Error fetching chart data:', error);
        setLoading(false);
      }
    };

    fetchChartData();
  }, [selectedCrypto, timeframe]);

  const formatPrice = (price) => {
    if (price < 1) {
      return `$${price.toFixed(4)}`;
    }
    return `$${price.toLocaleString()}`;
  };

  const formatVolume = (volume) => {
    if (volume >= 1e9) {
      return `$${(volume / 1e9).toFixed(2)}B`;
    } else if (volume >= 1e6) {
      return `$${(volume / 1e6).toFixed(2)}M`;
    }
    return `$${volume.toLocaleString()}`;
  };

  const renderMiniChart = () => {
    if (!chartData || !chartData.data) return null;
    
    const data = chartData.data;
    const maxPrice = Math.max(...data.map(d => d.price));
    const minPrice = Math.min(...data.map(d => d.price));
    const priceRange = maxPrice - minPrice;
    
    const width = 300;
    const height = 120;
    const padding = 10;
    
    const points = data.map((point, index) => {
      const x = padding + (index / (data.length - 1)) * (width - 2 * padding);
      const y = padding + ((maxPrice - point.price) / priceRange) * (height - 2 * padding);
      return `${x},${y}`;
    }).join(' ');
    
    const isPositive = chartData.changePercent >= 0;
    const strokeColor = isPositive ? '#10B981' : '#EF4444';
    const fillColor = isPositive ? '#10B98120' : '#EF444420';
    
    return (
      <div className="relative">
        <svg width={width} height={height} className="overflow-visible">
          <defs>
            <linearGradient id={`gradient-${selectedCrypto}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={fillColor} />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
          <polyline
            points={points}
            fill={`url(#gradient-${selectedCrypto})`}
            stroke={strokeColor}
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
          {selectedDataPoint && (
            <circle
              cx={selectedDataPoint.x}
              cy={selectedDataPoint.y}
              r="4"
              fill={strokeColor}
              stroke="white"
              strokeWidth="2"
            />
          )}
        </svg>
        <div 
          className="absolute inset-0 cursor-crosshair"
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const index = Math.round((x - padding) / (width - 2 * padding) * (data.length - 1));
            
            if (index >= 0 && index < data.length) {
              const point = data[index];
              const y = padding + ((maxPrice - point.price) / priceRange) * (height - 2 * padding);
              setSelectedDataPoint({ x, y, data: point, index });
            }
          }}
          onMouseLeave={() => setSelectedDataPoint(null)}
        />
      </div>
    );
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded mb-4"></div>
          <div className="flex space-x-2 mb-6">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-8 bg-gray-200 rounded w-12"></div>
            ))}
          </div>
          <div className="h-32 bg-gray-200 rounded mb-4"></div>
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex justify-between">
                <div className="h-4 bg-gray-200 rounded w-20"></div>
                <div className="h-4 bg-gray-200 rounded w-24"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const selectedCryptoData = cryptoOptions.find(c => c.symbol === selectedCrypto);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <BarChart3 className="h-5 w-5 text-gray-600" />
          <h2 className="text-xl font-bold text-gray-900">Price Chart</h2>
        </div>
        <Activity className="h-5 w-5 text-green-500 animate-pulse" />
      </div>

      {/* Crypto Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Select Cryptocurrency</label>
        <select
          value={selectedCrypto}
          onChange={(e) => setSelectedCrypto(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          {cryptoOptions.map((crypto) => (
            <option key={crypto.symbol} value={crypto.symbol}>
              {crypto.name} ({crypto.symbol})
            </option>
          ))}
        </select>
      </div>

      {/* Timeframe Selection */}
      <div className="mb-6">
        <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
          {timeframes.map((tf) => (
            <button
              key={tf.value}
              onClick={() => setTimeframe(tf.value)}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                timeframe === tf.value
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tf.label}
            </button>
          ))}
        </div>
      </div>

      {chartData ? (
        <div>
          {/* Current Price Display */}
          <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-gray-900">{selectedCryptoData?.name}</h3>
              <span className="text-sm text-gray-500 uppercase">{selectedCrypto}</span>
            </div>
            <div className="flex items-end space-x-4">
              <div className="text-2xl font-bold text-gray-900">
                {selectedDataPoint ? formatPrice(selectedDataPoint.data.price) : formatPrice(chartData.currentPrice)}
              </div>
              <div className={`flex items-center space-x-1 ${
                chartData.changePercent >= 0 ? 'text-green-500' : 'text-red-500'
              }`}>
                {chartData.changePercent >= 0 ? (
                  <TrendingUp className="h-4 w-4" />
                ) : (
                  <TrendingDown className="h-4 w-4" />
                )}
                <span className="font-medium">{Math.abs(chartData.changePercent).toFixed(2)}%</span>
              </div>
            </div>
            {selectedDataPoint && (
              <div className="mt-2 text-sm text-gray-500">
                {selectedDataPoint.data.timestamp.toLocaleString()}
              </div>
            )}
          </div>

          {/* Chart */}
          <div className="mb-6 flex justify-center">
            {renderMiniChart()}
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-gray-50 rounded-lg">
              <div className="text-sm text-gray-500 mb-1">24h High</div>
              <div className="font-semibold text-gray-900">{formatPrice(chartData.high24h)}</div>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg">
              <div className="text-sm text-gray-500 mb-1">24h Low</div>
              <div className="font-semibold text-gray-900">{formatPrice(chartData.low24h)}</div>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg col-span-2">
              <div className="text-sm text-gray-500 mb-1">24h Volume</div>
              <div className="font-semibold text-gray-900">{formatVolume(chartData.volume24h)}</div>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-8">
          <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">No chart data available</p>
        </div>
      )}

      <div className="mt-6 pt-4 border-t border-gray-100">
        <div className="text-xs text-gray-400 text-center">
          Data updates every 30 seconds
        </div>
      </div>
    </div>
  );
};

export default PriceGraph;
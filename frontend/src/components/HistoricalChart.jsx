import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, BarChart3, Download, Maximize2, Settings, Activity } from 'lucide-react';

const HistoricalChart = () => {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedCrypto, setSelectedCrypto] = useState('BTC');
  const [chartType, setChartType] = useState('line');
  const [selectedPoint, setSelectedPoint] = useState(null);
  const [dateRange, setDateRange] = useState({
    start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    end: new Date()
  });

  const cryptoOptions = [
    { symbol: 'BTC', name: 'Bitcoin', color: '#F7931A' },
    { symbol: 'ETH', name: 'Ethereum', color: '#627EEA' },
    { symbol: 'ADA', name: 'Cardano', color: '#0033AD' },
    { symbol: 'SOL', name: 'Solana', color: '#9945FF' },
    { symbol: 'DOT', name: 'Polkadot', color: '#E6007A' },
    { symbol: 'LINK', name: 'Chainlink', color: '#375BD2' },
    { symbol: 'MATIC', name: 'Polygon', color: '#8247E5' },
    { symbol: 'AVAX', name: 'Avalanche', color: '#E84142' }
  ];

  const chartTypes = [
    { value: 'line', label: 'Line Chart', icon: Activity },
    { value: 'area', label: 'Area Chart', icon: BarChart3 },
    { value: 'candlestick', label: 'Candlestick', icon: BarChart3 }
  ];

  useEffect(() => {
    const fetchHistoricalData = async () => {
      setLoading(true);
      try {
        // TODO: Connect to the backend API when ready.
        // const response = await fetch(`http://localhost:8000/api/prices/history?symbol=${selectedCrypto}&start=${dateRange.start.toISOString()}&end=${dateRange.end.toISOString()}`);
        // const data = await response.json();
        // setChartData(data);
        
        // Generate mock historical data
        const generateMockData = () => {
          const basePrice = {
            'BTC': 45000,
            'ETH': 2800,
            'ADA': 0.50,
            'SOL': 100,
            'DOT': 8,
            'LINK': 15,
            'MATIC': 0.90,
            'AVAX': 40
          }[selectedCrypto] || 1000;

          const daysDiff = Math.ceil((dateRange.end - dateRange.start) / (1000 * 60 * 60 * 24));
          const dataPoints = Math.min(daysDiff, 365); // Limit to 365 days
          
          const data = [];
          let currentPrice = basePrice;
          
          for (let i = 0; i < dataPoints; i++) {
            const date = new Date(dateRange.start.getTime() + i * 24 * 60 * 60 * 1000);
            
            // Simulate price volatility
            const randomChange = (Math.random() - 0.5) * 0.1; // 10% max daily change
            const trendFactor = Math.sin(i / 30) * 0.02; // Monthly trend cycle
            const priceChange = currentPrice * (randomChange + trendFactor);
            
            currentPrice = Math.max(currentPrice + priceChange, basePrice * 0.3);
            
            // Generate OHLCV data for candlestick
            const open = currentPrice;
            const volatility = currentPrice * 0.05;
            const high = open + Math.random() * volatility;
            const low = open - Math.random() * volatility;
            const close = low + Math.random() * (high - low);
            const volume = Math.random() * 1000000000;
            
            data.push({
              date,
              timestamp: date.getTime(),
              price: close,
              open,
              high,
              low,
              close,
              volume
            });
            
            currentPrice = close;
          }
          
          return {
            symbol: selectedCrypto,
            data,
            summary: {
              currentPrice: data[data.length - 1]?.price || basePrice,
              startPrice: data[0]?.price || basePrice,
              highestPrice: Math.max(...data.map(d => d.high)),
              lowestPrice: Math.min(...data.map(d => d.low)),
              totalVolume: data.reduce((sum, d) => sum + d.volume, 0),
              priceChange: data.length > 0 ? data[data.length - 1].price - data[0].price : 0,
              percentageChange: data.length > 0 ? ((data[data.length - 1].price - data[0].price) / data[0].price) * 100 : 0
            }
          };
        };
        
        setTimeout(() => {
          setChartData(generateMockData());
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Error fetching historical data:', error);
        setLoading(false);
      }
    };

    fetchHistoricalData();
  }, [selectedCrypto, dateRange]);

  const formatPrice = (price) => {
    if (price < 1) {
      return `$${price.toFixed(4)}`;
    }
    return `$${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const formatVolume = (volume) => {
    if (volume >= 1e9) {
      return `$${(volume / 1e9).toFixed(2)}B`;
    } else if (volume >= 1e6) {
      return `$${(volume / 1e6).toFixed(2)}M`;
    } else if (volume >= 1e3) {
      return `$${(volume / 1e3).toFixed(2)}K`;
    }
    return `$${volume.toFixed(2)}`;
  };

  const renderChart = () => {
    if (!chartData || !chartData.data) return null;
    
    const data = chartData.data;
    const width = 800;
    const height = 400;
    const padding = { top: 20, right: 40, bottom: 40, left: 80 };
    
    const maxPrice = Math.max(...data.map(d => chartType === 'candlestick' ? d.high : d.price));
    const minPrice = Math.min(...data.map(d => chartType === 'candlestick' ? d.low : d.price));
    const priceRange = maxPrice - minPrice;
    
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;
    
    const getX = (index) => padding.left + (index / (data.length - 1)) * chartWidth;
    const getY = (price) => padding.top + ((maxPrice - price) / priceRange) * chartHeight;
    
    const selectedCryptoData = cryptoOptions.find(c => c.symbol === selectedCrypto);
    const strokeColor = selectedCryptoData?.color || '#3B82F6';
    
    if (chartType === 'line') {
      const points = data.map((point, index) => `${getX(index)},${getY(point.price)}`).join(' ');
      
      return (
        <svg width={width} height={height} className="overflow-visible">
          {/* Grid lines */}
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#f3f4f6" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width={width} height={height} fill="url(#grid)" />
          
          {/* Price line */}
          <polyline
            points={points}
            fill="none"
            stroke={strokeColor}
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
          
          {/* Data points */}
          {data.map((point, index) => (
            <circle
              key={index}
              cx={getX(index)}
              cy={getY(point.price)}
              r="3"
              fill={strokeColor}
              className="cursor-pointer hover:r-5 transition-all"
              onClick={() => setSelectedPoint({ ...point, index })}
            />
          ))}
          
          {/* Selected point highlight */}
          {selectedPoint && (
            <>
              <circle
                cx={getX(selectedPoint.index)}
                cy={getY(selectedPoint.price)}
                r="6"
                fill="white"
                stroke={strokeColor}
                strokeWidth="3"
              />
              <line
                x1={getX(selectedPoint.index)}
                y1={padding.top}
                x2={getX(selectedPoint.index)}
                y2={height - padding.bottom}
                stroke="#6b7280"
                strokeWidth="1"
                strokeDasharray="4,4"
              />
            </>
          )}
          
          {/* Y-axis labels */}
          {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
            const price = minPrice + ratio * priceRange;
            const y = getY(price);
            return (
              <g key={ratio}>
                <line x1={padding.left - 5} y1={y} x2={padding.left} y2={y} stroke="#6b7280" />
                <text x={padding.left - 10} y={y + 4} textAnchor="end" className="text-xs fill-gray-600">
                  {formatPrice(price)}
                </text>
              </g>
            );
          })}
          
          {/* X-axis labels */}
          {data.filter((_, index) => index % Math.ceil(data.length / 6) === 0).map((point, index, filtered) => {
            const originalIndex = data.indexOf(point);
            const x = getX(originalIndex);
            return (
              <g key={originalIndex}>
                <line x1={x} y1={height - padding.bottom} x2={x} y2={height - padding.bottom + 5} stroke="#6b7280" />
                <text x={x} y={height - padding.bottom + 20} textAnchor="middle" className="text-xs fill-gray-600">
                  {point.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </text>
              </g>
            );
          })}
        </svg>
      );
    } else if (chartType === 'area') {
      const points = data.map((point, index) => `${getX(index)},${getY(point.price)}`).join(' ');
      const areaPoints = `${padding.left},${height - padding.bottom} ${points} ${getX(data.length - 1)},${height - padding.bottom}`;
      
      return (
        <svg width={width} height={height} className="overflow-visible">
          <defs>
            <linearGradient id={`areaGradient-${selectedCrypto}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={strokeColor} stopOpacity="0.3" />
              <stop offset="100%" stopColor={strokeColor} stopOpacity="0.05" />
            </linearGradient>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#f3f4f6" strokeWidth="1"/>
            </pattern>
          </defs>
          
          <rect width={width} height={height} fill="url(#grid)" />
          
          <polygon
            points={areaPoints}
            fill={`url(#areaGradient-${selectedCrypto})`}
          />
          
          <polyline
            points={points}
            fill="none"
            stroke={strokeColor}
            strokeWidth="2"
          />
          
          {/* Y-axis and X-axis labels same as line chart */}
          {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
            const price = minPrice + ratio * priceRange;
            const y = getY(price);
            return (
              <g key={ratio}>
                <line x1={padding.left - 5} y1={y} x2={padding.left} y2={y} stroke="#6b7280" />
                <text x={padding.left - 10} y={y + 4} textAnchor="end" className="text-xs fill-gray-600">
                  {formatPrice(price)}
                </text>
              </g>
            );
          })}
          
          {data.filter((_, index) => index % Math.ceil(data.length / 6) === 0).map((point) => {
            const originalIndex = data.indexOf(point);
            const x = getX(originalIndex);
            return (
              <g key={originalIndex}>
                <line x1={x} y1={height - padding.bottom} x2={x} y2={height - padding.bottom + 5} stroke="#6b7280" />
                <text x={x} y={height - padding.bottom + 20} textAnchor="middle" className="text-xs fill-gray-600">
                  {point.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </text>
              </g>
            );
          })}
        </svg>
      );
    } else if (chartType === 'candlestick') {
      const candleWidth = Math.max(2, chartWidth / data.length - 2);
      
      return (
        <svg width={width} height={height} className="overflow-visible">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#f3f4f6" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width={width} height={height} fill="url(#grid)" />
          
          {data.map((candle, index) => {
            const x = getX(index);
            const isGreen = candle.close > candle.open;
            const color = isGreen ? '#10B981' : '#EF4444';
            
            return (
              <g key={index}>
                {/* High-Low line */}
                <line
                  x1={x}
                  y1={getY(candle.high)}
                  x2={x}
                  y2={getY(candle.low)}
                  stroke={color}
                  strokeWidth="1"
                />
                
                {/* Open-Close rectangle */}
                <rect
                  x={x - candleWidth / 2}
                  y={getY(Math.max(candle.open, candle.close))}
                  width={candleWidth}
                  height={Math.abs(getY(candle.open) - getY(candle.close))}
                  fill={isGreen ? color : 'white'}
                  stroke={color}
                  strokeWidth="1"
                  className="cursor-pointer"
                  onClick={() => setSelectedPoint({ ...candle, index })}
                />
              </g>
            );
          })}
          
          {/* Y-axis and X-axis labels */}
          {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
            const price = minPrice + ratio * priceRange;
            const y = getY(price);
            return (
              <g key={ratio}>
                <line x1={padding.left - 5} y1={y} x2={padding.left} y2={y} stroke="#6b7280" />
                <text x={padding.left - 10} y={y + 4} textAnchor="end" className="text-xs fill-gray-600">
                  {formatPrice(price)}
                </text>
              </g>
            );
          })}
          
          {data.filter((_, index) => index % Math.ceil(data.length / 6) === 0).map((point) => {
            const originalIndex = data.indexOf(point);
            const x = getX(originalIndex);
            return (
              <g key={originalIndex}>
                <line x1={x} y1={height - padding.bottom} x2={x} y2={height - padding.bottom + 5} stroke="#6b7280" />
                <text x={x} y={height - padding.bottom + 20} textAnchor="middle" className="text-xs fill-gray-600">
                  {point.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="animate-pulse">
          <div className="flex justify-between items-center mb-6">
            <div className="h-8 bg-gray-200 rounded w-64"></div>
            <div className="flex space-x-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-8 bg-gray-200 rounded w-16"></div>
              ))}
            </div>
          </div>
          <div className="h-96 bg-gray-200 rounded mb-6"></div>
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="p-4 bg-gray-50 rounded-lg">
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-6 bg-gray-200 rounded"></div>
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
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 space-y-4 lg:space-y-0">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Historical Price Chart</h2>
          <div className="flex items-center space-x-4">
            <select
              value={selectedCrypto}
              onChange={(e) => setSelectedCrypto(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {cryptoOptions.map((crypto) => (
                <option key={crypto.symbol} value={crypto.symbol}>
                  {crypto.name} ({crypto.symbol})
                </option>
              ))}
            </select>
            <div className="text-sm text-gray-500">
              {dateRange.start.toLocaleDateString()} - {dateRange.end.toLocaleDateString()}
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          {chartTypes.map((type) => {
            const IconComponent = type.icon;
            return (
              <button
                key={type.value}
                onClick={() => setChartType(type.value)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                  chartType === type.value
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <IconComponent className="h-4 w-4" />
                <span className="text-sm">{type.label}</span>
              </button>
            );
          })}
          <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
            <Download className="h-4 w-4" />
          </button>
          <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
            <Maximize2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Selected Point Info */}
      {selectedPoint && (
        <div className="mb-6 p-4 bg-blue-50 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-semibold text-gray-900">{selectedPoint.date.toLocaleDateString()}</h4>
              <div className="flex items-center space-x-4 mt-1">
                {chartType === 'candlestick' ? (
                  <>
                    <span className="text-sm text-gray-600">O: {formatPrice(selectedPoint.open)}</span>
                    <span className="text-sm text-gray-600">H: {formatPrice(selectedPoint.high)}</span>
                    <span className="text-sm text-gray-600">L: {formatPrice(selectedPoint.low)}</span>
                    <span className="text-sm text-gray-600">C: {formatPrice(selectedPoint.close)}</span>
                  </>
                ) : (
                  <span className="text-lg font-bold text-gray-900">{formatPrice(selectedPoint.price)}</span>
                )}
              </div>
            </div>
            <button
              onClick={() => setSelectedPoint(null)}
              className="text-gray-400 hover:text-gray-600"
            >
              ×
            </button>
          </div>
        </div>
      )}

      {/* Chart */}
      <div className="mb-6 overflow-x-auto">
        <div className="min-w-[800px]">
          {renderChart()}
        </div>
      </div>

      {/* Summary Statistics */}
      {chartData && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="text-sm text-gray-500 mb-1">Current Price</div>
            <div className="text-lg font-bold text-gray-900">{formatPrice(chartData.summary.currentPrice)}</div>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="text-sm text-gray-500 mb-1">Price Change</div>
            <div className={`text-lg font-bold flex items-center space-x-1 ${
              chartData.summary.priceChange >= 0 ? 'text-green-600' : 'text-red-600'
            }`}>
              {chartData.summary.priceChange >= 0 ? (
                <TrendingUp className="h-4 w-4" />
              ) : (
                <TrendingDown className="h-4 w-4" />
              )}
              <span>{Math.abs(chartData.summary.percentageChange).toFixed(2)}%</span>
            </div>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="text-sm text-gray-500 mb-1">Highest Price</div>
            <div className="text-lg font-bold text-gray-900">{formatPrice(chartData.summary.highestPrice)}</div>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="text-sm text-gray-500 mb-1">Lowest Price</div>
            <div className="text-lg font-bold text-gray-900">{formatPrice(chartData.summary.lowestPrice)}</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HistoricalChart;
import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Search, Star, RefreshCw } from 'lucide-react';

const LivePriceTable = () => {
  const [priceData, setPriceData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('marketCap');
  const [sortOrder, setSortOrder] = useState('desc');
  const [watchlist, setWatchlist] = useState(['BTC', 'ETH']);

  useEffect(() => {
    const fetchLivePrices = async () => {
      try {
        // TODO: Connect to the backend API when ready.
        // const response = await fetch('http://localhost:8000/api/prices/live');
        // const data = await response.json();
        // setPriceData(data.prices);
        
        // Using mock data for now
        const mockPriceData = [
          {
            id: 1,
            name: 'Bitcoin',
            symbol: 'BTC',
            price: 43250.67,
            change24h: 1247.85,
            changePercent24h: 2.98,
            marketCap: 847250000000,
            volume24h: 28750000000,
            circulatingSupply: 19600000,
            lastUpdated: new Date()
          },
          {
            id: 2,
            name: 'Ethereum',
            symbol: 'ETH',
            price: 2654.23,
            change24h: -87.45,
            changePercent24h: -3.19,
            marketCap: 319250000000,
            volume24h: 15420000000,
            circulatingSupply: 120280000,
            lastUpdated: new Date()
          },
          {
            id: 3,
            name: 'Cardano',
            symbol: 'ADA',
            price: 0.4789,
            change24h: 0.0234,
            changePercent24h: 5.14,
            marketCap: 16890000000,
            volume24h: 847000000,
            circulatingSupply: 35280000000,
            lastUpdated: new Date()
          },
          {
            id: 4,
            name: 'Solana',
            symbol: 'SOL',
            price: 98.76,
            change24h: 4.32,
            changePercent24h: 4.58,
            marketCap: 42150000000,
            volume24h: 2340000000,
            circulatingSupply: 426800000,
            lastUpdated: new Date()
          },
          {
            id: 5,
            name: 'Polkadot',
            symbol: 'DOT',
            price: 7.23,
            change24h: -0.45,
            changePercent24h: -5.87,
            marketCap: 8950000000,
            volume24h: 325000000,
            circulatingSupply: 1238000000,
            lastUpdated: new Date()
          },
          {
            id: 6,
            name: 'Chainlink',
            symbol: 'LINK',
            price: 14.87,
            change24h: 0.78,
            changePercent24h: 5.54,
            marketCap: 8230000000,
            volume24h: 456000000,
            circulatingSupply: 553000000,
            lastUpdated: new Date()
          },
          {
            id: 7,
            name: 'Polygon',
            symbol: 'MATIC',
            price: 0.8456,
            change24h: 0.0567,
            changePercent24h: 7.19,
            marketCap: 7850000000,
            volume24h: 623000000,
            circulatingSupply: 9280000000,
            lastUpdated: new Date()
          },
          {
            id: 8,
            name: 'Avalanche',
            symbol: 'AVAX',
            price: 36.78,
            change24h: -2.34,
            changePercent24h: -5.99,
            marketCap: 13450000000,
            volume24h: 567000000,
            circulatingSupply: 365800000,
            lastUpdated: new Date()
          }
        ];
        
        setTimeout(() => {
          setPriceData(mockPriceData);
          setLoading(false);
        }, 1200);
      } catch (error) {
        console.error('Error fetching live prices:', error);
        setLoading(false);
      }
    };

    fetchLivePrices();
    
    // Set up real-time updates
    const interval = setInterval(fetchLivePrices, 30000); // Update every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const formatPrice = (price) => {
    if (price < 1) {
      return `$${price.toFixed(4)}`;
    }
    return `$${price.toLocaleString()}`;
  };

  const formatMarketCap = (marketCap) => {
    if (marketCap >= 1e12) {
      return `$${(marketCap / 1e12).toFixed(2)}T`;
    } else if (marketCap >= 1e9) {
      return `$${(marketCap / 1e9).toFixed(2)}B`;
    } else if (marketCap >= 1e6) {
      return `$${(marketCap / 1e6).toFixed(2)}M`;
    }
    return `$${marketCap.toLocaleString()}`;
  };

  const toggleWatchlist = (symbol) => {
    setWatchlist(prev => 
      prev.includes(symbol) 
        ? prev.filter(s => s !== symbol)
        : [...prev, symbol]
    );
  };

  const handleSort = (column) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('desc');
    }
  };

  const filteredAndSortedData = priceData
    .filter(crypto => 
      crypto.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      crypto.symbol.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      let aVal, bVal;
      switch (sortBy) {
        case 'price':
          aVal = a.price;
          bVal = b.price;
          break;
        case 'change':
          aVal = a.changePercent24h;
          bVal = b.changePercent24h;
          break;
        case 'volume':
          aVal = a.volume24h;
          bVal = b.volume24h;
          break;
        case 'marketCap':
        default:
          aVal = a.marketCap;
          bVal = b.marketCap;
      }
      return sortOrder === 'asc' ? aVal - bVal : bVal - aVal;
    });

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="animate-pulse">
          <div className="flex justify-between items-center mb-6">
            <div className="h-8 bg-gray-200 rounded w-48"></div>
            <div className="h-10 bg-gray-200 rounded w-64"></div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <th key={i} className="text-left py-3 px-4">
                      <div className="h-4 bg-gray-200 rounded"></div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                  <tr key={i} className="border-b border-gray-50">
                    {[1, 2, 3, 4, 5, 6].map((j) => (
                      <td key={j} className="py-4 px-4">
                        <div className="h-4 bg-gray-200 rounded"></div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 space-y-4 lg:space-y-0">
        <div className="flex items-center space-x-3">
          <h2 className="text-2xl font-bold text-gray-900">Live Prices</h2>
          <div className="flex items-center space-x-1 text-green-500">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">Live</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search cryptocurrencies..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
            />
          </div>
          <button
            onClick={() => window.location.reload()}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Asset</th>
              <th 
                className="text-right py-3 px-4 font-semibold text-gray-700 cursor-pointer hover:text-blue-600 transition-colors"
                onClick={() => handleSort('price')}
              >
                Price
              </th>
              <th 
                className="text-right py-3 px-4 font-semibold text-gray-700 cursor-pointer hover:text-blue-600 transition-colors"
                onClick={() => handleSort('change')}
              >
                24h Change
              </th>
              <th 
                className="text-right py-3 px-4 font-semibold text-gray-700 cursor-pointer hover:text-blue-600 transition-colors"
                onClick={() => handleSort('marketCap')}
              >
                Market Cap
              </th>
              <th 
                className="text-right py-3 px-4 font-semibold text-gray-700 cursor-pointer hover:text-blue-600 transition-colors"
                onClick={() => handleSort('volume')}
              >
                Volume (24h)
              </th>
              <th className="text-center py-3 px-4 font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredAndSortedData.map((crypto, index) => (
              <tr key={crypto.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="py-4 px-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-xs">{crypto.symbol[0]}</span>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{crypto.name}</div>
                      <div className="text-sm text-gray-500">{crypto.symbol}</div>
                    </div>
                    <div className="text-sm text-gray-400">#{index + 1}</div>
                  </div>
                </td>
                <td className="py-4 px-4 text-right">
                  <div className="font-semibold text-gray-900">{formatPrice(crypto.price)}</div>
                </td>
                <td className="py-4 px-4 text-right">
                  <div className={`flex items-center justify-end space-x-1 ${
                    crypto.changePercent24h >= 0 ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {crypto.changePercent24h >= 0 ? (
                      <TrendingUp className="h-4 w-4" />
                    ) : (
                      <TrendingDown className="h-4 w-4" />
                    )}
                    <span className="font-medium">{Math.abs(crypto.changePercent24h).toFixed(2)}%</span>
                  </div>
                  <div className={`text-sm ${
                    crypto.change24h >= 0 ? 'text-green-500' : 'text-red-500'
                  }`}>
                    ${Math.abs(crypto.change24h).toLocaleString()}
                  </div>
                </td>
                <td className="py-4 px-4 text-right">
                  <div className="font-semibold text-gray-900">{formatMarketCap(crypto.marketCap)}</div>
                </td>
                <td className="py-4 px-4 text-right">
                  <div className="font-semibold text-gray-900">{formatMarketCap(crypto.volume24h)}</div>
                </td>
                <td className="py-4 px-4 text-center">
                  <button
                    onClick={() => toggleWatchlist(crypto.symbol)}
                    className={`p-2 rounded-lg transition-colors ${
                      watchlist.includes(crypto.symbol)
                        ? 'bg-yellow-100 text-yellow-600 hover:bg-yellow-200'
                        : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
                    }`}
                  >
                    <Star className={`h-4 w-4 ${
                      watchlist.includes(crypto.symbol) ? 'fill-current' : ''
                    }`} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 flex items-center justify-between text-sm text-gray-500">
        <div>
          Showing {filteredAndSortedData.length} of {priceData.length} cryptocurrencies
        </div>
        <div>
          Last updated: {priceData[0]?.lastUpdated.toLocaleTimeString() || 'Never'}
        </div>
      </div>
    </div>
  );
};

export default LivePriceTable;
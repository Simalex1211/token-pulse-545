import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

const WalletSummary = () => {
  const [walletData, setWalletData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWalletData = async () => {
      try {
        // TODO: Connect to the backend API when ready.
        // const response = await fetch('http://localhost:8000/api/dashboard');
        // const data = await response.json();
        // setWalletData(data.wallet);
        
        // Using mock data for now
        const mockWalletData = {
          totalBalance: 25847.32,
          totalChange: 1247.85,
          changePercent: 5.08,
          assets: [
            {
              id: 1,
              name: 'Bitcoin',
              symbol: 'BTC',
              balance: 0.5432,
              value: 18540.23,
              change: 845.12,
              changePercent: 4.78
            },
            {
              id: 2,
              name: 'Ethereum',
              symbol: 'ETH',
              balance: 3.2841,
              value: 6247.89,
              change: 321.45,
              changePercent: 5.42
            },
            {
              id: 3,
              name: 'Cardano',
              symbol: 'ADA',
              balance: 2847.32,
              value: 1059.20,
              change: 81.28,
              changePercent: 8.31
            }
          ]
        };
        
        setTimeout(() => {
          setWalletData(mockWalletData);
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Error fetching wallet data:', error);
        setLoading(false);
      }
    };

    fetchWalletData();
  }, []);

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded mb-4"></div>
          <div className="h-16 bg-gray-200 rounded mb-6"></div>
          <div className="space-y-4">
            {[1, 2, 3].map((item) => (
              <div key={item} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                  <div>
                    <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-16"></div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="h-4 bg-gray-200 rounded w-20 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-16"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!walletData) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6">
        <p className="text-center text-gray-500">Unable to load wallet data</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Wallet Summary</h2>
      
      {/* Total Balance Card */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white mb-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-blue-100 text-sm font-medium mb-1">Total Portfolio Value</p>
            <h3 className="text-3xl font-bold">${walletData.totalBalance.toLocaleString()}</h3>
          </div>
          <DollarSign className="h-12 w-12 text-blue-100" />
        </div>
        <div className="flex items-center mt-4">
          {walletData.totalChange >= 0 ? (
            <TrendingUp className="h-5 w-5 text-green-300 mr-2" />
          ) : (
            <TrendingDown className="h-5 w-5 text-red-300 mr-2" />
          )}
          <span className={`text-sm font-medium ${
            walletData.totalChange >= 0 ? 'text-green-300' : 'text-red-300'
          }`}>
            ${Math.abs(walletData.totalChange).toLocaleString()} ({walletData.changePercent}%)
          </span>
          <span className="text-blue-100 text-sm ml-2">24h</span>
        </div>
      </div>

      {/* Assets List */}
      <div>
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Your Assets</h4>
        <div className="space-y-4">
          {walletData.assets.map((asset) => (
            <div key={asset.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">{asset.symbol[0]}</span>
                </div>
                <div>
                  <h5 className="font-semibold text-gray-900">{asset.name}</h5>
                  <p className="text-sm text-gray-500">{asset.balance.toLocaleString()} {asset.symbol}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-gray-900">${asset.value.toLocaleString()}</p>
                <div className="flex items-center justify-end">
                  {asset.change >= 0 ? (
                    <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                  )}
                  <span className={`text-sm ${
                    asset.change >= 0 ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {asset.changePercent}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WalletSummary;
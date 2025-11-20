import React, { useState, useEffect } from 'react';
import { ArrowUpRight, ArrowDownLeft, RefreshCw, Download, ExternalLink, Search, Eye, EyeOff } from 'lucide-react';

const TransactionList = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('timestamp');
  const [sortOrder, setSortOrder] = useState('desc');
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [showDetails, setShowDetails] = useState({});
  const itemsPerPage = 10;

  useEffect(() => {
    const fetchTransactions = async () => {
      setLoading(true);
      try {
        // TODO: Connect to the backend API when ready.
        // const response = await fetch('http://localhost:8000/api/transactions');
        // const data = await response.json();
        // setTransactions(data.transactions);
        
        // Using mock data for now
        const mockTransactions = [
          {
            id: 'tx_1',
            hash: '0x1234567890abcdef1234567890abcdef12345678',
            type: 'send',
            status: 'confirmed',
            timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
            from: '0xYourWallet123456789',
            to: '0xRecipient987654321',
            amount: 0.5,
            currency: 'ETH',
            usdValue: 1327.50,
            gasUsed: 21000,
            gasPrice: 25,
            gasFee: 0.000525,
            gasFeeUsd: 1.39,
            blockNumber: 18756432,
            confirmations: 145,
            network: 'Ethereum'
          },
          {
            id: 'tx_2',
            hash: '0xabcdef1234567890abcdef1234567890abcdef12',
            type: 'receive',
            status: 'confirmed',
            timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
            from: '0xSender456789123',
            to: '0xYourWallet123456789',
            amount: 2.0,
            currency: 'ETH',
            usdValue: 5310.00,
            gasUsed: 21000,
            gasPrice: 22,
            gasFee: 0.000462,
            gasFeeUsd: 1.23,
            blockNumber: 18756201,
            confirmations: 376,
            network: 'Ethereum'
          },
          {
            id: 'tx_3',
            hash: '0xfedcba0987654321fedcba0987654321fedcba09',
            type: 'swap',
            status: 'confirmed',
            timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
            from: '0xYourWallet123456789',
            to: '0xUniswapRouter',
            amount: 1000,
            currency: 'USDC',
            toAmount: 0.377,
            toCurrency: 'ETH',
            usdValue: 1000.00,
            gasUsed: 135000,
            gasPrice: 28,
            gasFee: 0.00378,
            gasFeeUsd: 10.05,
            blockNumber: 18755987,
            confirmations: 590,
            network: 'Ethereum'
          },
          {
            id: 'tx_4',
            hash: '0x567890abcdef1234567890abcdef1234567890ab',
            type: 'send',
            status: 'confirmed',
            timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
            from: '0xYourWallet123456789',
            to: '0xAnotherWallet789',
            amount: 50,
            currency: 'ADA',
            usdValue: 23.95,
            gasUsed: 0,
            gasPrice: 0,
            gasFee: 0.17,
            gasFeeUsd: 0.08,
            blockNumber: 10234567,
            confirmations: 2156,
            network: 'Cardano'
          },
          {
            id: 'tx_5',
            hash: '0x890abcdef1234567890abcdef1234567890abcdef',
            type: 'contract',
            status: 'confirmed',
            timestamp: new Date(Date.now() - 48 * 60 * 60 * 1000),
            from: '0xYourWallet123456789',
            to: '0xNFTContract123',
            amount: 0.08,
            currency: 'ETH',
            usdValue: 212.40,
            gasUsed: 89000,
            gasPrice: 31,
            gasFee: 0.002759,
            gasFeeUsd: 7.33,
            blockNumber: 18754321,
            confirmations: 3421,
            network: 'Ethereum',
            contractMethod: 'mint'
          },
          {
            id: 'tx_6',
            hash: '0xdef1234567890abcdef1234567890abcdef123456',
            type: 'receive',
            status: 'pending',
            timestamp: new Date(Date.now() - 10 * 60 * 1000),
            from: '0xSender789123456',
            to: '0xYourWallet123456789',
            amount: 0.1,
            currency: 'ETH',
            usdValue: 265.50,
            gasUsed: 21000,
            gasPrice: 26,
            gasFee: 0.000546,
            gasFeeUsd: 1.45,
            blockNumber: null,
            confirmations: 0,
            network: 'Ethereum'
          },
          {
            id: 'tx_7',
            hash: '0x234567890abcdef1234567890abcdef1234567890',
            type: 'send',
            status: 'failed',
            timestamp: new Date(Date.now() - 72 * 60 * 60 * 1000),
            from: '0xYourWallet123456789',
            to: '0xFailedRecipient456',
            amount: 1.5,
            currency: 'ETH',
            usdValue: 3982.50,
            gasUsed: 21000,
            gasPrice: 35,
            gasFee: 0.000735,
            gasFeeUsd: 1.95,
            blockNumber: 18753100,
            confirmations: 0,
            network: 'Ethereum',
            failureReason: 'Insufficient gas limit'
          },
          {
            id: 'tx_8',
            hash: '0x78901234abcdef5678901234abcdef5678901234ab',
            type: 'swap',
            status: 'confirmed',
            timestamp: new Date(Date.now() - 96 * 60 * 60 * 1000),
            from: '0xYourWallet123456789',
            to: '0xPancakeSwapRouter',
            amount: 10,
            currency: 'BNB',
            toAmount: 2500,
            toCurrency: 'BUSD',
            usdValue: 2500.00,
            gasUsed: 95000,
            gasPrice: 5,
            gasFee: 0.000475,
            gasFeeUsd: 0.12,
            blockNumber: 32456789,
            confirmations: 8942,
            network: 'BSC'
          }
        ];
        
        setTimeout(() => {
          setTransactions(mockTransactions);
          setLoading(false);
        }, 1200);
      } catch (error) {
        console.error('Error fetching transactions:', error);
        setLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  const getTransactionIcon = (type, status) => {
    if (status === 'pending') {
      return <RefreshCw className="h-4 w-4 text-yellow-500 animate-spin" />;
    }
    
    switch (type) {
      case 'send':
        return <ArrowUpRight className={`h-4 w-4 ${status === 'failed' ? 'text-red-500' : 'text-red-500'}`} />;
      case 'receive':
        return <ArrowDownLeft className="h-4 w-4 text-green-500" />;
      case 'swap':
        return <RefreshCw className="h-4 w-4 text-blue-500" />;
      case 'contract':
        return <ExternalLink className="h-4 w-4 text-purple-500" />;
      default:
        return <ExternalLink className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatAmount = (amount, currency) => {
    if (amount < 0.01 && amount > 0) {
      return `${amount.toFixed(6)} ${currency}`;
    }
    return `${amount.toLocaleString()} ${currency}`;
  };

  const formatAddress = (address) => {
    return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
  };

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 60) {
      return `${minutes}m ago`;
    } else if (hours < 24) {
      return `${hours}h ago`;
    } else if (days < 7) {
      return `${days}d ago`;
    } else {
      return timestamp.toLocaleDateString();
    }
  };

  const toggleTransactionDetails = (transactionId) => {
    setShowDetails(prev => ({
      ...prev,
      [transactionId]: !prev[transactionId]
    }));
  };

  const handleSort = (column) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('desc');
    }
  };

  const exportTransactions = () => {
    const csvContent = [
      ['Hash', 'Type', 'Status', 'Date', 'Amount', 'Currency', 'USD Value', 'Gas Fee', 'Network'].join(','),
      ...filteredTransactions.map(tx => [
        tx.hash,
        tx.type,
        tx.status,
        tx.timestamp.toISOString(),
        tx.amount,
        tx.currency,
        tx.usdValue,
        tx.gasFee,
        tx.network
      ].join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'transactions.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const filteredTransactions = transactions
    .filter(tx => {
      const searchLower = searchTerm.toLowerCase();
      return (
        tx.hash.toLowerCase().includes(searchLower) ||
        tx.currency.toLowerCase().includes(searchLower) ||
        tx.type.toLowerCase().includes(searchLower) ||
        tx.status.toLowerCase().includes(searchLower) ||
        tx.network.toLowerCase().includes(searchLower)
      );
    })
    .sort((a, b) => {
      let aVal, bVal;
      switch (sortBy) {
        case 'amount':
          aVal = a.amount;
          bVal = b.amount;
          break;
        case 'usdValue':
          aVal = a.usdValue;
          bVal = b.usdValue;
          break;
        case 'gasFee':
          aVal = a.gasFee;
          bVal = b.gasFee;
          break;
        case 'timestamp':
        default:
          aVal = a.timestamp.getTime();
          bVal = b.timestamp.getTime();
      }
      return sortOrder === 'asc' ? aVal - bVal : bVal - aVal;
    });

  const paginatedTransactions = filteredTransactions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="animate-pulse">
          <div className="flex justify-between items-center mb-6">
            <div className="h-8 bg-gray-200 rounded w-48"></div>
            <div className="h-10 bg-gray-200 rounded w-32"></div>
          </div>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="flex items-center space-x-4 p-4 border border-gray-100 rounded-lg">
                <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </div>
                <div className="w-24 h-4 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 space-y-4 lg:space-y-0">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Transaction History</h2>
          <div className="text-sm text-gray-500">
            {filteredTransactions.length} transactions found
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
            />
          </div>
          <button
            onClick={exportTransactions}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Download className="h-4 w-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Transaction List */}
      <div className="space-y-3">
        {paginatedTransactions.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-2">
              <ExternalLink className="h-12 w-12 mx-auto" />
            </div>
            <p className="text-gray-500">No transactions found</p>
          </div>
        ) : (
          paginatedTransactions.map((transaction) => (
            <div key={transaction.id} className="border border-gray-100 rounded-lg overflow-hidden">
              <div className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    {getTransactionIcon(transaction.type, transaction.status)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <h3 className="text-sm font-semibold text-gray-900 capitalize">
                        {transaction.type === 'swap' && transaction.toCurrency
                          ? `${transaction.type}: ${transaction.currency} → ${transaction.toCurrency}`
                          : transaction.type
                        }
                      </h3>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(transaction.status)}`}>
                        {transaction.status}
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 mt-1">
                      <p className="text-sm text-gray-500">
                        {formatAddress(transaction.hash)}
                      </p>
                      <p className="text-xs text-gray-400">
                        {formatTimestamp(transaction.timestamp)}
                      </p>
                      <span className="text-xs text-gray-400">{transaction.network}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <div className={`text-sm font-semibold ${
                      transaction.type === 'receive' ? 'text-green-600' : 'text-gray-900'
                    }`}>
                      {transaction.type === 'receive' ? '+' : transaction.type === 'send' ? '-' : ''}
                      {formatAmount(transaction.amount, transaction.currency)}
                    </div>
                    <div className="text-xs text-gray-500">
                      ${transaction.usdValue.toLocaleString()}
                    </div>
                  </div>
                  <button
                    onClick={() => toggleTransactionDetails(transaction.id)}
                    className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showDetails[transaction.id] ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              
              {/* Transaction Details */}
              {showDetails[transaction.id] && (
                <div className="px-4 pb-4 bg-gray-50 border-t border-gray-100">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
                    <div>
                      <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Transaction Hash</h4>
                      <div className="flex items-center space-x-2">
                        <p className="text-sm text-gray-900 font-mono">{formatAddress(transaction.hash)}</p>
                        <button className="text-blue-600 hover:text-blue-700">
                          <ExternalLink className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">From/To</h4>
                      <div className="space-y-1">
                        <p className="text-sm text-gray-600">From: {formatAddress(transaction.from)}</p>
                        <p className="text-sm text-gray-600">To: {formatAddress(transaction.to)}</p>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Gas Information</h4>
                      <div className="space-y-1">
                        <p className="text-sm text-gray-600">Gas Used: {transaction.gasUsed.toLocaleString()}</p>
                        <p className="text-sm text-gray-600">Gas Fee: {transaction.gasFee} ({transaction.currency}) - ${transaction.gasFeeUsd}</p>
                      </div>
                    </div>
                    
                    {transaction.blockNumber && (
                      <div>
                        <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Block Info</h4>
                        <div className="space-y-1">
                          <p className="text-sm text-gray-600">Block: #{transaction.blockNumber.toLocaleString()}</p>
                          <p className="text-sm text-gray-600">Confirmations: {transaction.confirmations.toLocaleString()}</p>
                        </div>
                      </div>
                    )}
                    
                    <div>
                      <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Timestamp</h4>
                      <p className="text-sm text-gray-600">{transaction.timestamp.toLocaleString()}</p>
                    </div>
                    
                    {transaction.contractMethod && (
                      <div>
                        <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Contract Method</h4>
                        <p className="text-sm text-gray-600">{transaction.contractMethod}</p>
                      </div>
                    )}
                    
                    {transaction.failureReason && (
                      <div className="md:col-span-2 lg:col-span-3">
                        <h4 className="text-xs font-medium text-red-500 uppercase tracking-wider mb-1">Failure Reason</h4>
                        <p className="text-sm text-red-600">{transaction.failureReason}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-6">
          <div className="text-sm text-gray-500">
            Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filteredTransactions.length)} of {filteredTransactions.length} transactions
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 text-sm border border-gray-300 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              Previous
            </button>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const pageNum = Math.max(1, Math.min(currentPage - 2, totalPages - 4)) + i;
              return (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`px-3 py-1 text-sm border rounded ${
                    currentPage === pageNum
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 text-sm border border-gray-300 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TransactionList;
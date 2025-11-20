import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, ArrowRightLeft, TrendingUp, Settings, CreditCard, BarChart3 } from 'lucide-react';

const QuickAccess = () => {
  const quickActions = [
    {
      id: 1,
      title: 'Buy Crypto',
      description: 'Purchase cryptocurrency',
      icon: Plus,
      path: '/buy',
      bgColor: 'bg-green-500',
      hoverColor: 'hover:bg-green-600'
    },
    {
      id: 2,
      title: 'Trade',
      description: 'Exchange cryptocurrencies',
      icon: ArrowRightLeft,
      path: '/trade',
      bgColor: 'bg-blue-500',
      hoverColor: 'hover:bg-blue-600'
    },
    {
      id: 3,
      title: 'Portfolio',
      description: 'View detailed portfolio',
      icon: TrendingUp,
      path: '/portfolio',
      bgColor: 'bg-purple-500',
      hoverColor: 'hover:bg-purple-600'
    },
    {
      id: 4,
      title: 'Analytics',
      description: 'Market insights & trends',
      icon: BarChart3,
      path: '/analytics',
      bgColor: 'bg-orange-500',
      hoverColor: 'hover:bg-orange-600'
    },
    {
      id: 5,
      title: 'Payment Methods',
      description: 'Manage payment options',
      icon: CreditCard,
      path: '/payment-methods',
      bgColor: 'bg-indigo-500',
      hoverColor: 'hover:bg-indigo-600'
    },
    {
      id: 6,
      title: 'Settings',
      description: 'Account preferences',
      icon: Settings,
      path: '/settings',
      bgColor: 'bg-gray-500',
      hoverColor: 'hover:bg-gray-600'
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Access</h2>
      
      <div className="grid grid-cols-2 gap-4">
        {quickActions.map((action) => {
          const IconComponent = action.icon;
          
          return (
            <Link
              key={action.id}
              to={action.path}
              className="group block p-4 rounded-lg border border-gray-200 hover:border-transparent hover:shadow-md transition-all duration-200"
            >
              <div className="flex flex-col items-center text-center space-y-3">
                <div className={`w-12 h-12 rounded-full ${action.bgColor} ${action.hoverColor} flex items-center justify-center transition-colors duration-200`}>
                  <IconComponent className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm group-hover:text-gray-700 transition-colors">
                    {action.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">{action.description}</p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
      
      <div className="mt-6 pt-6 border-t border-gray-100">
        <Link
          to="/explore"
          className="block w-full text-center py-3 px-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200"
        >
          Explore All Features
        </Link>
      </div>
    </div>
  );
};

export default QuickAccess;
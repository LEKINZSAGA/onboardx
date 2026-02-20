'use client';

import DashboardLayout from '@/components/DashboardLayout';
import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, RefreshCw } from 'lucide-react';

interface Coin {
  id: string;
  name: string;
  symbol: string;
  current_price: number;
  price_change_percentage_24h: number;
  market_cap: number;
  image: string;
}

export default function MarketPage() {
  const [coins, setCoins] = useState<Coin[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchMarketData();

    const interval = setInterval(() => {
      fetchMarketData();
    }, 5 * 60 * 1000);

    return () => clearInterval(interval);
  }, []);

  const fetchMarketData = async (manual = false) => {
    if (manual) setRefreshing(true);

    try {
      const response = await fetch(
        'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false'
      );

      if (!response.ok) {
        throw new Error('Failed to fetch market data');
      }

      const data = await response.json();
      setCoins(data);
      setLastUpdate(new Date());
      setError('');
    } catch (err: any) {
      setError(err.message || 'An error occurred while fetching market data');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price);
  };

  const formatMarketCap = (marketCap: number) => {
    if (marketCap >= 1e12) {
      return `$${(marketCap / 1e12).toFixed(2)}T`;
    } else if (marketCap >= 1e9) {
      return `$${(marketCap / 1e9).toFixed(2)}B`;
    } else if (marketCap >= 1e6) {
      return `$${(marketCap / 1e6).toFixed(2)}M`;
    }
    return `$${marketCap.toFixed(2)}`;
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent"></div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">Market</h1>
            <p className="text-gray-400 text-lg">
              Real-time cryptocurrency market data
            </p>
          </div>
          <button
            onClick={() => fetchMarketData(true)}
            disabled={refreshing}
            className="flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-lg hover:bg-blue-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <RefreshCw size={18} className={refreshing ? 'animate-spin' : ''} />
            <span>Refresh</span>
          </button>
        </div>

        {error ? (
          <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-6 text-red-500">
            <p className="font-semibold mb-2">Error</p>
            <p>{error}</p>
          </div>
        ) : (
          <>
            <div className="bg-card rounded-xl p-4 border border-gray-800 mb-6">
              <p className="text-sm text-gray-400">
                Last updated: {lastUpdate.toLocaleTimeString()} • Auto-refresh every 5 minutes
              </p>
            </div>

            <div className="bg-card rounded-xl border border-gray-800 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-900/50 border-b border-gray-800">
                    <tr>
                      <th className="text-left p-4 font-semibold text-gray-300">#</th>
                      <th className="text-left p-4 font-semibold text-gray-300">Coin</th>
                      <th className="text-right p-4 font-semibold text-gray-300">Price</th>
                      <th className="text-right p-4 font-semibold text-gray-300">24h Change</th>
                      <th className="text-right p-4 font-semibold text-gray-300">Market Cap</th>
                    </tr>
                  </thead>
                  <tbody>
                    {coins.map((coin, idx) => (
                      <tr
                        key={coin.id}
                        className={`border-b border-gray-800 hover:bg-gray-900/30 transition-colors ${
                          idx === coins.length - 1 ? 'border-b-0' : ''
                        }`}
                      >
                        <td className="p-4 text-gray-400">{idx + 1}</td>
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={coin.image}
                              alt={coin.name}
                              className="w-8 h-8 rounded-full"
                            />
                            <div>
                              <p className="font-semibold">{coin.name}</p>
                              <p className="text-sm text-gray-400 uppercase">{coin.symbol}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4 text-right font-semibold">
                          {formatPrice(coin.current_price)}
                        </td>
                        <td className="p-4 text-right">
                          <div
                            className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg font-semibold ${
                              coin.price_change_percentage_24h >= 0
                                ? 'bg-green-500/20 text-green-500'
                                : 'bg-red-500/20 text-red-500'
                            }`}
                          >
                            {coin.price_change_percentage_24h >= 0 ? (
                              <TrendingUp size={16} />
                            ) : (
                              <TrendingDown size={16} />
                            )}
                            <span>
                              {Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
                            </span>
                          </div>
                        </td>
                        <td className="p-4 text-right font-semibold text-gray-300">
                          {formatMarketCap(coin.market_cap)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
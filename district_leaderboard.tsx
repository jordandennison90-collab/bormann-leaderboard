import React, { useState } from 'react';
import { Trophy, TrendingUp, TrendingDown, AlertTriangle, Calendar, Star, Award, Zap } from 'lucide-react';

export default function BormannLeaderboard() {
  const [employees] = useState([
    {
      name: 'Bambie Breedlove',
      current: { rentals: 1, cpp_pct: 100, cpp_dollar: 11, easyPay: 0, merchandise: 0 },
      last60: { rentals: 1, cpp_pct: 100, cpp_dollar: 11, easyPay: 0, merchandise: 0 },
      last90: { rentals: 1, cpp_pct: 100, cpp_dollar: 11, easyPay: 0, merchandise: 0 },
      medals: { trophy: 0, star: 0 },
      topPerformer: false
    },
    {
      name: 'Brian Schulze',
      current: { rentals: 5, cpp_pct: 80, cpp_dollar: 14.75, easyPay: 60, merchandise: 8 },
      last60: { rentals: 5, cpp_pct: 80, cpp_dollar: 14.75, easyPay: 60, merchandise: 8 },
      last90: { rentals: 5, cpp_pct: 80, cpp_dollar: 14.75, easyPay: 60, merchandise: 8 },
      medals: { trophy: 0, star: 1 },
      topPerformer: false
    },
    {
      name: 'Carole Leighton',
      current: { rentals: 2, cpp_pct: 100, cpp_dollar: 18.5, easyPay: 100, merchandise: 19.99 },
      last60: { rentals: 2, cpp_pct: 100, cpp_dollar: 18.5, easyPay: 100, merchandise: 19.99 },
      last90: { rentals: 2, cpp_pct: 100, cpp_dollar: 18.5, easyPay: 100, merchandise: 19.99 },
      medals: { trophy: 1, star: 0 },
      topPerformer: true
    },
    {
      name: 'Carolyn Worley',
      current: { rentals: 2, cpp_pct: 100, cpp_dollar: 11, easyPay: 100, merchandise: 10 },
      last60: { rentals: 2, cpp_pct: 100, cpp_dollar: 11, easyPay: 100, merchandise: 10 },
      last90: { rentals: 2, cpp_pct: 100, cpp_dollar: 11, easyPay: 100, merchandise: 10 },
      medals: { trophy: 0, star: 0 },
      topPerformer: false
    },
    {
      name: 'Ciera Yergeau',
      current: { rentals: 2, cpp_pct: 50, cpp_dollar: 11, easyPay: 50, merchandise: 0 },
      last60: { rentals: 2, cpp_pct: 50, cpp_dollar: 11, easyPay: 50, merchandise: 0 },
      last90: { rentals: 2, cpp_pct: 50, cpp_dollar: 11, easyPay: 50, merchandise: 0 },
      medals: { trophy: 0, star: 0 },
      topPerformer: false
    },
    {
      name: 'Danielle Hartshorn',
      current: { rentals: 3, cpp_pct: 0, cpp_dollar: 13.33, easyPay: 66.7, merchandise: 0 },
      last60: { rentals: 3, cpp_pct: 0, cpp_dollar: 13.33, easyPay: 66.7, merchandise: 0 },
      last90: { rentals: 3, cpp_pct: 0, cpp_dollar: 13.33, easyPay: 66.7, merchandise: 0 },
      medals: { trophy: 0, star: 0 },
      topPerformer: false,
      declining: true
    },
    {
      name: 'Jordan Dennison',
      current: { rentals: 3, cpp_pct: 100, cpp_dollar: 11, easyPay: 100, merchandise: 13.33 },
      last60: { rentals: 3, cpp_pct: 100, cpp_dollar: 11, easyPay: 100, merchandise: 13.33 },
      last90: { rentals: 3, cpp_pct: 100, cpp_dollar: 11, easyPay: 100, merchandise: 13.33 },
      medals: { trophy: 0, star: 0 },
      topPerformer: false
    },
    {
      name: 'Miranda Morris',
      current: { rentals: 1, cpp_pct: 100, cpp_dollar: 11, easyPay: 100, merchandise: 0 },
      last60: { rentals: 1, cpp_pct: 100, cpp_dollar: 11, easyPay: 100, merchandise: 0 },
      last90: { rentals: 1, cpp_pct: 100, cpp_dollar: 11, easyPay: 100, merchandise: 0 },
      medals: { trophy: 0, star: 0 },
      topPerformer: false
    },
    {
      name: 'Rachel Simmons',
      current: { rentals: 2, cpp_pct: 50, cpp_dollar: 11, easyPay: 100, merchandise: 0 },
      last60: { rentals: 2, cpp_pct: 50, cpp_dollar: 11, easyPay: 100, merchandise: 0 },
      last90: { rentals: 2, cpp_pct: 50, cpp_dollar: 11, easyPay: 100, merchandise: 0 },
      medals: { trophy: 0, star: 0 },
      topPerformer: false
    },
    {
      name: 'Sarah Stoddart',
      current: { rentals: 3, cpp_pct: 100, cpp_dollar: 11, easyPay: 100, merchandise: 13.33 },
      last60: { rentals: 3, cpp_pct: 100, cpp_dollar: 11, easyPay: 100, merchandise: 13.33 },
      last90: { rentals: 3, cpp_pct: 100, cpp_dollar: 11, easyPay: 100, merchandise: 13.33 },
      medals: { trophy: 1, star: 1 },
      topPerformer: false
    },
    {
      name: 'Steve Growe',
      current: { rentals: 7, cpp_pct: 85.7, cpp_dollar: 16.25, easyPay: 100, merchandise: 5.71 },
      last60: { rentals: 7, cpp_pct: 85.7, cpp_dollar: 16.25, easyPay: 100, merchandise: 5.71 },
      last90: { rentals: 7, cpp_pct: 85.7, cpp_dollar: 16.25, easyPay: 100, merchandise: 5.71 },
      medals: { trophy: 1, star: 2 },
      topPerformer: true
    },
    {
      name: 'Tabatha Rittenhouse',
      current: { rentals: 9, cpp_pct: 88.9, cpp_dollar: 18.5, easyPay: 100, merchandise: 6.66 },
      last60: { rentals: 9, cpp_pct: 88.9, cpp_dollar: 18.5, easyPay: 100, merchandise: 6.66 },
      last90: { rentals: 9, cpp_pct: 88.9, cpp_dollar: 18.5, easyPay: 100, merchandise: 6.66 },
      medals: { trophy: 2, star: 3 },
      topPerformer: true
    },
    {
      name: 'Timothy Bockelman',
      current: { rentals: 7, cpp_pct: 100, cpp_dollar: 19.07, easyPay: 57.1, merchandise: 8.57 },
      last60: { rentals: 7, cpp_pct: 100, cpp_dollar: 19.07, easyPay: 57.1, merchandise: 8.57 },
      last90: { rentals: 7, cpp_pct: 100, cpp_dollar: 19.07, easyPay: 57.1, merchandise: 8.57 },
      medals: { trophy: 1, star: 1 },
      topPerformer: true
    },
    {
      name: 'Zachary Byrd',
      current: { rentals: 1, cpp_pct: 0, cpp_dollar: 1, easyPay: 0, merchandise: 0 },
      last60: { rentals: 1, cpp_pct: 0, cpp_dollar: 1, easyPay: 0, merchandise: 0 },
      last90: { rentals: 1, cpp_pct: 0, cpp_dollar: 1, easyPay: 0, merchandise: 0 },
      medals: { trophy: 0, star: 0 },
      topPerformer: false,
      declining: true
    }
  ]);

  const [view, setView] = useState('leaderboard');

  const calculate60DayChange = (emp) => {
    return {
      rentals: emp.current.rentals - emp.last60.rentals,
      cpp_pct: emp.current.cpp_pct - emp.last60.cpp_pct,
      cpp_dollar: emp.current.cpp_dollar - emp.last60.cpp_dollar,
      easyPay: emp.current.easyPay - emp.last60.easyPay,
      merchandise: emp.current.merchandise - emp.last60.merchandise
    };
  };

  const calculate90DayChange = (emp) => {
    return {
      rentals: emp.current.rentals - emp.last90.rentals,
      cpp_pct: emp.current.cpp_pct - emp.last90.cpp_pct,
      cpp_dollar: emp.current.cpp_dollar - emp.last90.cpp_dollar,
      easyPay: emp.current.easyPay - emp.last90.easyPay,
      merchandise: emp.current.merchandise - emp.last90.merchandise
    };
  };

  const getScore = (data) => {
    return (
      data.rentals * 0.25 +
      data.cpp_pct * 0.2 +
      data.cpp_dollar * 0.2 +
      data.easyPay * 0.15 +
      data.merchandise * 0.2
    );
  };

  const detectDeclines = (emp) => {
    const change60 = calculate60DayChange(emp);
    const declines = [];
    
    if (change60.rentals < 0) declines.push('Rentals');
    if (change60.cpp_pct < 0) declines.push('CPP %');
    if (change60.cpp_dollar < 0) declines.push('CPP $/Policy');
    if (change60.easyPay < 0) declines.push('EasyPay %');
    if (change60.merchandise < 0) declines.push('Merchandise');
    
    return declines;
  };

  const rankedEmployees = [...employees].sort((a, b) => 
    getScore(b.current) - getScore(a.current)
  );

  const employeesWithDeclines = employees.filter(emp => detectDeclines(emp).length > 0);

  const formatCurrency = (num) => `$${num.toFixed(2)}`;
  const formatPercent = (num) => `${num.toFixed(1)}%`;
  const formatChange = (num, isCurrency = false) => {
    const formatted = isCurrency ? formatCurrency(Math.abs(num)) : Math.abs(num).toFixed(1);
    return num > 0 ? `+${formatted}` : num < 0 ? `-${formatted}` : formatted;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-600 to-green-700 p-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header with Multipliers */}
        <div className="bg-orange-400 rounded-lg shadow-lg p-4 mb-4 border-4 border-orange-500">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-3 flex items-center justify-center gap-2">
              🏆 97405 Bormann District | ⚡ EDIT MULTIPLIERS
            </h1>
            <div className="grid grid-cols-5 gap-3 text-sm">
              <div className="bg-white rounded-lg p-2 shadow">
                <div className="font-bold text-gray-800">CPP NEW</div>
                <div className="text-xl font-bold text-blue-600">1</div>
              </div>
              <div className="bg-white rounded-lg p-2 shadow">
                <div className="font-bold text-gray-800">CPP $</div>
                <div className="text-xl font-bold text-green-600">1</div>
              </div>
              <div className="bg-white rounded-lg p-2 shadow">
                <div className="font-bold text-gray-800">EASY PAY</div>
                <div className="text-xl font-bold text-purple-600">1</div>
              </div>
              <div className="bg-white rounded-lg p-2 shadow">
                <div className="font-bold text-gray-800">ST RATE</div>
                <div className="text-xl font-bold text-gray-600">0</div>
              </div>
              <div className="bg-white rounded-lg p-2 shadow">
                <div className="font-bold text-gray-800">Merch</div>
                <div className="text-xl font-bold text-orange-600">0.1</div>
              </div>
            </div>
          </div>
        </div>

        {/* Trophy/Medal Count */}
        <div className="bg-orange-400 rounded-lg shadow-lg p-4 mb-4 border-4 border-orange-500">
          <div className="text-center font-bold text-gray-900 mb-3 text-lg flex items-center justify-center gap-2">
            🏆 District Trophy/Medal Count 🎖️
          </div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
            {employees.filter(e => e.medals.trophy > 0 || e.medals.star > 0).map(emp => (
              <div key={emp.name} className="bg-white rounded-lg p-3 text-center shadow-md hover:shadow-xl transition">
                <div className="font-semibold text-sm text-gray-800">{emp.name}</div>
                <div className="flex items-center justify-center gap-2 mt-2">
                  {emp.medals.trophy > 0 && (
                    <span className="text-lg">🏆 x{emp.medals.trophy}</span>
                  )}
                  {emp.medals.star > 0 && (
                    <span className="text-lg">⭐ x{emp.medals.star}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top 10 Quick View */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-orange-400 rounded-lg shadow-lg p-4 border-4 border-orange-500">
            <div className="text-center font-bold text-gray-900 mb-3 flex items-center justify-center gap-2">
              <Star className="text-yellow-600" size={24} />
              Current Top 10
            </div>
            <div className="space-y-1">
              {rankedEmployees.slice(0, 10).map((emp, idx) => (
                <div key={emp.name} className="bg-white rounded-lg px-3 py-2 flex justify-between items-center text-sm shadow hover:shadow-md transition">
                  <div className="flex items-center gap-2">
                    {idx === 0 && <span>🥇</span>}
                    {idx === 1 && <span>🥈</span>}
                    {idx === 2 && <span>🥉</span>}
                    {idx > 2 && <span className="text-gray-400">#{idx + 1}</span>}
                    <span className="font-semibold">{emp.name}</span>
                  </div>
                  <span className="font-bold text-blue-600">{getScore(emp.current).toFixed(1)}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-orange-400 rounded-lg shadow-lg p-4 border-4 border-orange-500">
            <div className="text-center font-bold text-gray-900 mb-3 flex items-center justify-center gap-2">
              <Award className="text-purple-600" size={24} />
              Bottom Performers
            </div>
            <div className="space-y-1">
              {rankedEmployees.slice(-5).reverse().map((emp, idx) => (
                <div key={emp.name} className="bg-red-50 rounded-lg px-3 py-2 flex justify-between items-center text-sm shadow hover:shadow-md transition border border-red-200">
                  <div className="flex items-center gap-2">
                    <span className="text-red-600">⚠️</span>
                    <span className="font-semibold">{emp.name}</span>
                  </div>
                  <span className="font-bold text-red-600">{getScore(emp.current).toFixed(1)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* View Toggle */}
        <div className="flex justify-center gap-4 mb-4">
          <button
            onClick={() => setView('leaderboard')}
            className={`px-6 py-3 rounded-lg font-bold text-lg transition shadow-lg ${
              view === 'leaderboard'
                ? 'bg-orange-400 text-gray-900 border-4 border-orange-500 scale-105'
                : 'bg-white text-gray-700 border-2 border-gray-300 hover:scale-105'
            }`}
          >
            🏆 Full Rankings
          </button>
          <button
            onClick={() => setView('trends')}
            className={`px-6 py-3 rounded-lg font-bold text-lg transition shadow-lg ${
              view === 'trends'
                ? 'bg-orange-400 text-gray-900 border-4 border-orange-500 scale-105'
                : 'bg-white text-gray-700 border-2 border-gray-300 hover:scale-105'
            }`}
          >
            📊 Detailed Metrics
          </button>
        </div>

        {view === 'leaderboard' ? (
          /* Current Rankings View */
          <div className="space-y-4">
            {rankedEmployees.map((emp, index) => {
              const score = getScore(emp.current);
              const rankColors = ['bg-yellow-400', 'bg-gray-300', 'bg-orange-400'];
              const rankBg = index < 3 ? rankColors[index] : 'bg-indigo-100';
              
              return (
                <div
                  key={emp.name}
                  className="bg-white rounded-lg shadow-xl p-6 hover:shadow-2xl transition border-4 border-gray-300"
                >
                  <div className="flex items-center gap-6">
                    <div
                      className={`${rankBg} w-20 h-20 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg text-3xl`}
                    >
                      {index === 0 && '🥇'}
                      {index === 1 && '🥈'}
                      {index === 2 && '🥉'}
                      {index > 2 && <span className="text-2xl font-bold text-gray-800">#{index + 1}</span>}
                    </div>

                    <div className="flex-grow">
                      <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                        {emp.name}
                        {emp.topPerformer && <span>⭐</span>}
                        {emp.declining && <span>📉</span>}
                      </h3>
                      <p className="text-gray-600">Performance Score: {score.toFixed(1)} 🎯</p>
                    </div>

                    <div className="grid grid-cols-3 gap-6 text-center">
                      <div className="bg-blue-50 rounded-lg p-3">
                        <div className="text-3xl font-bold text-blue-600">{emp.current.rentals}</div>
                        <div className="text-sm text-gray-600 font-semibold">🏠 Rentals</div>
                      </div>
                      <div className="bg-purple-50 rounded-lg p-3">
                        <div className="text-3xl font-bold text-purple-600">
                          {formatPercent(emp.current.cpp_pct)}
                        </div>
                        <div className="text-sm text-gray-600 font-semibold">📊 CPP %</div>
                      </div>
                      <div className="bg-green-50 rounded-lg p-3">
                        <div className="text-3xl font-bold text-green-600">
                          {formatCurrency(emp.current.merchandise)}
                        </div>
                        <div className="text-sm text-gray-600 font-semibold">🛍️ Merch/Rental</div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Detailed Metrics View */
          <div className="bg-white rounded-lg shadow-xl overflow-hidden border-4 border-gray-300">
            <table className="w-full">
              <thead className="bg-orange-400">
                <tr>
                  <th className="px-4 py-3 text-left font-bold">Rank</th>
                  <th className="px-4 py-3 text-left font-bold">Employee</th>
                  <th className="px-4 py-3 text-right font-bold">Rentals</th>
                  <th className="px-4 py-3 text-right font-bold">CPP %</th>
                  <th className="px-4 py-3 text-right font-bold">CPP $/Policy</th>
                  <th className="px-4 py-3 text-right font-bold">EasyPay %</th>
                  <th className="px-4 py-3 text-right font-bold">Merch/Rental</th>
                  <th className="px-4 py-3 text-right font-bold">Score</th>
                </tr>
              </thead>
              <tbody>
                {rankedEmployees.map((emp, index) => (
                  <tr key={emp.name} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-4 py-3 font-bold text-gray-700">#{index + 1}</td>
                    <td className="px-4 py-3 font-semibold">{emp.name}</td>
                    <td className="px-4 py-3 text-right">{emp.current.rentals}</td>
                    <td className="px-4 py-3 text-right">{formatPercent(emp.current.cpp_pct)}</td>
                    <td className="px-4 py-3 text-right">{formatCurrency(emp.current.cpp_dollar)}</td>
                    <td className="px-4 py-3 text-right">{formatPercent(emp.current.easyPay)}</td>
                    <td className="px-4 py-3 text-right">{formatCurrency(emp.current.merchandise)}</td>
                    <td className="px-4 py-3 text-right font-bold text-blue-600">{getScore(emp.current).toFixed(1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Info Box */}
        <div className="mt-6 bg-white rounded-lg shadow-xl p-6 border-4 border-gray-300">
          <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center gap-2">
            📖 Performance Insights
          </h3>
          <div className="grid grid-cols-2 gap-4 text-sm text-gray-700">
            <div>
              <p className="font-bold mb-2">🏆 Top Performers:</p>
              <ul className="space-y-1">
                <li>• Tabatha Rittenhouse - 9 rentals, leading the pack!</li>
                <li>• Timothy Bockelman - 100% CPP rate, excellent!</li>
                <li>• Steve Growe - Strong all-around performance</li>
              </ul>
            </div>
            <div>
              <p className="font-bold mb-2">⚠️ Needs Attention:</p>
              <ul className="space-y-1">
                <li>• Danielle Hartshorn - 0% CPP rate needs improvement</li>
                <li>• Zachary Byrd - Low activity, needs coaching</li>
                <li>• Timothy Bockelman - EasyPay % could be better</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
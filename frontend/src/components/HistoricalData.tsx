'use client';

import { useState, useEffect, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TimeRange, DataType, HistoricalDataPoint } from '@/types/weather';
import { getHistoricalData } from '@/api/weatherService';

interface HistoricalDataProps {
  location: string;
}

export default function HistoricalData({ location }: HistoricalDataProps) {
  const [timeRange, setTimeRange] = useState<TimeRange>('Last 30 Days');
  const [dataType, setDataType] = useState<DataType>('Temperature');
  const [historicalData, setHistoricalData] = useState<HistoricalDataPoint[]>([]);
  const [loading, setLoading] = useState(true);

  const daysMap: Record<TimeRange, number> = {
    'Last 7 Days': 7,
    'Last 30 Days': 30,
    'Last 90 Days': 90,
  };

  useEffect(() => {
    setLoading(true);
    getHistoricalData(location, daysMap[timeRange])
      .then(setHistoricalData)
      .finally(() => setLoading(false));
  }, [location, timeRange]);

  const stats = useMemo(() => {
    const n = historicalData.length;
    if (n === 0) {
      return { avgTemperature: 0, avgHumidity: 0, avgWindSpeed: 0, totalPrecipitation: '0' };
    }
    const avgTemp = Math.round(historicalData.reduce((sum, d) => sum + d.temperature, 0) / n);
    const avgHumidity = Math.round(historicalData.reduce((sum, d) => sum + d.humidity, 0) / n);
    const avgWind = Math.round(historicalData.reduce((sum, d) => sum + d.windSpeed, 0) / n);
    const totalPrecip = historicalData.reduce((sum, d) => sum + d.precipitation, 0).toFixed(1);
    return {
      avgTemperature: avgTemp,
      avgHumidity,
      avgWindSpeed: avgWind,
      totalPrecipitation: totalPrecip,
    };
  }, [historicalData]);

  const chartData = historicalData.map((d) => {
    let value = 0;
    let label = '';

    switch (dataType) {
      case 'Temperature':
        value = d.temperature;
        label = 'Temperature (°C)';
        break;
      case 'Humidity':
        value = d.humidity;
        label = 'Humidity (%)';
        break;
      case 'Wind Speed':
        value = d.windSpeed;
        label = 'Wind Speed (mph)';
        break;
      case 'Precipitation':
        value = d.precipitation;
        label = 'Precipitation (in)';
        break;
    }

    return {
      date: d.date,
      value,
      label,
    };
  });

  const formatXAxis = (dateStr: string) => {
    const date = new Date(dateStr);
    return `${date.getMonth() + 1}/${date.getDate()}`;
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="bg-card rounded-3xl p-8 shadow-sm animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/3 mb-6" />
          <div className="h-64 bg-gray-100 rounded" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Settings Panel */}
      <div className="bg-card rounded-3xl p-8 shadow-sm">
        <h2 className="text-xl font-semibold mb-6">Settings</h2>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-secondary mb-2">Time Range</label>
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value as TimeRange)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>Last 90 Days</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-secondary mb-2">Data Type</label>
            <select
              value={dataType}
              onChange={(e) => setDataType(e.target.value as DataType)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option>Temperature</option>
              <option>Humidity</option>
              <option>Wind Speed</option>
              <option>Precipitation</option>
            </select>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-card rounded-3xl p-8 shadow-sm">
        <h2 className="text-xl font-semibold mb-6">Weather Trends</h2>
        {historicalData.length === 0 ? (
          <p className="text-secondary py-12 text-center">
            No historical data yet. The backend stores weather every hour; try again after some time or trigger a refresh for this location.
          </p>
        ) : (
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis 
              dataKey="date" 
              tickFormatter={formatXAxis}
              stroke="#94a3b8"
            />
            <YAxis 
              stroke="#94a3b8"
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '12px',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              }}
              formatter={(value: any) => [value.toFixed(1), chartData[0]?.label]}
              labelFormatter={(label: string) => `Date: ${label}`}
            />
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke="#3b82f6" 
              dot={false}
              strokeWidth={3}
              isAnimationActive={true}
            />
          </LineChart>
        </ResponsiveContainer>
        )}
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl p-8 shadow-sm border border-blue-200">
          <div className="text-sm text-blue-700 font-medium mb-2">Average Temperature</div>
          <div className="text-4xl font-bold text-blue-900">{stats.avgTemperature}°C</div>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-3xl p-8 shadow-sm border border-green-200">
          <div className="text-sm text-green-700 font-medium mb-2">Average Humidity</div>
          <div className="text-4xl font-bold text-green-900">{stats.avgHumidity}%</div>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-3xl p-8 shadow-sm border border-purple-200">
          <div className="text-sm text-purple-700 font-medium mb-2">Average Wind Speed</div>
          <div className="text-4xl font-bold text-purple-900">{stats.avgWindSpeed} mph</div>
        </div>
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-3xl p-8 shadow-sm border border-orange-200">
          <div className="text-sm text-orange-700 font-medium mb-2">Total Precipitation</div>
          <div className="text-4xl font-bold text-orange-900">{stats.totalPrecipitation} in</div>
        </div>
      </div>
    </div>
  );
}

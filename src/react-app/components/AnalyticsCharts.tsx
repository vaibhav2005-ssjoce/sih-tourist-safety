import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

// Sample data for tourist inflow
const touristInflowData = [
  { date: '2024-09-12', tourists: 245, alerts: 3 },
  { date: '2024-09-13', tourists: 312, alerts: 5 },
  { date: '2024-09-14', tourists: 289, alerts: 2 },
  { date: '2024-09-15', tourists: 356, alerts: 7 },
  { date: '2024-09-16', tourists: 398, alerts: 4 },
  { date: '2024-09-17', tourists: 423, alerts: 6 },
  { date: '2024-09-18', tourists: 467, alerts: 3 },
];

// Sample data for alerts over time
const alertsTimeData = [
  { time: '00:00', alerts: 2 },
  { time: '04:00', alerts: 1 },
  { time: '08:00', alerts: 5 },
  { time: '12:00', alerts: 8 },
  { time: '16:00', alerts: 12 },
  { time: '20:00', alerts: 7 },
  { time: '23:59', alerts: 3 },
];

// Sample data for zone distribution
const zoneDistributionData = [
  { name: 'Safe Zones', value: 65, color: '#10B981' },
  { name: 'Caution Zones', value: 25, color: '#F59E0B' },
  { name: 'Danger Zones', value: 10, color: '#EF4444' },
];

interface AnalyticsChartsProps {
  chartType: 'inflow' | 'alerts' | 'zones';
  className?: string;
}

export default function AnalyticsCharts({ chartType, className = "" }: AnalyticsChartsProps) {
  const renderInflowChart = () => (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={touristInflowData}>
        <defs>
          <linearGradient id="touristGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
            <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis 
          dataKey="date" 
          stroke="#9CA3AF"
          tick={{ fill: '#9CA3AF' }}
          tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
        />
        <YAxis 
          stroke="#9CA3AF"
          tick={{ fill: '#9CA3AF' }}
        />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: '#1F2937', 
            border: '1px solid #374151',
            borderRadius: '8px',
            color: '#F9FAFB'
          }}
          labelFormatter={(value) => new Date(value).toLocaleDateString()}
        />
        <Area
          type="monotone"
          dataKey="tourists"
          stroke="#3B82F6"
          strokeWidth={2}
          fillOpacity={1}
          fill="url(#touristGradient)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );

  const renderAlertsChart = () => (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={alertsTimeData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis 
          dataKey="time" 
          stroke="#9CA3AF"
          tick={{ fill: '#9CA3AF' }}
        />
        <YAxis 
          stroke="#9CA3AF"
          tick={{ fill: '#9CA3AF' }}
        />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: '#1F2937', 
            border: '1px solid #374151',
            borderRadius: '8px',
            color: '#F9FAFB'
          }}
        />
        <Line
          type="monotone"
          dataKey="alerts"
          stroke="#EF4444"
          strokeWidth={3}
          dot={{ fill: '#EF4444', strokeWidth: 2, r: 4 }}
          activeDot={{ r: 6, fill: '#EF4444' }}
        />
      </LineChart>
    </ResponsiveContainer>
  );

  const renderZonesChart = () => (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={zoneDistributionData}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={100}
          paddingAngle={2}
          dataKey="value"
          label={({ name, value }) => `${name}: ${value}%`}
          labelLine={false}
        >
          {zoneDistributionData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip 
          contentStyle={{ 
            backgroundColor: '#1F2937', 
            border: '1px solid #374151',
            borderRadius: '8px',
            color: '#F9FAFB'
          }}
          formatter={(value) => [`${value}%`, 'Percentage']}
        />
      </PieChart>
    </ResponsiveContainer>
  );

  return (
    <div className={`bg-slate-800 rounded-xl border border-slate-700 p-6 ${className}`}>
      <div className="h-80">
        {chartType === 'inflow' && renderInflowChart()}
        {chartType === 'alerts' && renderAlertsChart()}
        {chartType === 'zones' && renderZonesChart()}
      </div>
    </div>
  );
}

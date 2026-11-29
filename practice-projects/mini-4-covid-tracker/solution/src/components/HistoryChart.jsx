import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

// Turns { cases: { "1/22/26": 123, ... } } into [{ date, value }, ...] for the chart
export default function HistoryChart({ history, type, color }) {
  const series = history?.[type] || {};
  const data = Object.entries(series).map(([date, value]) => ({ date, value }));
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data} margin={{ left: 10, right: 10 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#eef2f7" />
        <XAxis dataKey="date" minTickGap={40} tick={{ fontSize: 11 }} />
        <YAxis tickFormatter={(v) => (v >= 1e6 ? `${(v / 1e6).toFixed(1)}M` : v.toLocaleString())} tick={{ fontSize: 11 }} width={60} />
        <Tooltip formatter={(v) => v.toLocaleString()} />
        <Line type="monotone" dataKey="value" stroke={color} strokeWidth={2.5} dot={false} name={type} />
      </LineChart>
    </ResponsiveContainer>
  );
}

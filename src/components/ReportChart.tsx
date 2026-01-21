// src/components/ReportChart.tsx
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { mockCategoriesStock } from '../data/mockData';

const COLORS = ['#ABC80E', '#8FA60C', '#6F8A0A', '#4F6607', '#2F4204']; // degradado verde ADR

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-4 rounded-lg shadow-lg border border-adr-gray/30">
        <p className="font-bold text-adr-black">{label}</p>
        <p className="text-adr-green">Stock: {payload[0].value} unidades</p>
      </div>
    );
  }
  return null;
};

const ReportChart = () => {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-adr-gray/20 p-6">
      <h2 className="text-xl font-bold text-adr-black mb-6">Stock por Categoría</h2>
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={mockCategoriesStock} margin={{ top: 20, right: 30, left: 20, bottom: 40 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="name" angle={-45} textAnchor="end" height={70} tick={{ fill: '#4b5563' }} />
          <YAxis tick={{ fill: '#4b5563' }} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(171, 200, 14, 0.1)' }} />
          <Legend wrapperStyle={{ bottom: -10 }} />
          <Bar dataKey="stock" radius={[8, 8, 0, 0]} barSize={40}>
            {mockCategoriesStock.map((_entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ReportChart;
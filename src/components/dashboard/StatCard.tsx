// src/components/dashboard/StatCard.tsx
import React from 'react';
import { type LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  unit: string;
  change: number;
  trend: 'up' | 'down';
  icon: LucideIcon;
  iconColor: string;
  bgColor: string;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  unit,
  change,
  trend,
  icon: Icon,
  iconColor,
  bgColor
}) => {
  return (
    <div className="card hover:shadow-adr-lg transition-shadow duration-300">
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className={`${bgColor} p-2 rounded-lg`}>
            <Icon className={`w-6 h-6 ${iconColor}`} />
          </div>
          <div className={`flex items-center gap-1 text-sm ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
            {trend === 'up' ? (
              <TrendingUp className="w-4 h-4" />
            ) : (
              <TrendingDown className="w-4 h-4" />
            )}
            <span>{change > 0 ? '+' : ''}{change}%</span>
          </div>
        </div>
        
        <h3 className="text-2xl font-bold text-gray-900 mb-1">{value}</h3>
        <p className="text-gray-600">{title}</p>
        <p className="text-sm text-gray-500 mt-1">{unit}</p>
      </div>
    </div>
  );
};

export default StatCard;
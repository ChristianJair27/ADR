import React from 'react';
import {
  TrendingUp,
  TrendingDown,
  Package,
  AlertTriangle,
  RefreshCw,
  ShoppingCart,
  BarChart as BarChartIcon,
  Download,
  Calendar,
  Filter
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { mockCategoriesStock, mockProducts, mockMovements } from '../data/mockData';
import StatCard from '../components/dashboard/StatCard';
import QuickActionCard from '../components/dashboard/QuickActionCard';
import MovementTable from '../components/dashboard/MovementTable';
import DateRangePicker from '../components/ui/DateRangePicker';

const Dashboard = () => {
  // Cálculos mejorados
  const totalStock = mockProducts.reduce((sum, p) => sum + p.stock, 0);
  const bajoStock = mockProducts.filter(p => p.stock < 20).length;
  const totalValue = mockProducts.reduce((sum, p) => sum + (p.stock * (p.precio || 0)), 0);
  const averageStock = Math.round(totalStock / mockProducts.length);
  const lastMonthGrowth = 12.5; // Esto vendría de una API
  
  const ultimoMovimiento = mockMovements[0] || { fecha: '-', tipo: '-', producto: '-', cantidad: 0 };
  
  // Datos para gráficos
  const stockByCategory = mockCategoriesStock.map(cat => ({
    name: cat.name,
    value: cat.stock,
    color: getCategoryColor(cat.name)
  }));

  const monthlyTrendData = [
    { month: 'Ene', stock: 1200, value: 45000 },
    { month: 'Feb', stock: 1350, value: 52000 },
    { month: 'Mar', stock: 1100, value: 48000 },
    { month: 'Abr', stock: 1650, value: 62000 },
    { month: 'May', stock: 1800, value: 75000 },
    { month: 'Jun', stock: 2200, value: 89000 },
  ];

  const movementStats = {
    entradas: mockMovements.filter(m => m.tipo === 'Entrada').length,
    salidas: mockMovements.filter(m => m.tipo === 'Salida').length,
    total: mockMovements.length
  };

  const quickActions = [
    {
      title: 'Agregar Producto',
      description: 'Agregar nuevo producto al inventario',
      icon: Package,
      color: 'bg-adr-primary',
      to: '/inventory/new'
    },
    {
      title: 'Realizar Ajuste',
      description: 'Ajustar existencias de inventario',
      icon: RefreshCw,
      color: 'bg-adr-secondary',
      to: '/inventory/adjust'
    },
    {
      title: 'Generar Reporte',
      description: 'Exportar reporte de inventario',
      icon: BarChartIcon,
      color: 'bg-amber-500',
      to: '/reportes'
    },
    {
      title: 'Orden de Compra',
      description: 'Crear nueva orden de compra',
      icon: ShoppingCart,
      color: 'bg-emerald-500',
      to: '/proveedores/orden'
    }
  ];

  const criticalProducts = mockProducts
    .filter(p => p.stock < 10)
    .sort((a, b) => a.stock - b.stock)
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Header del Dashboard */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Panel de Control</h1>
          <p className="text-gray-600 mt-1">Resumen general del inventario ADR</p>
        </div>
        
        <div className="flex items-center gap-3">
          <DateRangePicker />
          <button className="btn-primary flex items-center gap-2">
            <Download className="w-4 h-4" />
            Exportar
          </button>
        </div>
      </div>

      {/* Grid de Estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Stock Total"
          value={totalStock.toLocaleString()}
          unit="unidades"
          change={lastMonthGrowth}
          trend="up"
          icon={Package}
          iconColor="text-blue-600"
          bgColor="bg-blue-50"
        />
        
        <StatCard
          title="Valor Total"
          value={`$${totalValue.toLocaleString()}`}
          unit="valor estimado"
          change={8.2}
          trend="up"
          icon={TrendingUp}
          iconColor="text-emerald-600"
          bgColor="bg-emerald-50"
        />
        
        <StatCard
          title="Bajo Stock"
          value={bajoStock}
          unit="productos críticos"
          change={bajoStock > 5 ? 15 : -5}
          trend={bajoStock > 5 ? "up" : "down"}
          icon={AlertTriangle}
          iconColor="text-amber-600"
          bgColor="bg-amber-50"
        />
        
        <StatCard
          title="Promedio Stock"
          value={averageStock}
          unit="unidades por producto"
          change={2.1}
          trend="up"
          icon={BarChartIcon}
          iconColor="text-purple-600"
          bgColor="bg-purple-50"
        />
      </div>

      {/* Gráficos y Movimientos */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Gráfico de Stock por Categoría */}
        <div className="lg:col-span-2 card">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Distribución por Categoría</h3>
                <p className="text-sm text-gray-500">Stock actual por categoría de producto</p>
              </div>
              <div className="flex items-center gap-2">
                <button className="text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1">
                  <Filter className="w-4 h-4" />
                  Filtrar
                </button>
              </div>
            </div>
            
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={mockCategoriesStock}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="name" 
                    angle={-45}
                    textAnchor="end"
                    height={60}
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis />
                  <Tooltip 
                    formatter={(value) => [`${value} unidades`, 'Stock']}
                    labelStyle={{ fontWeight: 'bold' }}
                  />
                  <Legend />
                  <Bar 
                    dataKey="stock" 
                    name="Stock Actual" 
                    fill="#3B82F6"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Productos Críticos */}
        <div className="card">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Productos Críticos</h3>
                <p className="text-sm text-gray-500">Stock bajo de reaprovisionar</p>
              </div>
              <span className="badge badge-error">{criticalProducts.length} productos</span>
            </div>
            
            <div className="space-y-4">
              {criticalProducts.map((product, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-100">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
                      <AlertTriangle className="w-4 h-4 text-red-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{product.nombre}</p>
                      <p className="text-xs text-gray-500">SKU: {product.id}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-red-600">{product.stock} unidades</p>
                    <p className="text-xs text-gray-500">Mínimo: 20</p>
                  </div>
                </div>
              ))}
              
              {criticalProducts.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <Package className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>No hay productos con stock crítico</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Tendencias y Acciones Rápidas */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Gráfico de Tendencia */}
        <div className="lg:col-span-2 card">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Tendencia de Inventario</h3>
                <p className="text-sm text-gray-500">Evolución mensual del stock</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                  <span className="text-sm">Stock</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                  <span className="text-sm">Valor</span>
                </div>
              </div>
            </div>
            
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip 
                    formatter={(value, name) => {
                      if (name === 'stock') return [`${value ?? 0} unidades`, 'Stock'];
                      if (name === 'value') {
                        const num = typeof value === 'number' ? value : Number(value ?? 0);
                        return [`$${num.toLocaleString()}`, 'Valor'];
                      }
                      return value;
                    }}
                  />
                  <Line 
                    yAxisId="left"
                    type="monotone" 
                    dataKey="stock" 
                    name="Stock"
                    stroke="#3B82F6" 
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                  <Line 
                    yAxisId="right"
                    type="monotone" 
                    dataKey="value" 
                    name="Valor"
                    stroke="#10B981" 
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Acciones Rápidas */}
        <div className="card">
          <div className="p-6">
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Acciones Rápidas</h3>
              <p className="text-sm text-gray-500">Acciones frecuentes del sistema</p>
            </div>
            
            <div className="space-y-3">
              {quickActions.map((action, index) => (
                <QuickActionCard key={index} {...action} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Movimientos Recientes */}
      <div className="card">
        <div className="p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Movimientos Recientes</h3>
              <p className="text-sm text-gray-500">Registro de entradas y salidas</p>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-4">
                <div className="text-sm">
                  <span className="font-medium">{movementStats.entradas}</span> entradas • 
                  <span className="font-medium ml-1">{movementStats.salidas}</span> salidas
                </div>
                <button className="text-sm text-adr-primary hover:text-blue-700 font-medium">
                  Ver todos →
                </button>
              </div>
            </div>
          </div>
          
          <MovementTable
            movements={
              (
                mockMovements.slice(0, 5).map(m => ({
                  ...m,
                  // ensure 'tipo' is one of the expected literals; fallback to 'Entrada' if unknown
                  tipo: (['Entrada', 'Salida', 'Ajuste'] as const).includes(m.tipo as any)
                    ? (m.tipo as 'Entrada' | 'Salida' | 'Ajuste')
                    : 'Entrada'
                }))
              ) as unknown as any
            }
          />
        </div>
      </div>

      {/* Información del Sistema */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center">
              <Package className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-medium text-gray-900">Última actualización</p>
              <p className="text-sm text-gray-600">Hace 15 minutos</p>
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-emerald-50 to-emerald-100 rounded-lg p-4 border border-emerald-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-medium text-gray-900">Crecimiento mensual</p>
              <p className="text-sm text-gray-600">+12.5% en stock</p>
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-amber-50 to-amber-100 rounded-lg p-4 border border-amber-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-medium text-gray-900">Próxima auditoría</p>
              <p className="text-sm text-gray-600">15 de Diciembre, 2024</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Función auxiliar para colores de categorías
const getCategoryColor = (category: string): string => {
  const colors: Record<string, string> = {
    'Electrónica': '#3B82F6',
    'Ropa': '#10B981',
    'Alimentos': '#F59E0B',
    'Herramientas': '#8B5CF6',
    'Muebles': '#EF4444',
    'Deportes': '#06B6D4'
  };
  return colors[category] || '#6B7280';
};

export default Dashboard;
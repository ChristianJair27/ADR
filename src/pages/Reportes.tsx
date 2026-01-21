// src/pages/Reportes.tsx
import { useState, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line} from 'recharts';
import { 
  Download, 
  Calendar, 
  TrendingUp, 
  AlertTriangle, 
  Package, 
  DollarSign,
  BarChart3,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon,
  RefreshCw,
  Printer,
  Shield,
  Wrench,
  Hammer,
  Drill,
  Users} from 'lucide-react';
import { mockCategoriesStock, mockMovements, mockProducts } from '../data/mockData';

// Datos específicos para empresa de herramientas
const toolsCategories = [
  { name: 'Herramientas Manuales', value: 35, color: '#3B82F6' },
  { name: 'Herramientas Eléctricas', value: 25, color: '#10B981' },
  { name: 'Equipo de Seguridad', value: 15, color: '#F59E0B' },
  { name: 'Consumibles', value: 12, color: '#8B5CF6' },
  { name: 'Fijación y Sujeción', value: 8, color: '#EF4444' },
  { name: 'Medición y Nivelación', value: 5, color: '#06B6D4' },
];

const monthlySalesData = [
  { month: 'Ene', ventas: 85000, herramientas: 120, clientes: 45 },
  { month: 'Feb', ventas: 92000, herramientas: 135, clientes: 52 },
  { month: 'Mar', ventas: 105000, herramientas: 148, clientes: 58 },
  { month: 'Abr', ventas: 98000, herramientas: 142, clientes: 61 },
  { month: 'May', ventas: 112000, herramientas: 156, clientes: 65 },
  { month: 'Jun', ventas: 125000, herramientas: 168, clientes: 72 },
  { month: 'Jul', ventas: 118000, herramientas: 154, clientes: 68 },
  { month: 'Ago', ventas: 132000, herramientas: 175, clientes: 75 },
  { month: 'Sep', ventas: 145000, herramientas: 189, clientes: 82 },
  { month: 'Oct', ventas: 138000, herramientas: 182, clientes: 79 },
  { month: 'Nov', ventas: 152000, herramientas: 195, clientes: 85 },
  { month: 'Dic', ventas: 168000, herramientas: 210, clientes: 92 },
];

const topSellingTools = [
  { name: 'Taladro Percutor 750W', category: 'Eléctricas', ventas: 245, valor: 48900 },
  { name: 'Juego de Llaves Mixtas', category: 'Manuales', ventas: 189, valor: 28350 },
  { name: 'Sierra Circular 185mm', category: 'Eléctricas', ventas: 156, valor: 62400 },
  { name: 'Martillo de Carpintero', category: 'Manuales', ventas: 143, valor: 21450 },
  { name: 'Casco de Seguridad', category: 'Seguridad', ventas: 132, valor: 19800 },
  { name: 'Destornillador Set 25pz', category: 'Manuales', ventas: 128, valor: 25600 },
  { name: 'Pistola de Calor 2000W', category: 'Eléctricas', ventas: 115, valor: 46000 },
  { name: 'Guantes Anticorte', category: 'Seguridad', ventas: 108, valor: 16200 },
];

const inventoryStatus = {
  optimal: mockProducts.filter(p => p.stock >= 50 && p.stock <= 200).length,
  low: mockProducts.filter(p => p.stock < 50 && p.stock >= 20).length,
  critical: mockProducts.filter(p => p.stock < 20 && p.stock > 0).length,
  outOfStock: mockProducts.filter(p => p.stock === 0).length,
};

const movementTypes = [
  { name: 'Compras', value: mockMovements.filter(m => m.tipo === 'Entrada').length, color: '#10B981' },
  { name: 'Ventas', value: mockMovements.filter(m => m.tipo === 'Salida').length, color: '#EF4444' },
  { name: 'Devoluciones', value: 8, color: '#F59E0B' },
  { name: 'Ajustes', value: 5, color: '#8B5CF6' },
];

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#8B5CF6', '#EF4444', '#06B6D4'];

const Reportes = () => {
  const [timeRange, setTimeRange] = useState('anual');
  const [categoryFilter, setCategoryFilter] = useState('todas');
  const [viewMode, setViewMode] = useState('ventas');
  const [isExporting, setIsExporting] = useState(false);

  // Cálculos de métricas
  const metrics = useMemo(() => {
    const totalVentas = monthlySalesData.reduce((sum, item) => sum + item.ventas, 0);
    const totalHerramientas = monthlySalesData.reduce((sum, item) => sum + item.herramientas, 0);
    const totalClientes = monthlySalesData.reduce((sum, item) => sum + item.clientes, 0);
    const promedioVenta = totalVentas / monthlySalesData.length;
    const crecimiento = ((monthlySalesData[monthlySalesData.length - 1].ventas - monthlySalesData[0].ventas) / monthlySalesData[0].ventas) * 100;

    return {
      totalVentas,
      totalHerramientas,
      totalClientes,
      promedioVenta,
      crecimiento,
      rotacion: 4.2, // Esto normalmente se calcularía
      margen: 35, // Margen promedio en porcentaje
    };
  }, []);

  const handleExport = (format: 'pdf' | 'excel' | 'csv') => {
    setIsExporting(true);
    setTimeout(() => {
      alert(`Reporte exportado en formato ${format.toUpperCase()}`);
      setIsExporting(false);
    }, 1500);
  };

  const handlePrint = () => {
    window.print();
  };

  const renderTooltipContent = (value: any, name: string, props: any) => {
    if (name === 'ventas') return [`$${value.toLocaleString()}`, 'Ventas'];
    if (name === 'herramientas') return [`${value} unidades`, 'Herramientas'];
    if (name === 'clientes') return [`${value} clientes`, 'Clientes'];
    return [value, name];
  };

  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Wrench className="w-8 h-8 text-adr-primary" />
            <h1 className="text-2xl font-bold text-gray-900">Reportes ADR Herramientas</h1>
          </div>
          <p className="text-gray-600">
            Análisis completo de inventario, ventas y desempeño comercial
          </p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg bg-white hover:bg-gray-50"
          >
            <Printer className="w-4 h-4" />
            Imprimir
          </button>
          
          <div className="relative">
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg bg-white hover:bg-gray-50">
              <Download className="w-4 h-4" />
              Exportar
            </button>
            <div className="absolute top-full right-0 mt-1 w-40 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-10 hidden group-hover:block">
              <button
                onClick={() => handleExport('pdf')}
                className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100"
              >
                PDF
              </button>
              <button
                onClick={() => handleExport('excel')}
                className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100"
              >
                Excel
              </button>
              <button
                onClick={() => handleExport('csv')}
                className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100"
              >
                CSV
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Filtros y controles */}
      <div className="card">
        <div className="p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-3">
              <select
                className="input-primary w-40"
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
              >
                <option value="mensual">Último mes</option>
                <option value="trimestral">Último trimestre</option>
                <option value="semestral">Último semestre</option>
                <option value="anual">Último año</option>
                <option value="personalizado">Personalizado</option>
              </select>
              
              <select
                className="input-primary w-40"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                <option value="todas">Todas las categorías</option>
                <option value="manuales">Herramientas Manuales</option>
                <option value="electricas">Herramientas Eléctricas</option>
                <option value="seguridad">Equipo de Seguridad</option>
                <option value="consumibles">Consumibles</option>
              </select>
              
              <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('ventas')}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    viewMode === 'ventas' ? 'bg-white shadow-sm' : 'text-gray-600'
                  }`}
                >
                  Ventas
                </button>
                <button
                  onClick={() => setViewMode('inventario')}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    viewMode === 'inventario' ? 'bg-white shadow-sm' : 'text-gray-600'
                  }`}
                >
                  Inventario
                </button>
                <button
                  onClick={() => setViewMode('clientes')}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    viewMode === 'clientes' ? 'bg-white shadow-sm' : 'text-gray-600'
                  }`}
                >
                  Clientes
                </button>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-800">
                <Calendar className="w-4 h-4" />
                {new Date().toLocaleDateString('es-ES', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                })}
              </button>
              <button
                onClick={() => window.location.reload()}
                className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Métricas clave */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Ventas Totales</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                ${metrics.totalVentas.toLocaleString()}
              </p>
              <p className="text-sm text-green-600 mt-1 flex items-center">
                <TrendingUp className="w-4 h-4 mr-1" />
                +{metrics.crecimiento.toFixed(1)}% vs período anterior
              </p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Herramientas Vendidas</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {metrics.totalHerramientas}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                {Math.round(metrics.totalHerramientas / 12)} mensual promedio
              </p>
            </div>
            <div className="p-3 bg-emerald-50 rounded-lg">
              <Wrench className="w-6 h-6 text-emerald-600" />
            </div>
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Clientes Atendidos</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {metrics.totalClientes}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                {Math.round(metrics.totalClientes / 12)} mensual promedio
              </p>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Margen Promedio</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {metrics.margen}%
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Rotación: {metrics.rotacion}x
              </p>
            </div>
            <div className="p-3 bg-amber-50 rounded-lg">
              <TrendingUp className="w-6 h-6 text-amber-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Gráficos principales */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Ventas mensuales */}
        <div className="card">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Ventas Mensuales</h3>
                <p className="text-sm text-gray-500">Evolución de ventas durante el año</p>
              </div>
              <LineChartIcon className="w-5 h-5 text-blue-500" />
            </div>
            
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlySalesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" />
                  <YAxis 
                    yAxisId="left"
                    tickFormatter={(value) => `$${value/1000}k`}
                  />
                  <YAxis 
                    yAxisId="right" 
                    orientation="right"
                    tickFormatter={(value) => `${value}`}
                  />
                  <Tooltip 
                    formatter={(value, name) => renderTooltipContent(value, name as string, {})}
                  />
                  <Legend />
                  <Line 
                    yAxisId="left"
                    type="monotone" 
                    dataKey="ventas" 
                    name="Ventas ($)"
                    stroke="#3B82F6" 
                    strokeWidth={2}
                    activeDot={{ r: 6 }}
                  />
                  <Line 
                    yAxisId="right"
                    type="monotone" 
                    dataKey="herramientas" 
                    name="Herramientas"
                    stroke="#10B981" 
                    strokeWidth={2}
                    strokeDasharray="5 5"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Distribución por categoría */}
        <div className="card">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Distribución por Categoría</h3>
                <p className="text-sm text-gray-500">Porcentaje de ventas por tipo de herramienta</p>
              </div>
              <PieChartIcon className="w-5 h-5 text-emerald-500" />
            </div>
            
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={toolsCategories}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry: any) => `${entry.name}: ${Math.round((entry.percent ?? 0) * 100)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {toolsCategories.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value}%`, 'Participación']} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Inventario y Movimientos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Estado del Inventario */}
        <div className="card">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Estado del Inventario</h3>
                <p className="text-sm text-gray-500">Nivel de stock por categoría</p>
              </div>
              <Package className="w-5 h-5 text-amber-500" />
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="text-sm font-medium text-gray-700">Óptimo (&gt;50)</span>
                </div>
                <span className="font-bold text-gray-900">{inventoryStatus.optimal}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <span className="text-sm font-medium text-gray-700">Bajo (20-50)</span>
                </div>
                <span className="font-bold text-gray-900">{inventoryStatus.low}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <span className="text-sm font-medium text-gray-700">Crítico (&lt;20)</span>
                </div>
                <span className="font-bold text-gray-900">{inventoryStatus.critical}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-gray-500"></div>
                  <span className="text-sm font-medium text-gray-700">Agotado</span>
                </div>
                <span className="font-bold text-gray-900">{inventoryStatus.outOfStock}</span>
              </div>
            </div>
            
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="h-32">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={mockCategoriesStock.slice(0, 5)}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="stock" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* Top Herramientas Vendidas */}
        <div className="card">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Top Herramientas Vendidas</h3>
                <p className="text-sm text-gray-500">Productos más populares del período</p>
              </div>
              <TrendingUp className="w-5 h-5 text-purple-500" />
            </div>
            
            <div className="space-y-4">
              {topSellingTools.map((tool, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="flex-shrink-0">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        tool.category === 'Eléctricas' ? 'bg-blue-100' :
                        tool.category === 'Manuales' ? 'bg-emerald-100' :
                        'bg-amber-100'
                      }`}>
                        {tool.category === 'Eléctricas' && <Drill className="w-4 h-4 text-blue-600" />}
                        {tool.category === 'Manuales' && <Hammer className="w-4 h-4 text-emerald-600" />}
                        {tool.category === 'Seguridad' && <Shield className="w-4 h-4 text-amber-600" />}
                      </div>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{tool.name}</p>
                      <p className="text-xs text-gray-500">{tool.category}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">{tool.ventas} ventas</p>
                    <p className="text-sm text-gray-500">${tool.valor.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tablas detalladas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Movimientos Recientes */}
        <div className="card">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Movimientos Recientes</h3>
                <p className="text-sm text-gray-500">Últimas transacciones de inventario</p>
              </div>
              <RefreshCw className="w-5 h-5 text-gray-500" />
            </div>
            
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fecha</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tipo</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Producto</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cantidad</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {mockMovements.slice(0, 6).map((mov) => (
                    <tr key={mov.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm text-gray-900">{mov.fecha}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          mov.tipo === 'Entrada' 
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {mov.tipo}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900">{mov.producto}</td>
                      <td className="px-4 py-3 text-sm text-gray-900">{mov.cantidad} uds</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Tipos de Movimiento */}
        <div className="card">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Distribución de Movimientos</h3>
                <p className="text-sm text-gray-500">Por tipo de transacción</p>
              </div>
              <BarChart3 className="w-5 h-5 text-gray-500" />
            </div>
            
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={movementTypes}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {movementTypes.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Insights y Recomendaciones */}
      <div className="card">
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Insights y Recomendaciones</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
              <div className="flex items-center gap-3 mb-3">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                <h4 className="font-medium text-blue-900">Tendencia Positiva</h4>
              </div>
              <p className="text-sm text-blue-800">
                Las ventas han crecido un {metrics.crecimiento.toFixed(1)}% este año. 
                Las herramientas eléctricas lideran el crecimiento con un aumento del 28%.
              </p>
            </div>
            
            <div className="p-4 bg-amber-50 rounded-lg border border-amber-100">
              <div className="flex items-center gap-3 mb-3">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
                <h4 className="font-medium text-amber-900">Stock Crítico</h4>
              </div>
              <p className="text-sm text-amber-800">
                {inventoryStatus.critical} productos están por debajo del nivel mínimo de stock. 
                Se recomienda realizar pedidos de reposición inmediata.
              </p>
            </div>
            
            <div className="p-4 bg-emerald-50 rounded-lg border border-emerald-100">
              <div className="flex items-center gap-3 mb-3">
                <Wrench className="w-5 h-5 text-emerald-600" />
                <h4 className="font-medium text-emerald-900">Oportunidad</h4>
              </div>
              <p className="text-sm text-emerald-800">
                La categoría de herramientas manuales tiene alta rotación. 
                Considerar ampliar el inventario en esta línea para maximizar ventas.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer del Reporte */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-gray-500">
        <div>
          <p>Reporte generado el {new Date().toLocaleDateString('es-ES', { 
            day: 'numeric', 
            month: 'long', 
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}</p>
          <p className="mt-1">© ADR Herramientas - Todos los derechos reservados</p>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-2">
            <Shield className="w-4 h-4" />
            Información confidencial
          </span>
          <span>Versión 1.0.0</span>
        </div>
      </div>
    </div>
  );
};

export default Reportes;
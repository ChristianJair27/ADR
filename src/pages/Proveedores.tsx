// src/pages/Proveedores.tsx
import  { useState, useMemo } from 'react';
import {
  Search,
  
  Plus,
  Edit,
  Trash2,
  Eye,
  Phone,
  
  Star,
  Building,
  Truck,
  
  DollarSign,
  Calendar,
  MoreVertical,
  CheckCircle,
  
  User,
  
  Shield,
  RefreshCw,
  Download,
 
  MessageSquare
} from 'lucide-react';
import { mockProveedores } from '../data/mockData';

interface Proveedor {
  id: string | number;
  nombre: string;
  contacto: string;
  telefono: string;
  email: string;
  categorias: string[];
  productosActivos: number;
  ultimaCompra: string;
  calificacion: number;
  direccion?: string;
  ciudad?: string;
  pais?: string;
  tipoProveedor?: 'primario' | 'secundario' | 'ocasional';
  plazoEntrega?: string;
  terminosPago?: string;
  totalCompras?: number;
}

const Proveedores = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('todas');
  const [selectedRating, setSelectedRating] = useState('todas');
  const [sortField, ] = useState<keyof Proveedor>('nombre');
  const [sortDirection, ] = useState<'asc' | 'desc'>('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedSupplier, setSelectedSupplier] = useState<Proveedor | null>(null);
  const [showSupplierModal, setShowSupplierModal] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  const itemsPerPage = 10;

  // Categorías únicas de proveedores
  const categories = ['todas', ...new Set(mockProveedores.flatMap(p => p.categorias))];

  // Estadísticas
  const stats = useMemo(() => {
    const total = mockProveedores.length;
    const activos = mockProveedores.filter(p => p.productosActivos > 0).length;
    const promedioCalificacion = mockProveedores.reduce((sum, p) => sum + p.calificacion, 0) / total;
    const primarios = mockProveedores.filter(p => (p as any).tipoProveedor === 'primario').length;
    const totalCompras = mockProveedores.reduce((sum, p) => sum + ((p as any).totalCompras || 0), 0);

    return {
      total,
      activos,
      promedioCalificacion: promedioCalificacion.toFixed(1),
      primarios,
      totalCompras,
    };
  }, []);

  // Filtrar proveedores
  const filteredProveedores = useMemo(() => {
    return mockProveedores
      .filter(proveedor => {
        const matchesSearch = 
          proveedor.nombre.toLowerCase().includes(searchQuery.toLowerCase()) ||
          proveedor.contacto.toLowerCase().includes(searchQuery.toLowerCase()) ||
          proveedor.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
          proveedor.categorias.some(cat => cat.toLowerCase().includes(searchQuery.toLowerCase()));
        
        const matchesCategory = selectedCategory === 'todas' || 
          proveedor.categorias.includes(selectedCategory);
        
        let matchesRating = true;
        if (selectedRating === 'alta') matchesRating = proveedor.calificacion >= 4;
        if (selectedRating === 'media') matchesRating = proveedor.calificacion >= 3 && proveedor.calificacion < 4;
        if (selectedRating === 'baja') matchesRating = proveedor.calificacion < 3;
        
        return matchesSearch && matchesCategory && matchesRating;
      })
      .sort((a, b) => {
        let aValue: any = (a as Proveedor)[sortField];
        let bValue: any = (b as Proveedor)[sortField];
        
        if (sortField === 'calificacion') {
          aValue = a.calificacion;
          bValue = b.calificacion;
        } else if (sortField === 'productosActivos') {
          aValue = a.productosActivos;
          bValue = b.productosActivos;
        } else if (sortField === 'totalCompras') {
          aValue = (a as any).totalCompras || 0;
          bValue = (b as any).totalCompras || 0;
        }
        
        if (typeof aValue === 'string' && typeof bValue === 'string') {
          return sortDirection === 'asc' 
            ? aValue.localeCompare(bValue)
            : bValue.localeCompare(aValue);
        }
        
        if (typeof aValue === 'number' && typeof bValue === 'number') {
          return sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
        }
        
        return 0;
      });
  }, [searchQuery, selectedCategory, selectedRating, sortField, sortDirection]);

  // Paginación
  const totalPages = Math.ceil(filteredProveedores.length / itemsPerPage);
  const paginatedProveedores = filteredProveedores.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Top proveedores por compras
    const topProveedores = [...mockProveedores]
      .sort((a, b) => ((b as any).totalCompras || 0) - ((a as any).totalCompras || 0))
      .slice(0, 5);

  // Manejar clic en proveedor
  const handleViewSupplier = (proveedor: Proveedor) => {
    setSelectedSupplier(proveedor);
    setShowSupplierModal(true);
  };

  const handleEditSupplier = (proveedor: Proveedor) => {
    console.log('Editar proveedor:', proveedor);
  };

  const handleDeleteSupplier = (id: string | number) => {
    if (window.confirm('¿Estás seguro de eliminar este proveedor?')) {
      console.log('Eliminar proveedor:', id);
    }
  };

  const handleExport = () => {
    console.log('Exportar lista de proveedores');
  };

  const getRatingColor = (rating: number) => {
    if (rating >= 4) return 'text-green-600 bg-green-50';
    if (rating >= 3) return 'text-amber-600 bg-amber-50';
    return 'text-red-600 bg-red-50';
  };

  const getSupplierTypeColor = (type: string | undefined) => {
    switch (type) {
      case 'primario': return 'bg-blue-100 text-blue-800';
      case 'secundario': return 'bg-emerald-100 text-emerald-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Truck className="w-8 h-8 text-adr-primary" />
            <h1 className="text-2xl font-bold text-gray-900">Gestión de Proveedores</h1>
          </div>
          <p className="text-gray-600">
            Administra tus proveedores de herramientas y materiales
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <button
            onClick={() => setViewMode(viewMode === 'list' ? 'grid' : 'list')}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg bg-white hover:bg-gray-50"
          >
            {viewMode === 'list' ? 'Vista Grid' : 'Vista Lista'}
          </button>
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg bg-white hover:bg-gray-50"
          >
            <Download className="w-4 h-4" />
            Exportar
          </button>
          <button className="btn-primary flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Nuevo Proveedor
          </button>
        </div>
      </div>

      {/* Estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Proveedores Totales</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.total}</p>
              <p className="text-sm text-green-600 mt-1 flex items-center">
                <CheckCircle className="w-4 h-4 mr-1" />
                {stats.activos} activos
              </p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <Building className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Calificación Promedio</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.promedioCalificacion}</p>
              <div className="flex items-center mt-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-4 h-4 ${
                      star <= Math.round(parseFloat(stats.promedioCalificacion))
                        ? 'text-yellow-400 fill-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>
            <div className="p-3 bg-amber-50 rounded-lg">
              <Star className="w-6 h-6 text-amber-600" />
            </div>
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Proveedores Primarios</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.primarios}</p>
              <p className="text-sm text-gray-500 mt-1">Proveedores clave</p>
            </div>
            <div className="p-3 bg-emerald-50 rounded-lg">
              <Shield className="w-6 h-6 text-emerald-600" />
            </div>
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Compras</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                ${stats.totalCompras.toLocaleString()}
              </p>
              <p className="text-sm text-gray-500 mt-1">Valor histórico</p>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg">
              <DollarSign className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filtros y búsqueda */}
      <div className="card">
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar proveedor por nombre, contacto, categoría..."
                  className="input-primary pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            
            <div>
              <select
                className="input-primary"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="todas">Todas las categorías</option>
                {categories.slice(1).map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            
            <div>
              <select
                className="input-primary"
                value={selectedRating}
                onChange={(e) => setSelectedRating(e.target.value)}
              >
                <option value="todas">Todas las calificaciones</option>
                <option value="alta">Alta (4-5 estrellas)</option>
                <option value="media">Media (3-4 estrellas)</option>
                <option value="baja">Baja (1-3 estrellas)</option>
              </select>
            </div>
          </div>
          
          <div className="flex justify-between items-center mt-6 pt-6 border-t border-gray-200">
            <div className="text-sm text-gray-600">
              {filteredProveedores.length} proveedores encontrados
            </div>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('todas');
                setSelectedRating('todas');
              }}
              className="text-sm text-adr-primary hover:text-blue-700"
            >
              Limpiar filtros
            </button>
          </div>
        </div>
      </div>

      {/* Top Proveedores */}
      <div className="card">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Top Proveedores</h3>
              <p className="text-sm text-gray-500">Por volumen de compras</p>
            </div>
            <DollarSign className="w-5 h-5 text-green-500" />
          </div>
          
          <div className="space-y-4">
            {topProveedores.map((proveedor, ) => (
              <div key={proveedor.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold">
                      {proveedor.nombre.charAt(0)}
                    </div>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{proveedor.nombre}</p>
                    <p className="text-sm text-gray-500">{proveedor.contacto}</p>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="font-bold text-gray-900">
                    ${((proveedor as any).totalCompras || 0).toLocaleString()}
                  </p>
                  <div className="flex items-center justify-end gap-1 mt-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="text-sm text-gray-600">{proveedor.calificacion}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabla de Proveedores */}
      <div className="card overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Lista de Proveedores</h3>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">
                Página {currentPage} de {totalPages}
              </span>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Proveedor
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contacto
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Categorías
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Productos
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Última Compra
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Calificación
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {paginatedProveedores.length > 0 ? (
                paginatedProveedores.map((proveedor) => (
                  <tr key={proveedor.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10 rounded-lg bg-blue-50 flex items-center justify-center">
                          <Building className="h-5 w-5 text-blue-600" />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{proveedor.nombre}</div>
                          <div className="text-sm text-gray-500">
                            <span className={`inline-block px-2 py-0.5 rounded-full text-xs ${getSupplierTypeColor((proveedor as Proveedor).tipoProveedor)}`}>
                              {(proveedor as Proveedor).tipoProveedor === 'primario' ? 'Primario' : 
                               (proveedor as Proveedor).tipoProveedor === 'secundario' ? 'Secundario' : 'Ocasional'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm text-gray-900">
                          <User className="w-4 h-4" />
                          {proveedor.contacto}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <Phone className="w-4 h-4" />
                          {proveedor.telefono}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {proveedor.categorias.slice(0, 2).map((cat, idx) => (
                          <span key={idx} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                            {cat}
                          </span>
                        ))}
                        {proveedor.categorias.length > 2 && (
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-200 text-gray-800">
                            +{proveedor.categorias.length - 2}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-center">
                        <span className="text-lg font-bold text-gray-900">
                          {proveedor.productosActivos}
                        </span>
                        <p className="text-xs text-gray-500">activos</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{proveedor.ultimaCompra}</div>
                      <div className="text-xs text-gray-500">
                        <DollarSign className="w-3 h-3 inline mr-1" />
                        ${((proveedor as any).totalCompras || 0).toLocaleString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className={`flex items-center gap-1 px-3 py-1 rounded-full ${getRatingColor(proveedor.calificacion)}`}>
                          <Star className="w-4 h-4" />
                          <span className="text-sm font-medium">{proveedor.calificacion}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleViewSupplier(proveedor)}
                          className="text-gray-400 hover:text-gray-600 p-1.5 rounded hover:bg-gray-100"
                          title="Ver detalles"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleEditSupplier(proveedor)}
                          className="text-blue-600 hover:text-blue-800 p-1.5 rounded hover:bg-blue-50"
                          title="Editar"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteSupplier(proveedor.id)}
                          className="text-red-600 hover:text-red-800 p-1.5 rounded hover:bg-red-50"
                          title="Eliminar"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <button
                          className="text-gray-400 hover:text-gray-600 p-1.5 rounded hover:bg-gray-100"
                          title="Más opciones"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center">
                    <Building className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                    <p className="text-gray-500">No se encontraron proveedores</p>
                    <p className="text-sm text-gray-400 mt-1">
                      Intenta ajustar los filtros o agrega un nuevo proveedor
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Paginación */}
        {totalPages > 1 && (
          <div className="px-6 py-4 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-700">
                Mostrando {(currentPage - 1) * itemsPerPage + 1} a{' '}
                {Math.min(currentPage * itemsPerPage, filteredProveedores.length)} de{' '}
                {filteredProveedores.length} proveedores
              </div>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-1 border border-gray-300 rounded-lg bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Anterior
                </button>
                
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum;
                  if (totalPages <= 5) {
                    pageNum = i + 1;
                  } else if (currentPage <= 3) {
                    pageNum = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i;
                  } else {
                    pageNum = currentPage - 2 + i;
                  }
                  
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`px-3 py-1 rounded-lg ${
                        currentPage === pageNum
                          ? 'bg-adr-primary text-white'
                          : 'border border-gray-300 bg-white hover:bg-gray-50'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
                
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1 border border-gray-300 rounded-lg bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Siguiente
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Acciones rápidas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button className="flex items-center justify-center gap-2 p-4 bg-blue-50 hover:bg-blue-100 rounded-lg border border-blue-200 transition-colors">
          <MessageSquare className="w-5 h-5 text-blue-600" />
          <span className="font-medium text-blue-900">Contactar Proveedores</span>
        </button>
        
        <button className="flex items-center justify-center gap-2 p-4 bg-amber-50 hover:bg-amber-100 rounded-lg border border-amber-200 transition-colors">
          <Calendar className="w-5 h-5 text-amber-600" />
          <span className="font-medium text-amber-900">Programar Evaluación</span>
        </button>
        
        <button className="flex items-center justify-center gap-2 p-4 bg-emerald-50 hover:bg-emerald-100 rounded-lg border border-emerald-200 transition-colors">
          <RefreshCw className="w-5 h-5 text-emerald-600" />
          <span className="font-medium text-emerald-900">Actualizar Contactos</span>
        </button>
      </div>

      {/* Modal de Detalles del Proveedor */}
      {showSupplierModal && selectedSupplier && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75" onClick={() => setShowSupplierModal(false)} />
            
            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full">
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div className="sm:flex sm:items-start">
                  <div className="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 sm:mx-0 sm:h-10 sm:w-10">
                    <Building className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">
                      {selectedSupplier.nombre}
                    </h3>
                    <div className="mt-2">
                      <p className="text-sm text-gray-500">
                        Información detallada del proveedor
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Contacto</label>
                      <p className="mt-1 text-sm text-gray-900">{selectedSupplier.contacto}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Teléfono</label>
                      <p className="mt-1 text-sm text-gray-900">{selectedSupplier.telefono}</p>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Email</label>
                    <p className="mt-1 text-sm text-gray-900">{selectedSupplier.email}</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Categorías</label>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {selectedSupplier.categorias.map((cat, idx) => (
                        <span key={idx} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          {cat}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Productos Activos</label>
                      <p className="mt-1 text-2xl font-bold text-gray-900">
                        {selectedSupplier.productosActivos}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Calificación</label>
                      <div className="mt-1 flex items-center gap-1">
                        <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                        <span className="text-lg font-bold text-gray-900">{selectedSupplier.calificacion}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button
                  type="button"
                  className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-adr-primary text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm"
                  onClick={() => setShowSupplierModal(false)}
                >
                  Cerrar
                </button>
                <button
                  type="button"
                  className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                  onClick={() => {
                    handleEditSupplier(selectedSupplier);
                    setShowSupplierModal(false);
                  }}
                >
                  Editar Proveedor
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Proveedores;
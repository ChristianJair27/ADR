// src/pages/Usuarios.tsx
import React, { useState, useMemo } from 'react';
import {
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Eye,
  User,
  Shield,
  CheckCircle,
  XCircle,
  MoreVertical,
  Download,
  ChevronDown,
  Mail,
  Phone,
  Calendar,
  Key,
  Users,
  RefreshCw,
  TrendingUp,
  UserPlus,
  Settings,
  Bell
} from 'lucide-react';
import { mockUsuarios } from '../data/mockData';

interface Usuario {
  id: string | number;
  nombre: string;
  email: string;
  rol: string;
  ultimoAcceso: string;
  estado: string;
  telefono?: string;
  departamento?: string;
  fechaRegistro?: string;
  avatar?: string;
}

const Usuarios = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [rolFilter, setRolFilter] = useState('todos');
  const [estadoFilter, setEstadoFilter] = useState('todos');
  const [selectedUser, setSelectedUser] = useState<Usuario | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);

  // Roles disponibles
  const roles = ['todos', 'Administrador', 'Supervisor', 'Almacén', 'Ventas', 'Visualizador', 'Soporte'];

  // Estadísticas simplificadas
  const stats = useMemo(() => {
    const total = mockUsuarios.length;
    const activos = mockUsuarios.filter(u => u.estado === 'Activo').length;
    return { total, activos };
  }, []);

  // Filtrar usuarios
  const filteredUsuarios = useMemo(() => {
    return mockUsuarios.filter(usuario => {
      const matchesSearch = 
        usuario.nombre.toLowerCase().includes(searchQuery.toLowerCase()) ||
        usuario.email.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesRol = rolFilter === 'todos' || usuario.rol === rolFilter;
      const matchesEstado = estadoFilter === 'todos' || usuario.estado === estadoFilter;
      
      return matchesSearch && matchesRol && matchesEstado;
    });
  }, [searchQuery, rolFilter, estadoFilter]);

  // Agrupar usuarios por rol
  const usuariosPorRol = useMemo(() => {
    const grupos: Record<string, Usuario[]> = {};
    filteredUsuarios.forEach(usuario => {
      if (!grupos[usuario.rol]) {
        grupos[usuario.rol] = [];
      }
      grupos[usuario.rol].push(usuario);
    });
    return grupos;
  }, [filteredUsuarios]);

  // Manejar acciones
  const handleQuickAction = (action: string, usuario: Usuario) => {
    switch(action) {
      case 'view':
        setSelectedUser(usuario);
        break;
      case 'edit':
        console.log('Editar:', usuario.nombre);
        break;
      case 'reset':
        console.log('Reset contraseña:', usuario.email);
        break;
    }
  };

  const getStatusColor = (estado: string) => {
    switch(estado) {
      case 'Activo': return 'bg-green-500';
      case 'Inactivo': return 'bg-gray-400';
      case 'Bloqueado': return 'bg-red-500';
      default: return 'bg-gray-300';
    }
  };

  const getRoleColor = (rol: string) => {
    switch (rol) {
      case 'Administrador': return 'bg-gradient-to-r from-red-500 to-red-600';
      case 'Supervisor': return 'bg-gradient-to-r from-blue-500 to-blue-600';
      case 'Almacén': return 'bg-gradient-to-r from-emerald-500 to-emerald-600';
      case 'Ventas': return 'bg-gradient-to-r from-purple-500 to-purple-600';
      case 'Visualizador': return 'bg-gradient-to-r from-amber-500 to-amber-600';
      default: return 'bg-gradient-to-r from-gray-500 to-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      {/* Encabezado minimalista */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <div className="p-2 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 text-white">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">Usuarios</h1>
              <p className="text-sm text-gray-600">{stats.total} usuarios en el sistema</p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <Filter className="w-4 h-4" />
            Filtros
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:opacity-90">
            <UserPlus className="w-4 h-4" />
            Nuevo
          </button>
        </div>
      </div>

      {/* Barra de búsqueda simple */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Buscar por nombre o email..."
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Filtros desplegables */}
      {showFilters && (
        <div className="p-4 border border-gray-200 rounded-lg space-y-4 animate-fadeIn">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Rol</label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                value={rolFilter}
                onChange={(e) => setRolFilter(e.target.value)}
              >
                {roles.map(rol => (
                  <option key={rol} value={rol}>
                    {rol === 'todos' ? 'Todos los roles' : rol}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Estado</label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                value={estadoFilter}
                onChange={(e) => setEstadoFilter(e.target.value)}
              >
                <option value="todos">Todos los estados</option>
                <option value="Activo">Activo</option>
                <option value="Inactivo">Inactivo</option>
                <option value="Bloqueado">Bloqueado</option>
              </select>
            </div>
          </div>
          
          <div className="flex justify-end">
            <button
              onClick={() => {
                setSearchQuery('');
                setRolFilter('todos');
                setEstadoFilter('todos');
              }}
              className="text-sm text-blue-600 hover:text-blue-800"
            >
              Limpiar filtros
            </button>
          </div>
        </div>
      )}

      {/* Contador y vista */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-600">
          {filteredUsuarios.length} {filteredUsuarios.length === 1 ? 'usuario encontrado' : 'usuarios encontrados'}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-blue-50 text-blue-600' : 'text-gray-500 hover:bg-gray-100'}`}
          >
            <div className="grid grid-cols-2 gap-1 w-6 h-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="border border-current rounded-sm" />
              ))}
            </div>
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-blue-50 text-blue-600' : 'text-gray-500 hover:bg-gray-100'}`}
          >
            <div className="space-y-1 w-6 h-6">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-1 w-full bg-current rounded-sm" />
              ))}
            </div>
          </button>
        </div>
      </div>

      {/* Vista Grid (Predeterminada) */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredUsuarios.map((usuario) => (
            <div
              key={usuario.id}
              className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow duration-200"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white ${getRoleColor(usuario.rol)}`}>
                    {usuario.nombre.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{usuario.nombre}</h3>
                    <p className="text-sm text-gray-600 truncate max-w-[120px]">{usuario.email}</p>
                  </div>
                </div>
                <div className="relative">
                  <button className="p-1 hover:bg-gray-100 rounded-lg">
                    <MoreVertical className="w-5 h-5 text-gray-500" />
                  </button>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">{usuario.rol}</span>
                  <div className="flex items-center gap-1">
                    <div className={`w-2 h-2 rounded-full ${getStatusColor(usuario.estado)}`} />
                    <span className="text-xs text-gray-600">{usuario.estado}</span>
                  </div>
                </div>
                
                {usuario.departamento && (
                  <p className="text-sm text-gray-600 truncate">{usuario.departamento}</p>
                )}
                
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <div className="text-xs text-gray-500">
                    Último acceso: {usuario.ultimoAcceso.split(' ')[0]}
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleQuickAction('view', usuario)}
                      className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg"
                      title="Ver detalles"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleQuickAction('edit', usuario)}
                      className="p-1.5 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg"
                      title="Editar"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Vista Lista */
        <div className="border border-gray-200 rounded-xl overflow-hidden">
          {filteredUsuarios.map((usuario) => (
            <div
              key={usuario.id}
              className="flex items-center justify-between p-4 border-b border-gray-200 last:border-b-0 hover:bg-gray-50"
            >
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white ${getRoleColor(usuario.rol)}`}>
                  {usuario.nombre.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium text-gray-900">{usuario.nombre}</h3>
                    <div className={`w-2 h-2 rounded-full ${getStatusColor(usuario.estado)}`} />
                  </div>
                  <p className="text-sm text-gray-600">{usuario.email}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <span className="block text-sm font-medium text-gray-900">{usuario.rol}</span>
                  <span className="text-xs text-gray-500">{usuario.ultimoAcceso.split(' ')[0]}</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleQuickAction('view', usuario)}
                    className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg"
                    title="Ver detalles"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleQuickAction('edit', usuario)}
                    className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg"
                    title="Editar"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Resumen por Rol - Solo cuando hay filtros activos */}
      {(rolFilter !== 'todos' || estadoFilter !== 'todos') && (
        <div className="mt-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Distribución por Rol</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(usuariosPorRol).map(([rol, usuarios]) => (
              <div key={rol} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg ${getRoleColor(rol)} flex items-center justify-center`}>
                      <Shield className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">{rol}</h4>
                      <p className="text-sm text-gray-600">{usuarios.length} usuarios</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  {usuarios.slice(0, 2).map(user => (
                    <div key={user.id} className="flex items-center justify-between text-sm">
                      <span className="text-gray-700">{user.nombre}</span>
                      <div className={`px-2 py-1 rounded-full text-xs ${user.estado === 'Activo' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                        {user.estado}
                      </div>
                    </div>
                  ))}
                  {usuarios.length > 2 && (
                    <div className="text-sm text-gray-500 pt-2 border-t border-gray-100">
                      +{usuarios.length - 2} más
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Estado vacío */}
      {filteredUsuarios.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <User className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No se encontraron usuarios</h3>
          <p className="text-gray-600 mb-6">
            {searchQuery || rolFilter !== 'todos' || estadoFilter !== 'todos'
              ? 'Intenta ajustar los filtros de búsqueda'
              : 'No hay usuarios registrados en el sistema'}
          </p>
          <button className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:opacity-90">
            <UserPlus className="w-4 h-4" />
            Agregar primer usuario
          </button>
        </div>
      )}

      {/* Quick Actions Bar */}
      <div className="fixed bottom-6 right-6 flex items-center gap-2">
        <button className="p-3 bg-white border border-gray-300 rounded-full shadow-lg hover:shadow-xl transition-shadow">
          <Download className="w-5 h-5 text-gray-700" />
        </button>
        <button className="p-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-full shadow-lg hover:shadow-xl transition-shadow">
          <Plus className="w-5 h-5" />
        </button>
      </div>

      {/* Estilos para animaciones */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Usuarios;
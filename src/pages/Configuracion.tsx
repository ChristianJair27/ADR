// src/pages/Configuracion.tsx
import { useState } from 'react';
import { 
  UserCircle, 
  Shield, 
  Bell, 
  Palette,
  LogOut,
  Key,
  Eye,
  EyeOff,
  Globe,
  Moon,
  Sun,
  Save,
  CheckCircle,
  Smartphone,
  Clock,
  Lock
} from 'lucide-react';

const Configuracion = () => {
  const [activeTab, setActiveTab] = useState('perfil');
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [formData, setFormData] = useState({
    nombre: 'Kister Admin',
    email: 'admin@adr-herramientas.com',
    telefono: '+1 234 567 8900',
    departamento: 'Administración',
  });

  const tabs = [
    { id: 'perfil', label: 'Perfil', icon: UserCircle },
    { id: 'seguridad', label: 'Seguridad', icon: Shield },
    { id: 'preferencias', label: 'Preferencias', icon: Palette },
    { id: 'notificaciones', label: 'Notificaciones', icon: Bell },
  ];

  const handleSave = () => {
    setIsSaving(true);
    // Simular guardado
    setTimeout(() => {
      setIsSaving(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }, 1000);
  };

  const handleLogout = () => {
    if (window.confirm('¿Estás seguro de cerrar sesión?')) {
      console.log('Sesión cerrada');
      // Aquí iría la lógica real de logout
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'perfil':
        return (
          <div className="space-y-6">
            <div className="flex flex-col items-center mb-8">
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center text-white text-2xl font-bold mb-4">
                  {formData.nombre.charAt(0)}
                </div>
                <button className="absolute bottom-4 right-0 bg-white p-2 rounded-full shadow-md hover:shadow-lg transition-shadow">
                  <Palette className="w-4 h-4 text-gray-600" />
                </button>
              </div>
              <h2 className="text-xl font-semibold text-gray-900">{formData.nombre}</h2>
              <p className="text-gray-600">Administrador</p>
            </div>

            <div className="space-y-4">
              {Object.entries(formData).map(([key, value]) => (
                <div key={key} className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 capitalize">
                    {key.replace(/([A-Z])/g, ' $1')}
                  </label>
                  <input
                    type="text"
                    value={value}
                    onChange={(e) => setFormData({ ...formData, [key]: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  />
                </div>
              ))}
            </div>
          </div>
        );

      case 'seguridad':
        return (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-6 h-6 text-blue-600" />
                <h3 className="text-lg font-semibold text-gray-900">Seguridad de la Cuenta</h3>
              </div>
              <p className="text-gray-600 mb-6">
                Protege tu cuenta con autenticación de dos factores y mantén tu contraseña actualizada.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-50 rounded-lg">
                    <Key className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Cambiar Contraseña</h4>
                    <p className="text-sm text-gray-600">Actualiza tu contraseña periódicamente</p>
                  </div>
                </div>
                <button className="text-blue-600 hover:text-blue-700 font-medium">
                  Cambiar
                </button>
              </div>

              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-50 rounded-lg">
                    <Lock className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Autenticación de Dos Factores</h4>
                    <p className="text-sm text-gray-600">Añade una capa extra de seguridad</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={twoFactor}
                    onChange={() => setTwoFactor(!twoFactor)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-green-500 transition-colors"></div>
                  <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-5"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-amber-50 rounded-lg">
                    <Clock className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Sesiones Activas</h4>
                    <p className="text-sm text-gray-600">Chrome • Windows • Ahora</p>
                  </div>
                </div>
                <button className="text-red-600 hover:text-red-700 font-medium">
                  Cerrar Sesiones
                </button>
              </div>
            </div>
          </div>
        );

      case 'preferencias':
        return (
          <div className="space-y-6">
            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gray-100 rounded-lg">
                    {darkMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Tema</h4>
                    <p className="text-sm text-gray-600">{darkMode ? 'Modo Oscuro' : 'Modo Claro'}</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={darkMode}
                    onChange={() => setDarkMode(!darkMode)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-blue-500 transition-colors"></div>
                  <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-5"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gray-100 rounded-lg">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Idioma</h4>
                    <p className="text-sm text-gray-600">Selecciona el idioma de la interfaz</p>
                  </div>
                </div>
                <select className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                  <option>Español</option>
                  <option>English</option>
                </select>
              </div>

              <div className="p-4 border border-gray-200 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-4">Densidad de Interfaz</h4>
                <div className="flex gap-2">
                  {['Compacta', 'Estándar', 'Comfortable'].map((density) => (
                    <button
                      key={density}
                      className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition ${
                        density === 'Estándar'
                          ? 'bg-blue-500 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {density}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 'notificaciones':
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              {[
                {
                  title: 'Notificaciones por Email',
                  description: 'Recibe actualizaciones importantes en tu correo',
                  enabled: notifications,
                  toggle: () => setNotifications(!notifications),
                  icon: Bell,
                },
                {
                  title: 'Alertas del Sistema',
                  description: 'Notificaciones importantes del sistema',
                  enabled: true,
                  toggle: () => {},
                  icon: Shield,
                },
                {
                  title: 'Recordatorios',
                  description: 'Recordatorios automáticos de tareas',
                  enabled: true,
                  toggle: () => {},
                  icon: Clock,
                },
                {
                  title: 'Notificaciones Push',
                  description: 'Alertas en tiempo real en tu dispositivo',
                  enabled: false,
                  toggle: () => {},
                  icon: Smartphone,
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gray-100 rounded-lg">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">{item.title}</h4>
                      <p className="text-sm text-gray-600">{item.description}</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={item.enabled}
                      onChange={item.toggle}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-green-500 transition-colors"></div>
                    <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-5"></div>
                  </label>
                </div>
              ))}
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-2">Frecuencia de Notificaciones</h4>
              <div className="flex gap-2">
                {['Inmediato', 'Diario', 'Semanal'].map((freq) => (
                  <button
                    key={freq}
                    className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition ${
                      freq === 'Inmediato'
                        ? 'bg-blue-500 text-white'
                        : 'bg-white text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {freq}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Configuración</h1>
          <p className="text-gray-600">Personaliza tu experiencia en el sistema</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:w-64">
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <nav className="space-y-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                        activeTab === tab.id
                          ? 'bg-blue-50 text-blue-600 font-medium'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </nav>

              <div className="mt-8 pt-6 border-t border-gray-200">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg font-medium transition"
                >
                  <LogOut className="w-5 h-5" />
                  Cerrar Sesión
                </button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="mt-6 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
              <h3 className="font-semibold mb-4">Tu Cuenta</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-blue-100">Rol:</span>
                  <span className="font-medium">Administrador</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-blue-100">Miembro desde:</span>
                  <span className="font-medium">Ene 2024</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-blue-100">Último acceso:</span>
                  <span className="font-medium">Hoy 19:15</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              {/* Tab Header */}
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">
                    {tabs.find(t => t.id === activeTab)?.label}
                  </h2>
                  <p className="text-gray-600">
                    {activeTab === 'perfil' && 'Actualiza tu información personal'}
                    {activeTab === 'seguridad' && 'Gestiona la seguridad de tu cuenta'}
                    {activeTab === 'preferencias' && 'Personaliza tu experiencia'}
                    {activeTab === 'notificaciones' && 'Controla tus preferencias de notificación'}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {saveSuccess && (
                    <div className="flex items-center gap-2 text-green-600 animate-fadeIn">
                      <CheckCircle className="w-5 h-5" />
                      <span className="text-sm">Guardado</span>
                    </div>
                  )}
                  <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition"
                  >
                    {isSaving ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Guardando...</span>
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4" />
                        <span>Guardar Cambios</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Tab Content */}
              <div className="animate-fadeIn">
                {renderContent()}
              </div>
            </div>

            {/* Quick Tips */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="w-4 h-4 text-blue-600" />
                  <h4 className="font-medium text-blue-900">Seguridad</h4>
                </div>
                <p className="text-sm text-blue-800">
                  Cambia tu contraseña cada 3 meses para mayor seguridad.
                </p>
              </div>
              
              <div className="bg-green-50 border border-green-100 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Bell className="w-4 h-4 text-green-600" />
                  <h4 className="font-medium text-green-900">Notificaciones</h4>
                </div>
                <p className="text-sm text-green-800">
                  Mantente informado con notificaciones importantes.
                </p>
              </div>
              
              <div className="bg-purple-50 border border-purple-100 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Palette className="w-4 h-4 text-purple-600" />
                  <h4 className="font-medium text-purple-900">Personalización</h4>
                </div>
                <p className="text-sm text-purple-800">
                  Ajusta la interfaz a tu preferencia para mejor experiencia.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Configuracion;
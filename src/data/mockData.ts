export const mockProducts = [
  { id: 1, nombre: 'Broca HSS 10mm', categoria: 'Herramientas de Corte', stock: 45, precio: 285.00, proveedor: 'Sandvik', industria: 'Automotriz', bajoStock: false },
  { id: 2, nombre: 'Fresa Carburo 12mm', categoria: 'Herramientas de Corte', stock: 12, precio: 1450.00, proveedor: 'Kennametal', industria: 'Aeroespacial', bajoStock: true },
  { id: 3, nombre: 'Mandril ER32', categoria: 'Portaherramientas', stock: 78, precio: 890.00, proveedor: 'Schunk', industria: 'General', bajoStock: false },
  { id: 4, nombre: 'Refrigerante Soluble 20L', categoria: 'Fluidos y Refrigerantes', stock: 8, precio: 1200.00, proveedor: 'Blaser', industria: 'Metal Mecánica', bajoStock: true },
  { id: 5, nombre: 'Tornillo de Banco 150mm', categoria: 'Sistemas de Sujeción', stock: 22, precio: 4500.00, proveedor: 'Röhm', industria: 'Oil & Gas', bajoStock: false },
  { id: 6, nombre: 'Manguera Periférica 10m', categoria: 'Periféricos', stock: 35, precio: 320.00, proveedor: 'Interno', industria: 'General', bajoStock: false },
  // Agrega más si quieres (10-20 items para demo)
];

export const mockCategoriesStock = [
  { name: 'Herramientas de Corte', stock: 57 },
  { name: 'Portaherramientas', stock: 78 },
  { name: 'Fluidos y Refrigerantes', stock: 8 },
  { name: 'Sistemas de Sujeción', stock: 22 },
  { name: 'Periféricos', stock: 35 },
];

export const mockMovements = [
  { id: 1, fecha: '2026-01-15', tipo: 'Entrada', producto: 'Broca HSS 10mm', cantidad: 20 },
  { id: 2, fecha: '2026-01-14', tipo: 'Salida', producto: 'Refrigerante Soluble 20L', cantidad: 5 },
  { id: 3, fecha: '2026-01-13', tipo: 'Entrada', producto: 'Mandril ER32', cantidad: 10 },
];


export const mockProveedores = [
  {
    id: 1,
    nombre: 'Sandvik Coromant',
    contacto: 'Juan Pérez',
    telefono: '+52 55 1234 5678',
    email: 'ventas@sandvik.com',
    categorias: ['Herramientas de Corte', 'Portaherramientas'],
    productosActivos: 48,
    ultimaCompra: '2026-01-10',
    calificacion: 4.8,
  },
  {
    id: 2,
    nombre: 'Kennametal',
    contacto: 'María López',
    telefono: '+52 81 9876 5432',
    email: 'contacto@kennametal.mx',
    categorias: ['Herramientas de Corte'],
    productosActivos: 32,
    ultimaCompra: '2026-01-05',
    calificacion: 4.6,
  },
  {
    id: 3,
    nombre: 'Blaser Swisslube',
    contacto: 'Carlos Ramírez',
    telefono: '+52 33 5678 9012',
    email: 'info@blaser.com.mx',
    categorias: ['Fluidos y Refrigerantes'],
    productosActivos: 15,
    ultimaCompra: '2025-12-20',
    calificacion: 4.9,
  },
  {
    id: 4,
    nombre: 'Schunk',
    contacto: 'Ana González',
    telefono: '+52 55 3456 7890',
    email: 'schunk@schunk.com',
    categorias: ['Portaherramientas', 'Sistemas de Sujeción'],
    productosActivos: 27,
    ultimaCompra: '2026-01-12',
    calificacion: 4.7,
  },
  {
    id: 5,
    nombre: 'Röhm',
    contacto: 'Luis Martínez',
    telefono: '+52 442 123 4567',
    email: 'rohm@rohm.com.mx',
    categorias: ['Sistemas de Sujeción'],
    productosActivos: 19,
    ultimaCompra: '2026-01-08',
    calificacion: 4.5,
  },
];


export const mockUsuarios = [
  {
    id: 1,
    nombre: 'Kister Admin',
    email: 'admin@adr-herramientas.com',
    rol: 'Administrador',
    ultimoAcceso: '2026-01-16 18:45',
    estado: 'Activo',
    fechaRegistro: '2025-11-10',
  },
  {
    id: 2,
    nombre: 'Ana López',
    email: 'ana.lopez@adr-herramientas.com',
    rol: 'Almacén',
    ultimoAcceso: '2026-01-15 14:30',
    estado: 'Activo',
    fechaRegistro: '2025-12-05',
  },
  {
    id: 3,
    nombre: 'Carlos Ramírez',
    email: 'carlos@adr-herramientas.com',
    rol: 'Ventas',
    ultimoAcceso: '2026-01-14 09:15',
    estado: 'Activo',
    fechaRegistro: '2025-11-20',
  },
  {
    id: 4,
    nombre: 'María González',
    email: 'maria@adr-herramientas.com',
    rol: 'Visualizador',
    ultimoAcceso: '2025-12-30 11:20',
    estado: 'Inactivo',
    fechaRegistro: '2025-10-15',
  },
  {
    id: 5,
    nombre: 'Luis Martínez',
    email: 'luis.martinez@adr-herramientas.com',
    rol: 'Administrador',
    ultimoAcceso: '2026-01-16 10:00',
    estado: 'Activo',
    fechaRegistro: '2025-11-01',
  },
];
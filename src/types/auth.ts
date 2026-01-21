// src/types/auth.ts
export interface Usuario {
  id: string | number;
  nombre: string;
  email: string;
  rol: string;
  ultimoAcceso: string;
  estado: 'Activo' | 'Inactivo' | 'Bloqueado';
  telefono?: string;
  departamento?: string;
  fechaRegistro?: string;
  permisos?: string[];
  avatar?: string;
  tipoContrato?: string;
  fechaIngreso?: string;
  supervisor?: string;
  ubicacion?: string;
}

// Ejemplo de mockData actualizado:
export const mockUsuarios: Usuario[] = [
  {
    id: 1,
    nombre: 'Carlos Rodríguez',
    email: 'carlos@adr-herramientas.com',
    rol: 'Administrador',
    ultimoAcceso: '2024-01-17',
    estado: 'Activo',
    telefono: '+56 9 1234 5678',
    departamento: 'Administración',
    fechaRegistro: '2023-01-15',
    permisos: ['all'],
    tipoContrato: 'Indefinido',
    fechaIngreso: '2023-01-15',
    supervisor: 'Gerencia',
    ubicacion: 'Santiago'
  },
  {
    id: 2,
    nombre: 'María González',
    email: 'maria@adr-herramientas.com',
    rol: 'Supervisor',
    ultimoAcceso: '2024-01-16',
    estado: 'Activo',
    telefono: '+56 9 8765 4321',
    departamento: 'Operaciones',
    fechaRegistro: '2023-03-20',
    permisos: ['view_reports', 'approve_movements', 'view_inventory'],
    tipoContrato: 'Indefinido',
    fechaIngreso: '2023-03-20',
    supervisor: 'Carlos Rodríguez',
    ubicacion: 'Santiago'
  },
  {
    id: 3,
    nombre: 'Juan Pérez',
    email: 'juan@adr-herramientas.com',
    rol: 'Almacén',
    ultimoAcceso: '2024-01-17',
    estado: 'Activo',
    telefono: '+56 9 5555 6666',
    departamento: 'Logística',
    fechaRegistro: '2023-05-10',
    permisos: ['manage_inventory', 'register_movements', 'generate_labels'],
    tipoContrato: 'Indefinido',
    fechaIngreso: '2023-05-10',
    supervisor: 'María González',
    ubicacion: 'Almacén Central'
  },
  // Agrega más usuarios según necesites
];
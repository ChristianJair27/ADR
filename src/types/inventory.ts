// src/types/inventory.ts
export interface Movement {
  id: string | number;
  fecha: string;
  tipo: 'Entrada' | 'Salida' | 'Ajuste';
  producto: string;
  cantidad: number;
  sku?: string;
  usuario?: string;
  comentario?: string;
}

export interface Product {
  id: string | number;
  nombre: string;
  sku: string;
  stock: number;
  precio?: number;
  categoria: string;
  proveedor?: string;
  minimoStock?: number;
}

export interface Category {
  id: string | number;
  name: string;
  stock: number;
  description?: string;
}

export interface Supplier {
  id: string | number;
  nombre: string;
  contacto: string;
  telefono: string;
  email: string;
  productos: string[];
}

// src/types/inventory.ts - Añade estos campos si no los tienes
export interface Product {
  id: string | number;
  nombre: string;
  sku: string;
  stock: number;
  precio?: number;
  categoria: string;
  proveedor?: string;
  industria?: string;
  descripcion?: string;
  ubicacion?: string;
  minimoStock?: number;
  fechaCreacion?: Date;
  fechaActualizacion?: Date;
}

// src/types/inventory.ts
export interface Proveedor {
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
  fechaRegistro?: Date;
  notas?: string;
}

// Ejemplo de mockData actualizado:
export const mockProveedores: Proveedor[] = [
  {
    id: 1,
    nombre: 'Herramientas Industriales S.A.',
    contacto: 'Juan Pérez',
    telefono: '+56 9 1234 5678',
    email: 'ventas@herramientasindustriales.cl',
    categorias: ['Herramientas Eléctricas', 'Herramientas Manuales'],
    productosActivos: 24,
    ultimaCompra: '2024-01-15',
    calificacion: 4.5,
    tipoProveedor: 'primario',
    totalCompras: 125000,
    plazoEntrega: '2-3 días',
    terminosPago: '30 días'
  },
  {
    id: 2,
    nombre: 'Distribuidora de Seguridad Ltda.',
    contacto: 'María González',
    telefono: '+56 9 8765 4321',
    email: 'contacto@seguridadtools.cl',
    categorias: ['Equipo de Seguridad'],
    productosActivos: 18,
    ultimaCompra: '2024-01-10',
    calificacion: 4.2,
    tipoProveedor: 'secundario',
    totalCompras: 85000,
    plazoEntrega: '3-5 días',
    terminosPago: '15 días'
  },
  // Agrega más proveedores según necesites
];
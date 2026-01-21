// src/components/dashboard/MovementTable.tsx
import React from 'react';
import { type Movement } from '../../types/inventory'; // Ruta corregida

interface MovementTableProps {
  movements: Movement[];
}

const MovementTable: React.FC<MovementTableProps> = ({ movements }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead>
          <tr className="bg-gray-50">
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Fecha y Hora
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Tipo
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Producto
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Cantidad
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Usuario
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-adr-gray uppercase tracking-wider">
              Comentario
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {movements.map((movement) => (
            <tr key={movement.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-medium text-gray-900">{movement.fecha}</div>
                <div className="text-sm text-gray-500">10:30 AM</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  movement.tipo === 'Entrada' 
                    ? 'bg-green-100 text-green-800'
                    : movement.tipo === 'Salida'
                    ? 'bg-red-100 text-red-800'
                    : 'bg-blue-100 text-blue-800'
                }`}>
                  {movement.tipo}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-medium text-gray-900">{movement.producto}</div>
                <div className="text-sm text-gray-500">SKU: {movement.sku || 'N/A'}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className={`text-sm font-bold ${
                  movement.tipo === 'Entrada' 
                    ? 'text-green-600' 
                    : movement.tipo === 'Salida'
                    ? 'text-red-600'
                    : 'text-blue-600'
                }`}>
                  {movement.tipo === 'Entrada' ? '+' : movement.tipo === 'Salida' ? '-' : '±'}{movement.cantidad}
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {movement.usuario || 'Sistema'}
              </td>
              <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">
                {movement.comentario || 'Sin comentarios'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MovementTable;
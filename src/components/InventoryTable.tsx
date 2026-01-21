// src/components/InventoryTable.tsx
import { useState } from 'react';
import { mockProducts } from '../data/mockData';
import { PencilIcon, TrashIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';

const InventoryTable = () => {
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const filteredProducts = mockProducts.filter(p =>
    p.nombre.toLowerCase().includes(search.toLowerCase()) ||
    p.categoria.toLowerCase().includes(search.toLowerCase())
  );

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-adr-gray/20 overflow-hidden">
      {/* Barra de búsqueda y acciones */}
      <div className="p-6 border-b border-adr-gray/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-adr-gray" />
          <input
            type="text"
            placeholder="Buscar por nombre o categoría..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-adr-gray rounded-lg focus:outline-none focus:border-adr-green focus:ring-2 focus:ring-adr-green/30 transition-all"
          />
        </div>
        <button className="bg-adr-green text-adr-black px-6 py-3 rounded-lg font-bold hover:bg-green-700 transition-all shadow-md flex items-center gap-2">
          <span>+ Agregar Producto</span>
        </button>
      </div>

      {/* Tabla */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-adr-gray/30">
          <thead className="bg-adr-green/10">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-medium text-adr-black uppercase tracking-wider">ID</th>
              <th className="px-6 py-4 text-left text-xs font-medium text-adr-black uppercase tracking-wider">Producto</th>
              <th className="px-6 py-4 text-left text-xs font-medium text-adr-black uppercase tracking-wider">Categoría</th>
              <th className="px-6 py-4 text-left text-xs font-medium text-adr-black uppercase tracking-wider">Stock</th>
              <th className="px-6 py-4 text-left text-xs font-medium text-adr-black uppercase tracking-wider">Precio</th>
              <th className="px-6 py-4 text-left text-xs font-medium text-adr-black uppercase tracking-wider">Proveedor</th>
              <th className="px-6 py-4 text-left text-xs font-medium text-adr-black uppercase tracking-wider">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-adr-gray/20 bg-white">
            {currentItems.map((product) => (
              <tr key={product.id} className="hover:bg-adr-gray/5 transition-colors duration-150">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-adr-gray">#{product.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-adr-black">{product.nombre}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-adr-black">{product.categoria}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold">
                  <span className={product.stock < 20 ? 'text-red-600' : 'text-adr-green'}>
                    {product.stock} uds
                  </span>
                  {product.stock < 20 && <span className="ml-2 text-xs text-red-500">(Bajo)</span>}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-adr-black">${product.precio.toFixed(2)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-adr-black">{product.proveedor}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm flex gap-3">
                  <button className="text-adr-green hover:text-green-700 transition">
                    <PencilIcon className="h-5 w-5" />
                  </button>
                  <button className="text-red-600 hover:text-red-800 transition">
                    <TrashIcon className="h-5 w-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Paginación */}
      <div className="px-6 py-4 flex items-center justify-between border-t border-adr-gray/20 bg-adr-gray/5">
        <p className="text-sm text-adr-gray">
          Mostrando {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, filteredProducts.length)} de {filteredProducts.length}
        </p>
        <div className="flex gap-2">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            className="px-4 py-2 bg-white border border-adr-gray rounded-lg disabled:opacity-50 hover:bg-adr-gray/10 transition"
          >
            Anterior
          </button>
          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(p => p + 1)}
            className="px-4 py-2 bg-white border border-adr-gray rounded-lg disabled:opacity-50 hover:bg-adr-gray/10 transition"
          >
            Siguiente
          </button>
        </div>
      </div>
    </div>
  );
};

export default InventoryTable;
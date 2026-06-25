import { useState, useMemo } from "react";
import {
  useProductos,
  useCreateProducto,
  useUpdateProducto,
  useDeleteProducto,
} from "../hooks/useProductos";
import { useCategoriasTree } from "../hooks/useCategorias";
import { useUnidadesMedida } from "../hooks/useUnidadesMedida";
import { getProductoCategorias } from "../api/productos";
import ProductoList from "../components/ProductoList";
import ProductoModal from "../components/ProductoModal";
import type { ProductoRead } from "../types/Producto";
import {
  useReactTable,
  getCoreRowModel,
  createColumnHelper,
} from "@tanstack/react-table";

const columnHelper = createColumnHelper<ProductoRead>();

function ProductsPage() {
  const { data: prodData, isLoading } = useProductos();
  const { data: treeData = [] } = useCategoriasTree();
  const { data: unidadesData = [] } = useUnidadesMedida();
  const createMutation = useCreateProducto();
  const updateMutation = useUpdateProducto();
  const deleteMutation = useDeleteProducto();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState<ProductoRead | null>(null);
  const [editingCategoriaIds, setEditingCategoriaIds] = useState<number[]>([]);
  const [error, setError] = useState<string | null>(null);

  const productos = prodData?.items ?? [];

  const openEdit = async (producto: ProductoRead) => {
    setEditing(producto);
    setIsModalOpen(true);
    try {
      const cats = await getProductoCategorias(producto.id);
      setEditingCategoriaIds(cats.map((c) => c.categoria_id));
    } catch {
      setEditingCategoriaIds([]);
    }
  };

  const columns = useMemo(
    () => [
      columnHelper.accessor("id", { header: "ID", size: 60 }),
      columnHelper.accessor("nombre", { header: "Nombre" }),
      columnHelper.accessor("precio_base", {
        header: "Precio Base",
        cell: (info) => `$${Number(info.getValue()).toFixed(2)}`,
      }),
      columnHelper.accessor("precio_actual", {
        header: "Precio Actual",
        cell: (info) => `$${Number(info.getValue()).toFixed(2)}`,
      }),
      columnHelper.accessor("stock_cantidad", { header: "Stock", size: 80 }),
      columnHelper.accessor("disponible", {
        header: "Disponible",
        cell: (info) => (info.getValue() ? "Si" : "No"),
      }),
      columnHelper.accessor("es_insumo", {
        header: "Insumo",
        cell: (info) => (info.getValue() ? "Si" : "No"),
      }),
      columnHelper.display({
        id: "acciones",
        header: "Acciones",
        cell: ({ row }) => (
          <div className="flex gap-2">
            <button
              onClick={() => openEdit(row.original)}
              className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 py-1 px-3 rounded"
            >
              Editar
            </button>
            <button
              onClick={() => {
                if (confirm("Eliminar?")) deleteMutation.mutate(row.original.id);
              }}
              className="text-sm bg-red-50 hover:bg-red-100 text-red-600 py-1 px-3 rounded"
            >
              Eliminar
            </button>
          </div>
        ),
      }),
    ],
    [deleteMutation],
  );

  const table = useReactTable({
    data: productos,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const handleSubmit = (data: Record<string, unknown>) => {
    setError(null);
    if (editing) {
      updateMutation.mutate(
        { id: editing.id, data },
        {
          onSuccess: () => {
            setIsModalOpen(false);
            setEditing(null);
            setEditingCategoriaIds([]);
          },
          onError: (err) => setError(err.message),
        },
      );
    } else {
      createMutation.mutate(data, {
        onSuccess: () => {
          setIsModalOpen(false);
          setEditing(null);
        },
        onError: (err) => setError(err.message),
      });
    }
  };

  const openCreate = () => {
    setEditing(null);
    setEditingCategoriaIds([]);
    setIsModalOpen(true);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Productos</h2>
          <p className="text-sm text-gray-500 mt-0.5">{productos.length} registros</p>
        </div>
        <button
          onClick={openCreate}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer shadow-sm"
        >
          + Nuevo Producto
        </button>
      </div>

      {error && (
        <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm flex justify-between">
          <span>{error}</span>
          <button onClick={() => setError(null)} className="text-red-500 font-bold">
            &times;
          </button>
        </div>
      )}

      <ProductoList table={table} isLoading={isLoading} totalItems={productos.length} />

      <ProductoModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditing(null);
          setEditingCategoriaIds([]);
        }}
        onSubmit={handleSubmit}
        initialData={editing}
        categoriasTree={treeData}
        unidadesMedida={unidadesData}
        initialCategoriaIds={editingCategoriaIds}
      />
    </div>
  );
}

export default ProductsPage;

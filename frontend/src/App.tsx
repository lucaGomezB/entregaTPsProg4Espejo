import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import CategoriaList from "./components/CategoriaList";
import CategoriaModal from "./components/CategoriaModal";
import ProductoList from "./components/ProductoList";
import ProductoModal from "./components/ProductoModal";
import type { Categoria, CategoriaFormData } from "./types/Categoria";
import type { Producto, ProductoFormData, ProductoCategoriaRel } from "./types/Producto";

const API_CATEGORIAS = "http://localhost:8000/categorias";
const API_PRODUCTOS = "http://localhost:8000/productos";
const API_PRODUCTO_CATEGORIA = "http://localhost:8000/productos-categorias";

type Tab = "categorias" | "productos";

function App() {
  const [activeTab, setActiveTab] = useState<Tab>("categorias");
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [productos, setProductos] = useState<Producto[]>([]);
  const [categoriasPorProducto, setCategoriasPorProducto] = useState<Record<number, Categoria[]>>({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategoria, setEditingCategoria] = useState<Categoria | undefined>(undefined);
  const [editingProducto, setEditingProducto] = useState<Producto | undefined>(undefined);
  const [editingProductoCategoryIds, setEditingProductoCategoryIds] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCategorias = async () => {
    const response = await fetch(`${API_CATEGORIAS}/?skip=0&limit=50`);
    if (!response.ok) throw new Error("Error al cargar categorias");
    const data: Categoria[] = await response.json();
    setCategorias(data);
    return data;
  };

  const fetchProductos = async () => {
    const response = await fetch(`${API_PRODUCTOS}/?skip=0&limit=50`);
    if (!response.ok) throw new Error("Error al cargar productos");
    const data: Producto[] = await response.json();
    setProductos(data);
    return data;
  };

  const fetchRelaciones = async (productosList: Producto[], categoriasList: Categoria[]) => {
    const mapa: Record<number, Categoria[]> = {};
    const catMap = new Map(categoriasList.map((c) => [c.id, c]));

    for (const p of productosList) {
      try {
        const response = await fetch(`${API_PRODUCTO_CATEGORIA}/producto/${p.id}`);
        if (response.ok) {
          const rels: ProductoCategoriaRel[] = await response.json();
          mapa[p.id] = rels
            .filter((r) => r.activo)
            .map((r) => catMap.get(r.categoria_id))
            .filter((c): c is Categoria => c !== undefined);
        }
      } catch {
        mapa[p.id] = [];
      }
    }
    setCategoriasPorProducto(mapa);
  };

  const loadInitialData = async () => {
    try {
      setError(null);
      const cats = await fetchCategorias();
      const prods = await fetchProductos();
      await fetchRelaciones(prods, cats);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInitialData();
  }, []);

  const refreshAfterTabSwitch = async (tab: Tab) => {
    try {
      setError(null);
      setLoading(true);
      if (tab === "categorias") {
        await fetchCategorias();
      } else {
        const prods = await fetchProductos();
        const cats = await fetchCategorias();
        await fetchRelaciones(prods, cats);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido");
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    refreshAfterTabSwitch(tab);
  };

  const handleCreateCategoria = async (data: CategoriaFormData) => {
    try {
      setError(null);
      const response = await fetch(`${API_CATEGORIAS}/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.detail || "Error al crear categoria");
      }
      await fetchCategorias();
      setIsModalOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido");
    }
  };

  const handleUpdateCategoria = async (data: CategoriaFormData) => {
    if (!editingCategoria) return;
    try {
      setError(null);
      const response = await fetch(`${API_CATEGORIAS}/${editingCategoria.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.detail || "Error al actualizar categoria");
      }
      await fetchCategorias();
      setIsModalOpen(false);
      setEditingCategoria(undefined);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido");
    }
  };

  const handleDeleteCategoria = async (id: number) => {
    try {
      setError(null);
      const response = await fetch(`${API_CATEGORIAS}/${id}/desactivar`, {
        method: "PUT",
      });
      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.detail || "Error al desactivar categoria");
      }
      await fetchCategorias();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido");
    }
  };

  const handleCreateProducto = async (data: ProductoFormData, categoriaIds: number[]) => {
    try {
      setError(null);
      const response = await fetch(`${API_PRODUCTOS}/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.detail || "Error al crear producto");
      }
      const creado: Producto = await response.json();

      for (const catId of categoriaIds) {
        await fetch(`${API_PRODUCTO_CATEGORIA}/`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ producto_id: creado.id, categoria_id: catId, activo: true }),
        });
      }

      const prods = await fetchProductos();
      await fetchRelaciones(prods, await fetchCategorias());
      setIsModalOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido");
    }
  };

  const handleUpdateProducto = async (data: ProductoFormData, categoriaIds: number[]) => {
    if (!editingProducto) return;
    try {
      setError(null);
      const response = await fetch(`${API_PRODUCTOS}/${editingProducto.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.detail || "Error al actualizar producto");
      }

      const existingResponse = await fetch(`${API_PRODUCTO_CATEGORIA}/producto/${editingProducto.id}`);
      const existingRels: ProductoCategoriaRel[] = existingResponse.ok ? await existingResponse.json() : [];
      const existingActiveIds = existingRels.filter((r) => r.activo).map((r) => r.categoria_id);

      const toRemove = existingActiveIds.filter((id) => !categoriaIds.includes(id));
      const toAdd = categoriaIds.filter((id) => !existingActiveIds.includes(id));

      for (const rel of existingRels) {
        if (toRemove.includes(rel.categoria_id)) {
          await fetch(`${API_PRODUCTO_CATEGORIA}/${rel.id}/desactivar`, { method: "PUT" });
        }
      }

      for (const catId of toAdd) {
        await fetch(`${API_PRODUCTO_CATEGORIA}/`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ producto_id: editingProducto.id, categoria_id: catId, activo: true }),
        });
      }

      const prods = await fetchProductos();
      await fetchRelaciones(prods, await fetchCategorias());
      setIsModalOpen(false);
      setEditingProducto(undefined);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido");
    }
  };

  const handleDeleteProducto = async (id: number) => {
    try {
      setError(null);
      const response = await fetch(`${API_PRODUCTOS}/${id}/desactivar`, {
        method: "PUT",
      });
      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.detail || "Error al desactivar producto");
      }
      const prods = await fetchProductos();
      await fetchRelaciones(prods, await fetchCategorias());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido");
    }
  };

  const openCategoriaCreate = () => {
    setEditingCategoria(undefined);
    setIsModalOpen(true);
  };

  const openCategoriaEdit = (categoria: Categoria) => {
    setEditingCategoria(categoria);
    setIsModalOpen(true);
  };

  const openProductoCreate = () => {
    setEditingProducto(undefined);
    setEditingProductoCategoryIds([]);
    setIsModalOpen(true);
  };

  const openProductoEdit = (producto: Producto) => {
    setEditingProducto(producto);
    const catIds = (categoriasPorProducto[producto.id] || []).map((c) => c.id);
    setEditingProductoCategoryIds(catIds);
    setIsModalOpen(true);
  };

  const handleCategoriaModalSubmit = (data: CategoriaFormData) => {
    if (editingCategoria) {
      handleUpdateCategoria(data);
    } else {
      handleCreateCategoria(data);
    }
  };

  const handleProductoModalSubmit = (data: ProductoFormData, categoriaIds: number[]) => {
    if (editingProducto) {
      handleUpdateProducto(data, categoriaIds);
    } else {
      handleCreateProducto(data, categoriaIds);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingCategoria(undefined);
    setEditingProducto(undefined);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar activeTab={activeTab} onTabChange={handleTabChange} />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            {activeTab === "categorias" ? "Categorias" : "Productos"}
          </h2>
          <button
            onClick={
              activeTab === "categorias" ? openCategoriaCreate : openProductoCreate
            }
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-medium transition-colors cursor-pointer"
          >
            + Nuevo{activeTab === "categorias" ? " Categoria" : " Producto"}
          </button>
        </div>

        {error && (
          <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded text-sm">
            {error}
            <button
              onClick={() => setError(null)}
              className="ml-2 text-red-500 hover:text-red-700 font-bold"
            >
              &times;
            </button>
          </div>
        )}

        {loading ? (
          <div className="text-center py-12 text-gray-500">Cargando...</div>
        ) : activeTab === "categorias" ? (
          <CategoriaList
            categorias={categorias}
            onEdit={openCategoriaEdit}
            onDelete={handleDeleteCategoria}
          />
        ) : (
          <ProductoList
            productos={productos}
            categoriasPorProducto={categoriasPorProducto}
            onEdit={openProductoEdit}
            onDelete={handleDeleteProducto}
          />
        )}

        {activeTab === "categorias" ? (
          <CategoriaModal
            isOpen={isModalOpen}
            onClose={closeModal}
            onSubmit={handleCategoriaModalSubmit}
            initialData={editingCategoria}
          />
        ) : (
          <ProductoModal
            isOpen={isModalOpen}
            onClose={closeModal}
            onSubmit={handleProductoModalSubmit}
            initialData={editingProducto}
            categoriasDisponibles={categorias}
            categoriasSeleccionadasIniciales={editingProductoCategoryIds}
          />
        )}
      </main>
    </div>
  );
}

export default App;

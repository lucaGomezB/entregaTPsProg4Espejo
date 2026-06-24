import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import CategoriasPage from "./components/CategoriasPage";
import ProductosPage from "./components/ProductosPage";
import type { CategoriaRead, CategoriaCreate, CategoriaUpdate, CategoriaTree } from "./types/Categoria";
import type {
  ProductoRead,
  ProductoCreate,
  ProductoUpdate,
  ProductoCategoriaRead,
} from "./types/Producto";
import type { IngredienteRead, IngredienteCreate, IngredienteUpdate } from "./types/Ingrediente";
import type {
  UnidadMedidaRead,
  UnidadMedidaCreate,
  UnidadMedidaUpdate,
} from "./types/UnidadMedida";
import type { PaginatedResponse } from "./types/PaginatedResponse";

const API = "http://localhost:8000";

type MainTab = "categorias" | "productos";
type ProductoSubTab = "productos" | "ingredientes" | "unidades";

function App() {
  const [activeTab, setActiveTab] = useState<MainTab>("categorias");
  const [productoSubTab, setProductoSubTab] = useState<ProductoSubTab>("productos");

  const [categorias, setCategorias] = useState<CategoriaRead[]>([]);
  const [categoriasTree, setCategoriasTree] = useState<CategoriaTree[]>([]);
  const [productos, setProductos] = useState<ProductoRead[]>([]);
  const [ingredientes, setIngredientes] = useState<IngredienteRead[]>([]);
  const [unidadesMedida, setUnidadesMedida] = useState<UnidadMedidaRead[]>([]);

  const [loadingCategorias, setLoadingCategorias] = useState(true);
  const [loadingProductos, setLoadingProductos] = useState(true);
  const [loadingIngredientes, setLoadingIngredientes] = useState(true);
  const [loadingUnidades, setLoadingUnidades] = useState(true);

  const [error, setError] = useState<string | null>(null);

  const [isCategoriaModalOpen, setIsCategoriaModalOpen] = useState(false);
  const [isProductoModalOpen, setIsProductoModalOpen] = useState(false);
  const [isIngredienteModalOpen, setIsIngredienteModalOpen] = useState(false);
  const [isUnidadMedidaModalOpen, setIsUnidadMedidaModalOpen] = useState(false);

  const [editingCategoria, setEditingCategoria] = useState<CategoriaRead | null>(null);
  const [editingProducto, setEditingProducto] = useState<ProductoRead | null>(null);
  const [editingIngrediente, setEditingIngrediente] = useState<IngredienteRead | null>(null);
  const [editingUnidadMedida, setEditingUnidadMedida] = useState<UnidadMedidaRead | null>(null);

  const [editingProductoCategoriaIds, setEditingProductoCategoriaIds] = useState<number[]>([]);

  // --- Fetch helpers ---

  const handleError = (err: unknown) => {
    setError(err instanceof Error ? err.message : "Error desconocido");
  };

  const fetchCategorias = async () => {
    try {
      const [listRes, treeRes] = await Promise.all([
        fetch(`${API}/categorias/?skip=0&limit=1000`),
        fetch(`${API}/categorias/tree`),
      ]);
      if (listRes.ok) {
        const data: PaginatedResponse<CategoriaRead> = await listRes.json();
        setCategorias(data.items);
      }
      if (treeRes.ok) {
        const data: CategoriaTree[] = await treeRes.json();
        setCategoriasTree(data);
      }
    } catch (err) {
      handleError(err);
    } finally {
      setLoadingCategorias(false);
    }
  };

  const fetchProductos = async () => {
    try {
      const res = await fetch(`${API}/productos/?skip=0&limit=1000`);
      if (res.ok) {
        const data: PaginatedResponse<ProductoRead> = await res.json();
        setProductos(data.items);
      }
    } catch (err) {
      handleError(err);
    } finally {
      setLoadingProductos(false);
    }
  };

  const fetchIngredientes = async () => {
    try {
      const res = await fetch(`${API}/ingredientes/?skip=0&limit=1000`);
      if (res.ok) {
        const data: PaginatedResponse<IngredienteRead> = await res.json();
        setIngredientes(data.items);
      }
    } catch (err) {
      handleError(err);
    } finally {
      setLoadingIngredientes(false);
    }
  };

  const fetchUnidadesMedida = async () => {
    try {
      const res = await fetch(`${API}/unidades-medida/`);
      if (res.ok) {
        const data: UnidadMedidaRead[] = await res.json();
        setUnidadesMedida(data);
      }
    } catch (err) {
      handleError(err);
    } finally {
      setLoadingUnidades(false);
    }
  };

  // Initial data load
  useEffect(() => {
    fetchCategorias();
    fetchProductos();
    fetchIngredientes();
    fetchUnidadesMedida();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // --- Categoria CRUD ---

  const handleCreateCategoria = async (data: CategoriaCreate | CategoriaUpdate) => {
    try {
      setError(null);
      const res = await fetch(`${API}/categorias/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.detail || "Error al crear categoria");
      }
      await fetchCategorias();
      setIsCategoriaModalOpen(false);
      setEditingCategoria(null);
    } catch (err) {
      handleError(err);
    }
  };

  const handleUpdateCategoria = async (data: CategoriaCreate | CategoriaUpdate) => {
    if (!editingCategoria) return;
    try {
      setError(null);
      const res = await fetch(`${API}/categorias/${editingCategoria.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.detail || "Error al actualizar categoria");
      }
      await fetchCategorias();
      setIsCategoriaModalOpen(false);
      setEditingCategoria(null);
    } catch (err) {
      handleError(err);
    }
  };

  const handleDeleteCategoria = async (id: number) => {
    try {
      setError(null);
      const res = await fetch(`${API}/categorias/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.detail || "Error al eliminar categoria");
      }
      await fetchCategorias();
    } catch (err) {
      handleError(err);
    }
  };

  const handleCategoriaModalSubmit = (data: CategoriaCreate | CategoriaUpdate) => {
    if (editingCategoria) {
      handleUpdateCategoria(data);
    } else {
      handleCreateCategoria(data);
    }
  };

  // --- Producto CRUD ---

  const fetchProductoCategorias = async (productoId: number): Promise<number[]> => {
    try {
      const res = await fetch(`${API}/productos/${productoId}/categorias`);
      if (res.ok) {
        const data: ProductoCategoriaRead[] = await res.json();
        return data.map((c) => c.categoria_id);
      }
    } catch {
      /* ignore */
    }
    return [];
  };

  const handleCreateProducto = async (data: ProductoCreate | ProductoUpdate) => {
    try {
      setError(null);
      const res = await fetch(`${API}/productos/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.detail || "Error al crear producto");
      }
      await fetchProductos();
      setIsProductoModalOpen(false);
      setEditingProducto(null);
    } catch (err) {
      handleError(err);
    }
  };

  const handleUpdateProducto = async (data: ProductoCreate | ProductoUpdate) => {
    if (!editingProducto) return;
    try {
      setError(null);
      const res = await fetch(`${API}/productos/${editingProducto.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.detail || "Error al actualizar producto");
      }
      await fetchProductos();
      setIsProductoModalOpen(false);
      setEditingProducto(null);
    } catch (err) {
      handleError(err);
    }
  };

  const handleDeleteProducto = async (id: number) => {
    try {
      setError(null);
      const res = await fetch(`${API}/productos/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.detail || "Error al eliminar producto");
      }
      await fetchProductos();
    } catch (err) {
      handleError(err);
    }
  };

  const handleProductoModalSubmit = (data: ProductoCreate | ProductoUpdate) => {
    if (editingProducto) {
      handleUpdateProducto(data);
    } else {
      handleCreateProducto(data);
    }
  };

  // --- Ingrediente CRUD ---

  const handleCreateIngrediente = async (data: IngredienteCreate | IngredienteUpdate) => {
    try {
      setError(null);
      const res = await fetch(`${API}/ingredientes/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.detail || "Error al crear ingrediente");
      }
      await fetchIngredientes();
      setIsIngredienteModalOpen(false);
      setEditingIngrediente(null);
    } catch (err) {
      handleError(err);
    }
  };

  const handleUpdateIngrediente = async (data: IngredienteCreate | IngredienteUpdate) => {
    if (!editingIngrediente) return;
    try {
      setError(null);
      const res = await fetch(`${API}/ingredientes/${editingIngrediente.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.detail || "Error al actualizar ingrediente");
      }
      await fetchIngredientes();
      setIsIngredienteModalOpen(false);
      setEditingIngrediente(null);
    } catch (err) {
      handleError(err);
    }
  };

  const handleDeleteIngrediente = async (id: number) => {
    try {
      setError(null);
      const res = await fetch(`${API}/ingredientes/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.detail || "Error al eliminar ingrediente");
      }
      await fetchIngredientes();
    } catch (err) {
      handleError(err);
    }
  };

  const handleIngredienteModalSubmit = (data: IngredienteCreate | IngredienteUpdate) => {
    if (editingIngrediente) {
      handleUpdateIngrediente(data);
    } else {
      handleCreateIngrediente(data);
    }
  };

  // --- UnidadMedida CRUD ---

  const handleCreateUnidadMedida = async (data: UnidadMedidaCreate | UnidadMedidaUpdate) => {
    try {
      setError(null);
      const res = await fetch(`${API}/unidades-medida/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.detail || "Error al crear unidad de medida");
      }
      await fetchUnidadesMedida();
      setIsUnidadMedidaModalOpen(false);
      setEditingUnidadMedida(null);
    } catch (err) {
      handleError(err);
    }
  };

  const handleUpdateUnidadMedida = async (data: UnidadMedidaCreate | UnidadMedidaUpdate) => {
    if (!editingUnidadMedida) return;
    try {
      setError(null);
      const res = await fetch(`${API}/unidades-medida/${editingUnidadMedida.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.detail || "Error al actualizar unidad de medida");
      }
      await fetchUnidadesMedida();
      setIsUnidadMedidaModalOpen(false);
      setEditingUnidadMedida(null);
    } catch (err) {
      handleError(err);
    }
  };

  const handleDeleteUnidadMedida = async (id: number) => {
    try {
      setError(null);
      const res = await fetch(`${API}/unidades-medida/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.detail || "Error al eliminar unidad de medida");
      }
      await fetchUnidadesMedida();
    } catch (err) {
      handleError(err);
    }
  };

  const handleUnidadMedidaModalSubmit = (data: UnidadMedidaCreate | UnidadMedidaUpdate) => {
    if (editingUnidadMedida) {
      handleUpdateUnidadMedida(data);
    } else {
      handleCreateUnidadMedida(data);
    }
  };

  // --- Modal open helpers ---

  const openCategoriaCreate = () => {
    setEditingCategoria(null);
    setIsCategoriaModalOpen(true);
  };

  const openCategoriaEdit = (categoria: CategoriaRead) => {
    setEditingCategoria(categoria);
    setIsCategoriaModalOpen(true);
  };

  const openProductoCreate = () => {
    setEditingProducto(null);
    setEditingProductoCategoriaIds([]);
    setIsProductoModalOpen(true);
  };

  const openProductoEdit = async (producto: ProductoRead) => {
    setEditingProducto(producto);
    setIsProductoModalOpen(true);
    const catIds = await fetchProductoCategorias(producto.id);
    setEditingProductoCategoriaIds(catIds);
  };

  const openIngredienteCreate = () => {
    setEditingIngrediente(null);
    setIsIngredienteModalOpen(true);
  };

  const openIngredienteEdit = (ingrediente: IngredienteRead) => {
    setEditingIngrediente(ingrediente);
    setIsIngredienteModalOpen(true);
  };

  const openUnidadMedidaCreate = () => {
    setEditingUnidadMedida(null);
    setIsUnidadMedidaModalOpen(true);
  };

  const openUnidadMedidaEdit = (unidad: UnidadMedidaRead) => {
    setEditingUnidadMedida(unidad);
    setIsUnidadMedidaModalOpen(true);
  };

  // --- Modal close helpers ---

  const closeCategoriaModal = () => {
    setIsCategoriaModalOpen(false);
    setEditingCategoria(null);
  };

  const closeProductoModal = () => {
    setIsProductoModalOpen(false);
    setEditingProducto(null);
    setEditingProductoCategoriaIds([]);
  };

  const closeIngredienteModal = () => {
    setIsIngredienteModalOpen(false);
    setEditingIngrediente(null);
  };

  const closeUnidadMedidaModal = () => {
    setIsUnidadMedidaModalOpen(false);
    setEditingUnidadMedida(null);
  };

  // --- Render ---

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {activeTab === "categorias" ? (
          <CategoriasPage
            categorias={categorias}
            categoriasTree={categoriasTree}
            loading={loadingCategorias}
            error={error}
            isModalOpen={isCategoriaModalOpen}
            editingCategoria={editingCategoria}
            onNew={openCategoriaCreate}
            onEdit={openCategoriaEdit}
            onDelete={handleDeleteCategoria}
            onCloseModal={closeCategoriaModal}
            onSubmitModal={handleCategoriaModalSubmit}
            onDismissError={() => setError(null)}
          />
        ) : (
          <ProductosPage
            subTab={productoSubTab}
            onSubTabChange={setProductoSubTab}
            productos={productos}
            ingredientes={ingredientes}
            unidadesMedida={unidadesMedida}
            categorias={categorias}
            categoriasTree={categoriasTree}
            loadingProductos={loadingProductos}
            loadingIngredientes={loadingIngredientes}
            loadingUnidades={loadingUnidades}
            error={error}
            isProductoModalOpen={isProductoModalOpen}
            isIngredienteModalOpen={isIngredienteModalOpen}
            isUnidadMedidaModalOpen={isUnidadMedidaModalOpen}
            editingProducto={editingProducto}
            editingIngrediente={editingIngrediente}
            editingUnidadMedida={editingUnidadMedida}
            editingProductoCategoriaIds={editingProductoCategoriaIds}
            onNewProducto={openProductoCreate}
            onEditProducto={openProductoEdit}
            onDeleteProducto={handleDeleteProducto}
            onCloseProductoModal={closeProductoModal}
            onSubmitProductoModal={handleProductoModalSubmit}
            onNewIngrediente={openIngredienteCreate}
            onEditIngrediente={openIngredienteEdit}
            onDeleteIngrediente={handleDeleteIngrediente}
            onCloseIngredienteModal={closeIngredienteModal}
            onSubmitIngredienteModal={handleIngredienteModalSubmit}
            onNewUnidadMedida={openUnidadMedidaCreate}
            onEditUnidadMedida={openUnidadMedidaEdit}
            onDeleteUnidadMedida={handleDeleteUnidadMedida}
            onCloseUnidadMedidaModal={closeUnidadMedidaModal}
            onSubmitUnidadMedidaModal={handleUnidadMedidaModalSubmit}
            onDismissError={() => setError(null)}
          />
        )}
      </main>
    </div>
  );
}

export default App;

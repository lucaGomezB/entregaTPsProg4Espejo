import ProductoList from "./ProductoList";
import ProductoModal from "./ProductoModal";
import IngredienteList from "./IngredienteList";
import IngredienteModal from "./IngredienteModal";
import UnidadMedidaList from "./UnidadMedidaList";
import UnidadMedidaModal from "./UnidadMedidaModal";
import type { CategoriaRead, CategoriaTree } from "../types/Categoria";
import type { ProductoRead, ProductoCreate, ProductoUpdate } from "../types/Producto";
import type { IngredienteRead, IngredienteCreate, IngredienteUpdate } from "../types/Ingrediente";
import type { UnidadMedidaRead, UnidadMedidaCreate, UnidadMedidaUpdate } from "../types/UnidadMedida";

type ProductoSubTab = "productos" | "ingredientes" | "unidades";

interface ProductosPageProps {
  subTab: ProductoSubTab;
  onSubTabChange: (tab: ProductoSubTab) => void;

  productos: ProductoRead[];
  ingredientes: IngredienteRead[];
  unidadesMedida: UnidadMedidaRead[];
  categorias: CategoriaRead[];
  categoriasTree: CategoriaTree[];

  loadingProductos: boolean;
  loadingIngredientes: boolean;
  loadingUnidades: boolean;
  error: string | null;

  isProductoModalOpen: boolean;
  isIngredienteModalOpen: boolean;
  isUnidadMedidaModalOpen: boolean;
  editingProducto: ProductoRead | null;
  editingIngrediente: IngredienteRead | null;
  editingUnidadMedida: UnidadMedidaRead | null;
  editingProductoCategoriaIds: number[];

  onNewProducto: () => void;
  onEditProducto: (producto: ProductoRead) => void;
  onDeleteProducto: (id: number) => void;
  onCloseProductoModal: () => void;
  onSubmitProductoModal: (data: ProductoCreate | ProductoUpdate) => void;

  onNewIngrediente: () => void;
  onEditIngrediente: (ingrediente: IngredienteRead) => void;
  onDeleteIngrediente: (id: number) => void;
  onCloseIngredienteModal: () => void;
  onSubmitIngredienteModal: (data: IngredienteCreate | IngredienteUpdate) => void;

  onNewUnidadMedida: () => void;
  onEditUnidadMedida: (unidad: UnidadMedidaRead) => void;
  onDeleteUnidadMedida: (id: number) => void;
  onCloseUnidadMedidaModal: () => void;
  onSubmitUnidadMedidaModal: (data: UnidadMedidaCreate | UnidadMedidaUpdate) => void;

  onDismissError: () => void;
}

function ProductosPage({
  subTab,
  onSubTabChange,
  productos,
  ingredientes,
  unidadesMedida,
  categorias,
  categoriasTree,
  loadingProductos,
  loadingIngredientes,
  loadingUnidades,
  error,
  isProductoModalOpen,
  isIngredienteModalOpen,
  isUnidadMedidaModalOpen,
  editingProducto,
  editingIngrediente,
  editingUnidadMedida,
  editingProductoCategoriaIds,
  onNewProducto,
  onEditProducto,
  onDeleteProducto,
  onCloseProductoModal,
  onSubmitProductoModal,
  onNewIngrediente,
  onEditIngrediente,
  onDeleteIngrediente,
  onCloseIngredienteModal,
  onSubmitIngredienteModal,
  onNewUnidadMedida,
  onEditUnidadMedida,
  onDeleteUnidadMedida,
  onCloseUnidadMedidaModal,
  onSubmitUnidadMedidaModal,
  onDismissError,
}: ProductosPageProps) {
  const subTabs: { key: ProductoSubTab; label: string }[] = [
    { key: "productos", label: "Productos" },
    { key: "ingredientes", label: "Ingredientes" },
    { key: "unidades", label: "Unidades de Medida" },
  ];

  const getCurrentAddLabel = () => {
    if (subTab === "productos") return "+ Nuevo Producto";
    if (subTab === "ingredientes") return "+ Nuevo Ingrediente";
    return "+ Nueva Unidad";
  };

  const getCurrentAddHandler = () => {
    if (subTab === "productos") return onNewProducto;
    if (subTab === "ingredientes") return onNewIngrediente;
    return onNewUnidadMedida;
  };

  const getCurrentListTitle = () => {
    if (subTab === "productos") return "Productos";
    if (subTab === "ingredientes") return "Ingredientes";
    return "Unidades de Medida";
  };

  const getCurrentCount = () => {
    if (subTab === "productos") return productos.length;
    if (subTab === "ingredientes") return ingredientes.length;
    return unidadesMedida.length;
  };

  const isLoading = () => {
    if (subTab === "productos") return loadingProductos;
    if (subTab === "ingredientes") return loadingIngredientes;
    return loadingUnidades;
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">{getCurrentListTitle()}</h2>
          <p className="text-sm text-gray-500 mt-0.5">
            {getCurrentCount()} registros
          </p>
        </div>
        <button
          onClick={getCurrentAddHandler()}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer shadow-sm"
        >
          {getCurrentAddLabel()}
        </button>
      </div>

      <div className="flex gap-1 bg-gray-100 rounded-lg p-1 mb-6 w-fit">
        {subTabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => onSubTabChange(tab.key)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer ${
              subTab === tab.key
                ? "bg-white text-indigo-700 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {error && (
        <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm flex items-center justify-between">
          <span>{error}</span>
          <button
            onClick={onDismissError}
            className="text-red-500 hover:text-red-700 font-bold ml-3 cursor-pointer"
          >
            &times;
          </button>
        </div>
      )}

      {isLoading() ? (
        <div className="text-center py-16 text-gray-400">
          Cargando {getCurrentListTitle().toLowerCase()}...
        </div>
      ) : (
        <>
          {subTab === "productos" && (
            <ProductoList
              productos={productos}
              onEdit={onEditProducto}
              onDelete={onDeleteProducto}
            />
          )}
          {subTab === "ingredientes" && (
            <IngredienteList
              ingredientes={ingredientes}
              onEdit={onEditIngrediente}
              onDelete={onDeleteIngrediente}
            />
          )}
          {subTab === "unidades" && (
            <UnidadMedidaList
              unidades={unidadesMedida}
              onEdit={onEditUnidadMedida}
              onDelete={onDeleteUnidadMedida}
            />
          )}
        </>
      )}

      <ProductoModal
        isOpen={isProductoModalOpen}
        onClose={onCloseProductoModal}
        onSubmit={onSubmitProductoModal}
        initialData={editingProducto}
        categorias={categorias}
        categoriasTree={categoriasTree}
        unidadesMedida={unidadesMedida}
        initialCategoriaIds={editingProductoCategoriaIds}
      />

      <IngredienteModal
        isOpen={isIngredienteModalOpen}
        onClose={onCloseIngredienteModal}
        onSubmit={onSubmitIngredienteModal}
        initialData={editingIngrediente}
        unidadesMedida={unidadesMedida}
      />

      <UnidadMedidaModal
        isOpen={isUnidadMedidaModalOpen}
        onClose={onCloseUnidadMedidaModal}
        onSubmit={onSubmitUnidadMedidaModal}
        initialData={editingUnidadMedida}
      />
    </div>
  );
}

export default ProductosPage;

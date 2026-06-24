import CategoriaList from "./CategoriaList";
import CategoriaModal from "./CategoriaModal";
import type { CategoriaRead, CategoriaCreate, CategoriaUpdate, CategoriaTree } from "../types/Categoria";

interface CategoriasPageProps {
  categorias: CategoriaRead[];
  categoriasTree: CategoriaTree[];
  loading: boolean;
  error: string | null;
  isModalOpen: boolean;
  editingCategoria: CategoriaRead | null;
  onNew: () => void;
  onEdit: (categoria: CategoriaRead) => void;
  onDelete: (id: number) => void;
  onCloseModal: () => void;
  onSubmitModal: (data: CategoriaCreate | CategoriaUpdate) => void;
  onDismissError: () => void;
}

function CategoriasPage({
  categorias,
  categoriasTree,
  loading,
  error,
  isModalOpen,
  editingCategoria,
  onNew,
  onEdit,
  onDelete,
  onCloseModal,
  onSubmitModal,
  onDismissError,
}: CategoriasPageProps) {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Categorias</h2>
          <p className="text-sm text-gray-500 mt-0.5">
            {categorias.length} categoria(s) registrada(s)
          </p>
        </div>
        <button
          onClick={onNew}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer shadow-sm"
        >
          + Nueva Categoria
        </button>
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

      {loading ? (
        <div className="text-center py-16 text-gray-400">Cargando categorias...</div>
      ) : (
        <CategoriaList
          categorias={categorias}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      )}

      <CategoriaModal
        isOpen={isModalOpen}
        onClose={onCloseModal}
        onSubmit={onSubmitModal}
        initialData={editingCategoria}
        categorias={categoriasTree}
      />
    </div>
  );
}

export default CategoriasPage;

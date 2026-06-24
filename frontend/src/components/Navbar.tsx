interface NavbarProps {
  activeTab: "categorias" | "productos";
  onTabChange: (tab: "categorias" | "productos") => void;
}

function Navbar({ activeTab, onTabChange }: NavbarProps) {
  return (
    <nav className="bg-gray-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        <h1 className="text-lg font-semibold tracking-tight text-gray-100">
          Catalogo de Productos
        </h1>
        <div className="flex gap-1 bg-gray-800 rounded-lg p-1">
          <button
            onClick={() => onTabChange("categorias")}
            className={`px-5 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer ${
              activeTab === "categorias"
                ? "bg-indigo-600 text-white shadow"
                : "text-gray-400 hover:text-white hover:bg-gray-700"
            }`}
          >
            Categorias
          </button>
          <button
            onClick={() => onTabChange("productos")}
            className={`px-5 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer ${
              activeTab === "productos"
                ? "bg-indigo-600 text-white shadow"
                : "text-gray-400 hover:text-white hover:bg-gray-700"
            }`}
          >
            Productos
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

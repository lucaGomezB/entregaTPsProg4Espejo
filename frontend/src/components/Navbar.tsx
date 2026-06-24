type Tab = "categorias" | "productos";

interface NavbarProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

function Navbar({ activeTab, onTabChange }: NavbarProps) {
  return (
    <nav className="bg-gray-800 text-white p-4 shadow-md">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <h1 className="text-xl font-bold tracking-tight">Gestion</h1>
        <div className="flex gap-1 bg-gray-700 rounded-lg p-1">
          <button
            onClick={() => onTabChange("categorias")}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors cursor-pointer ${
              activeTab === "categorias"
                ? "bg-blue-600 text-white"
                : "text-gray-300 hover:text-white"
            }`}
          >
            Categorias
          </button>
          <button
            onClick={() => onTabChange("productos")}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors cursor-pointer ${
              activeTab === "productos"
                ? "bg-blue-600 text-white"
                : "text-gray-300 hover:text-white"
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

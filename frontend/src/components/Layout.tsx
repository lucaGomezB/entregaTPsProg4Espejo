import { Outlet, NavLink } from "react-router-dom";

const navItems = [
  { to: "/categorias", label: "Categorias" },
  { to: "/productos", label: "Productos" },
  { to: "/ingredientes", label: "Ingredientes" },
  { to: "/pedidos", label: "Pedidos" },
];

function Layout() {
  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-gray-900 text-white shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
          <h1 className="text-lg font-semibold tracking-tight text-gray-100">
            Catalogo de Productos
          </h1>
          <div className="flex gap-1 bg-gray-800 rounded-lg p-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end
                className={({ isActive }) =>
                  `px-5 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-indigo-600 text-white shadow"
                      : "text-gray-400 hover:text-white hover:bg-gray-700"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;

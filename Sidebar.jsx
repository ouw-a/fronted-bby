import { Link } from "react-router-dom";
import { FiPlus, FiSearch, FiBookOpen } from "react-icons/fi";

export default function Sidebar() {
  return (
    <div className="bg-[#202123] w-60 fixed h-full flex flex-col border-r border-gray-700">
      <h2 className="text-xl font-bold p-4 border-b border-gray-700">📚 Biblioteca</h2>
      <nav className="flex-1 px-4 py-6 space-y-4">
        <Link to="/nuevo" className="flex items-center gap-2 hover:bg-[#343541] p-2 rounded">
          <FiPlus /> Nuevo libro
        </Link>
        <Link to="/buscar" className="flex items-center gap-2 hover:bg-[#343541] p-2 rounded">
          <FiSearch /> Buscar libros
        </Link>
        <Link to="/biblioteca" className="flex items-center gap-2 hover:bg-[#343541] p-2 rounded">
          <FiBookOpen /> Biblioteca
        </Link>
      </nav>
      <div className="p-4 border-t border-gray-700 text-sm text-gray-400">
        © 2025 Mi App
      </div>
    </div>
  );
}

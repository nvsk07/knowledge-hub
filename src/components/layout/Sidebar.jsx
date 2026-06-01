import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, FileText, Bookmark, Code, Hash } from 'lucide-react';

const Sidebar = ({ isOpen }) => {
  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: Home },
    { name: 'All Notes', path: '/notes', icon: FileText },
    { name: 'Bookmarks', path: '/bookmarks', icon: Bookmark },
    { name: 'Snippets', path: '/snippets', icon: Code },
  ];

  const categories = ['React', 'DBMS', 'AI', 'Interview Prep', 'Personal'];

  return (
    <aside className={`fixed inset-y-0 left-0 z-20 w-64 bg-white dark:bg-[#1e1e1e] border-r border-gray-200 dark:border-gray-800 transition-transform duration-300 ease-in-out transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0`}>
      <div className="flex flex-col h-full py-6 px-4">
        <div className="space-y-1">
          <p className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Menu</p>
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800/50'
                }`
              }
            >
              <item.icon className="w-5 h-5 mr-3 flex-shrink-0" />
              {item.name}
            </NavLink>
          ))}
        </div>

        <div className="mt-8 space-y-1">
          <p className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Categories</p>
          {categories.map((cat) => (
            <NavLink
              key={cat}
              to={`/notes?category=${encodeURIComponent(cat)}`}
              className={({ isActive }) =>
                `flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800/50`
              }
            >
              <Hash className="w-4 h-4 mr-3 flex-shrink-0 text-gray-400" />
              {cat}
            </NavLink>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;

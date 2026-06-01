import React, { useState, useEffect } from 'react';
import { getNotes } from '../utils/notesStore';
import { getCurrentUser } from '../utils/auth';
import StatsCard from '../components/dashboard/StatsCard';
import { FileText, Pin, Hash, Clock, ArrowRight, Code, Bookmark } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [notes, setNotes] = useState([]);
  const user = getCurrentUser();

  useEffect(() => {
    setNotes(getNotes());
  }, []);

  const totalNotes = notes.length;
  const pinnedNotes = notes.filter(n => n.isPinned).length;
  const uniqueCategories = new Set(notes.map(n => n.category)).size;
  const recentNotes = [...notes].sort((a, b) => b.updatedAt - a.updatedAt).slice(0, 4);

  const getIcon = (type) => {
    switch (type) {
      case 'snippet': return Code;
      case 'bookmark': return Bookmark;
      default: return FileText;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Welcome back, {user?.username} 👋
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Here's what's happening in your knowledge hub today.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard 
          title="Total Items" 
          value={totalNotes} 
          icon={FileText} 
          colorClass="bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
        />
        <StatsCard 
          title="Pinned Items" 
          value={pinnedNotes} 
          icon={Pin} 
          colorClass="bg-orange-50 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400"
        />
        <StatsCard 
          title="Categories" 
          value={uniqueCategories} 
          icon={Hash} 
          colorClass="bg-purple-50 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400"
        />
        <StatsCard 
          title="Recent Activity" 
          value={<Clock className="w-6 h-6 mt-1" />} 
          icon={Clock} 
          colorClass="bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400"
        />
      </div>

      <div className="bg-white dark:bg-[#1e1e1e] rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">Recent Activity</h2>
          <Link to="/notes" className="text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 flex items-center group">
            View all
            <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="space-y-4">
          {recentNotes.length === 0 ? (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              No activity yet. Start by creating a new item!
            </div>
          ) : (
            recentNotes.map(note => {
              const ItemIcon = getIcon(note.type);
              return (
                <div key={note.id} className="flex items-start p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors border border-transparent hover:border-gray-100 dark:hover:border-gray-700">
                  <div className={`p-2 rounded-lg mr-4 ${
                    note.type === 'bookmark' ? 'bg-pink-50 text-pink-600 dark:bg-pink-900/30 dark:text-pink-400' :
                    note.type === 'snippet' ? 'bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400' :
                    'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400'
                  }`}>
                    <ItemIcon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white truncate">{note.title}</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {note.category} • {new Date(note.updatedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

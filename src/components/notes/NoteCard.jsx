import React from 'react';
import { Pin, Trash2, Edit, Code, Bookmark, FileText } from 'lucide-react';

const NoteCard = ({ note, onEdit, onDelete, onPin }) => {
  const getIcon = () => {
    switch (note.type) {
      case 'snippet': return <Code className="w-4 h-4" />;
      case 'bookmark': return <Bookmark className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const getTypeColor = () => {
    switch (note.type) {
      case 'snippet': return 'text-amber-600 bg-amber-50 dark:bg-amber-900/30 dark:text-amber-400';
      case 'bookmark': return 'text-pink-600 bg-pink-50 dark:bg-pink-900/30 dark:text-pink-400';
      default: return 'text-indigo-600 bg-indigo-50 dark:bg-indigo-900/30 dark:text-indigo-400';
    }
  };

  return (
    <div className="group bg-white dark:bg-[#1e1e1e] rounded-xl border border-gray-100 dark:border-gray-800 p-5 shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden flex flex-col h-full">
      {note.isPinned && (
        <div className="absolute top-0 right-0 w-12 h-12 overflow-hidden">
          <div className="absolute top-0 right-0 w-16 h-16 bg-orange-100 dark:bg-orange-900/30 rotate-45 translate-x-8 -translate-y-8 flex items-end justify-center pb-1">
            <Pin className="w-3 h-3 text-orange-600 dark:text-orange-400 -rotate-45 mb-1" />
          </div>
        </div>
      )}

      <div className="flex justify-between items-start mb-3">
        <div className={`px-2.5 py-1 rounded-md flex items-center gap-1.5 text-xs font-medium w-max ${getTypeColor()}`}>
          {getIcon()}
          <span className="capitalize">{note.type}</span>
        </div>
        
        <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
          <button onClick={() => onPin(note.id)} className={`p-1.5 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 ${note.isPinned ? 'text-orange-500' : 'text-gray-400'}`}>
            <Pin className="w-4 h-4" />
          </button>
          <button onClick={() => onEdit(note)} className="p-1.5 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-indigo-500 transition-colors">
            <Edit className="w-4 h-4" />
          </button>
          <button onClick={() => onDelete(note.id)} className="p-1.5 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-red-500 transition-colors">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2 pr-6">
        {note.title}
      </h3>

      <div className="flex-1 mb-4 text-gray-600 dark:text-gray-300 text-sm">
        {note.type === 'snippet' ? (
          <pre className="bg-gray-50 dark:bg-[#121212] p-3 rounded-lg overflow-x-auto text-xs font-mono border border-gray-100 dark:border-gray-800 h-24">
            <code>{note.content}</code>
          </pre>
        ) : note.type === 'bookmark' ? (
          <a href={note.content} target="_blank" rel="noopener noreferrer" className="text-indigo-500 hover:underline break-all line-clamp-3">
            {note.content}
          </a>
        ) : (
          <p className="line-clamp-4 whitespace-pre-wrap">{note.content}</p>
        )}
      </div>

      <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-800">
        <span className="text-xs font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
          {note.category}
        </span>
        <span className="text-xs text-gray-400">
          {new Date(note.updatedAt).toLocaleDateString()}
        </span>
      </div>
    </div>
  );
};

export default NoteCard;

import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getNotes, addNote, updateNote, deleteNote, togglePin } from '../utils/notesStore';
import NoteCard from '../components/notes/NoteCard';
import NotesList from '../components/notes/NotesList';
import NoteForm from '../components/notes/NoteForm';
import SearchBar from '../components/search/SearchBar';
import { Plus } from 'lucide-react';

const Notes = ({ filterType }) => {
  const [notes, setNotes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const location = useLocation();

  useEffect(() => {
    setNotes(getNotes());
  }, []);

  const handleSave = (noteData) => {
    if (noteData.id) {
      updateNote(noteData.id, noteData);
    } else {
      addNote(noteData);
    }
    setNotes(getNotes());
    setIsFormOpen(false);
    setEditingNote(null);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      deleteNote(id);
      setNotes(getNotes());
    }
  };

  const handlePin = (id) => {
    togglePin(id);
    setNotes(getNotes());
  };

  const openEdit = (note) => {
    setEditingNote(note);
    setIsFormOpen(true);
  };

  const openNew = () => {
    setEditingNote(null);
    setIsFormOpen(true);
  };

  const queryParams = new URLSearchParams(location.search);
  const categoryFilter = queryParams.get('category');

  const filteredNotes = notes.filter(note => {
    const matchesSearch =
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesType = filterType ? note.type === filterType : true;
    const matchesCategory = categoryFilter ? note.category === categoryFilter : true;

    return matchesSearch && matchesType && matchesCategory;
  });

  const sortedNotes = [...filteredNotes].sort((a, b) => {
    if (a.isPinned === b.isPinned) {
      return b.updatedAt - a.updatedAt;
    }
    return a.isPinned ? -1 : 1;
  });

  const getPageTitle = () => {
    if (categoryFilter) return `${categoryFilter} Notes`;
    if (filterType === 'bookmark') return 'Bookmarks';
    if (filterType === 'snippet') return 'Code Snippets';
    return 'All Notes';
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{getPageTitle()}</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            {filteredNotes.length} item{filteredNotes.length !== 1 ? 's' : ''} found
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
          <button
            onClick={openNew}
            className="flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white p-2.5 rounded-xl transition-colors shrink-0 shadow-sm"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>

      {sortedNotes.length > 0 ? (
        <NotesList
          notes={sortedNotes}
          onEdit={openEdit}
          onDelete={handleDelete}
          onPin={handlePin}
        />
      ) : (
        <div className="text-center py-20 bg-white dark:bg-[#1e1e1e] rounded-2xl border border-gray-100 dark:border-gray-800 border-dashed">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <Plus className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No items found</h3>
          <p className="text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
            {searchQuery
              ? "We couldn't find anything matching your search. Try adjusting your keywords."
              : "Get started by creating a new note, bookmark, or snippet."}
          </p>
          {!searchQuery && (
            <button
              onClick={openNew}
              className="mt-6 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors inline-flex items-center"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create New
            </button>
          )}
        </div>
      )}

      {isFormOpen && (
        <NoteForm
          note={editingNote}
          onSave={handleSave}
          onClose={() => {
            setIsFormOpen(false);
            setEditingNote(null);
          }}
        />
      )}
    </div>
  );
};

export default Notes;

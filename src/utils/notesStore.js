import { saveToStorage, getFromStorage } from './localStorage';
import { getCurrentUser } from './auth';

const getNotesKey = () => {
  const user = getCurrentUser();
  return user ? `pkh_notes_${user.id}` : 'pkh_notes_default';
};

const getDummyData = () => [
  {
    id: '1',
    title: 'React Hooks Deep Dive',
    content: 'useState for local state.\nuseEffect for side effects.\nuseContext for global state without prop drilling.\nRules of Hooks: Only call Hooks at the top level. Only call Hooks from React function components.',
    category: 'React',
    type: 'note',
    isPinned: true,
    createdAt: Date.now() - 86400000 * 2,
    updatedAt: Date.now() - 86400000 * 2
  },
  {
    id: '2',
    title: 'SQL JOIN Types',
    content: 'SELECT *\nFROM TableA A\nINNER JOIN TableB B ON A.Key = B.Key;\n\n-- LEFT JOIN: All A, matched B\n-- RIGHT JOIN: All B, matched A\n-- FULL OUTER: All A and B',
    category: 'DBMS',
    type: 'snippet',
    isPinned: false,
    createdAt: Date.now() - 86400000,
    updatedAt: Date.now() - 86400000
  },
  {
    id: '3',
    title: 'Machine Learning Crash Course',
    content: 'https://developers.google.com/machine-learning/crash-course',
    category: 'AI',
    type: 'bookmark',
    isPinned: true,
    createdAt: Date.now() - 3600000 * 5,
    updatedAt: Date.now() - 3600000 * 5
  },
  {
    id: '4',
    title: 'Common Interview Questions',
    content: '- Tell me about yourself.\n- What are your weaknesses?\n- Describe a challenging project.\n- Where do you see yourself in 5 years?',
    category: 'Interview Prep',
    type: 'note',
    isPinned: false,
    createdAt: Date.now() - 3600000 * 2,
    updatedAt: Date.now() - 3600000 * 2
  },
  {
    id: '5',
    title: 'Grocery List',
    content: '- Milk\n- Eggs\n- Bread\n- Apples\n- Coffee',
    category: 'Personal',
    type: 'note',
    isPinned: false,
    createdAt: Date.now() - 1800000,
    updatedAt: Date.now() - 1800000
  }
];

export const getNotes = () => {
  const key = getNotesKey();
  let notes = getFromStorage(key);
  if (!notes) {
    notes = getDummyData();
    saveToStorage(key, notes);
  }
  return notes;
};

export const saveNotes = (notes) => {
  saveToStorage(getNotesKey(), notes);
};

export const addNote = (note) => {
  const notes = getNotes();
  const newNote = {
    ...note,
    id: Date.now().toString(),
    createdAt: Date.now(),
    updatedAt: Date.now()
  };
  saveNotes([newNote, ...notes]);
  return newNote;
};

export const updateNote = (id, updates) => {
  const notes = getNotes();
  const index = notes.findIndex(n => n.id === id);
  if (index !== -1) {
    notes[index] = { ...notes[index], ...updates, updatedAt: Date.now() };
    saveNotes(notes);
    return notes[index];
  }
  return null;
};

export const deleteNote = (id) => {
  const notes = getNotes();
  saveNotes(notes.filter(n => n.id !== id));
};

export const togglePin = (id) => {
  const notes = getNotes();
  const note = notes.find(n => n.id === id);
  if (note) {
    return updateNote(id, { isPinned: !note.isPinned });
  }
};

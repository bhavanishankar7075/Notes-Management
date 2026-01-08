import { useEffect, useState } from "react";
import { Search, Plus } from "lucide-react";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";
import Loader from "./components/Loader";
import EmptyState from "./components/EmptyState";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [showForm, setShowForm] = useState(false);

  // Load notes from localStorage on mount
  useEffect(() => {
    const loadNotes = () => {
      const savedNotes = localStorage.getItem("notes");
      if (savedNotes) {
        setNotes(JSON.parse(savedNotes));
      }
      setTimeout(() => setLoading(false), 1000);
    };
    
    loadNotes();
  }, []);

  // Save notes to localStorage whenever they change
  useEffect(() => {
    if (!loading) {
      localStorage.setItem("notes", JSON.stringify(notes));
    }
  }, [notes, loading]);

  const addNote = (note) => {
    const newNote = {
      ...note,
      id: Date.now(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setNotes([newNote, ...notes]);
    setShowForm(false);
  };

  const updateNote = (id, updatedNote) => {
    setNotes(
      notes.map((note) =>
        note.id === id
          ? { ...updatedNote, updatedAt: new Date().toISOString() }
          : note
      )
    );
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) return <Loader />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold text-gray-800">
              📝 My Notes
            </h1>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">
                {notes.length} {notes.length === 1 ? "note" : "notes"}
              </span>
              <button
                onClick={() => setShowForm(!showForm)}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
              >
                <Plus size={20} />
                New Note
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={20}
            />
            <input
              type="text"
              placeholder="Search notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>
        </div>

        {/* Note Form */}
        {showForm && (
          <NoteForm
            addNote={addNote}
            onCancel={() => setShowForm(false)}
          />
        )}

        {/* Notes List */}
        {filteredNotes.length === 0 ? (
          <EmptyState hasNotes={notes.length > 0} searchQuery={searchQuery} />
        ) : (
          <NoteList notes={filteredNotes} deleteNote={deleteNote} updateNote={updateNote} />
        )}
      </div>
    </div>
  );
}
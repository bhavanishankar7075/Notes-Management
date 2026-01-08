import { useState } from "react";
import { Save, X } from "lucide-react";

export default function NoteForm({ addNote, onCancel }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [error, setError] = useState("");

  const submitHandler = () => {
    if (!title.trim()) {
      setError("Title is required");
      return;
    }
    if (title.length > 100) {
      setError("Title must be less than 100 characters");
      return;
    }

    addNote({ title: title.trim(), desc: desc.trim() });
    setTitle("");
    setDesc("");
    setError("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submitHandler();
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border-2 border-blue-200">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">
        Create New Note
      </h2>
      <div>
        <div className="mb-4">
          <input
            type="text"
            placeholder="Note title..."
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setError("");
            }}
            onKeyPress={handleKeyPress}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            autoFocus
          />
          {error && (
            <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
              <span>⚠️</span> {error}
            </p>
          )}
        </div>
        <div className="mb-4">
          <textarea
            placeholder="Note description (optional)..."
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            rows={4}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none transition-all"
          />
        </div>
        <div className="flex gap-3">
          <button
            onClick={submitHandler}
            disabled={!title.trim()}
            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
          >
            <Save size={20} />
            Save Note
          </button>
          <button
            onClick={onCancel}
            className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
          >
            <X size={20} />
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

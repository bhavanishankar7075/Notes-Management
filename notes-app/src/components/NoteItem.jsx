import { useState } from "react";
import {
  Edit2,
  Trash2,
  Save,
  Calendar,
  Clock,
  AlertTriangle,
} from "lucide-react";

export default function NoteItem({ note, deleteNote, updateNote }) {
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editTitle, setEditTitle] = useState(note.title);
  const [editDesc, setEditDesc] = useState(note.desc);

  const handleUpdate = () => {
    if (!editTitle.trim()) return;
    updateNote(note.id, {
      ...note,
      title: editTitle.trim(),
      desc: editDesc.trim(),
    });
    setIsEditing(false);
  };

  const confirmDelete = () => {
    deleteNote(note.id);
    setShowDeleteModal(false);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (isEditing) {
    return (
      <div className="bg-white rounded-xl shadow-md p-5 border-2 border-blue-300">
        <input
          type="text"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          className="w-full px-3 py-2 border border-gray-200 rounded-lg mb-3 font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <textarea
          value={editDesc}
          onChange={(e) => setEditDesc(e.target.value)}
          rows={3}
          className="w-full px-3 py-2 border border-gray-200 rounded-lg mb-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <div className="flex gap-2">
          <button
            onClick={handleUpdate}
            className="flex-1 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2 transition-colors"
          >
            <Save size={16} />
            Save
          </button>
          <button
            onClick={() => setIsEditing(false)}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 animate-[scale-in_0.2s_ease-out]">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-red-100 p-3 rounded-full">
                <AlertTriangle className="text-red-600" size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-800">Delete Note?</h3>
            </div>

            <p className="text-gray-600 mb-2">
              Are you sure you want to delete this note?
            </p>
            <p className="text-sm text-gray-500 mb-6">
              <strong>"{note.title}"</strong> will be permanently deleted. This
              action cannot be undone.
            </p>

            <div className="flex gap-3">
              <button
                onClick={confirmDelete}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white px-4 py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
              >
                <Trash2 size={18} />
                Delete
              </button>
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-3 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Note Card */}
      <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-5 border border-gray-100">
        <div className="flex justify-between items-start mb-3">
          <h2 className="text-lg font-semibold text-gray-800 flex-1 pr-2">
            {note.title}
          </h2>
          <div className="flex gap-2">
            <button
              onClick={() => setIsEditing(true)}
              className="text-blue-500 hover:bg-blue-50 p-2 rounded-lg transition-colors"
              title="Edit note"
            >
              <Edit2 size={18} />
            </button>
            <button
              onClick={() => setShowDeleteModal(true)}
              className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors"
              title="Delete note"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>

        {note.desc && (
          <p className="text-gray-600 mb-3 whitespace-pre-wrap">{note.desc}</p>
        )}

        <div className="flex flex-wrap gap-3 text-xs text-gray-500 pt-3 border-t border-gray-100">
          <div className="flex items-center gap-1">
            <Calendar size={14} />
            {formatDate(note.createdAt)}
          </div>
          <div className="flex items-center gap-1">
            <Clock size={14} />
            {formatTime(note.createdAt)}
          </div>
          {note.updatedAt !== note.createdAt && (
            <span className="text-blue-500">• Edited</span>
          )}
        </div>
      </div>
    </>
  );
}

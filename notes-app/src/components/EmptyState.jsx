export default function EmptyState({ hasNotes, searchQuery }) {
  if (searchQuery && hasNotes) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
        <div className="text-6xl mb-4">🔍</div>
        <h3 className="text-xl font-semibold text-gray-800 mb-2">
          No notes found
        </h3>
        <p className="text-gray-500">Try searching with different keywords</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
      <div className="text-6xl mb-4">📝</div>
      <h3 className="text-xl font-semibold text-gray-800 mb-2">No notes yet</h3>
      <p className="text-gray-500 mb-6">
        Create your first note to get started!
      </p>
      <div className="inline-block bg-blue-50 px-4 py-2 rounded-lg text-sm text-blue-600">
        💡 Tip: Click "New Note" button above
      </div>
    </div>
  );
}

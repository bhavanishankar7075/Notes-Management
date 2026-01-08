import NoteItem from "./NoteItem";

export default function NoteList({ notes, deleteNote, updateNote }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {notes.map((note) => (
        <NoteItem
          key={note.id}
          note={note}
          deleteNote={deleteNote}
          updateNote={updateNote}
        />
      ))}
    </div>
  );
}
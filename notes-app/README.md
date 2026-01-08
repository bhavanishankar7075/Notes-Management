#  React Notes Management App

This project is a simple Notes Management Application built using React.js as part of the Codetikii Frontend Assessment. The app demonstrates clean component architecture, effective state management using React hooks, and proper UI state handling including loading, empty, and error states.

---

##  How to Run the Project

```bash
npm install
npm run dev
```

---

##  Component Breakdown

| Component  | Description                                                                      |
| ---------- | -------------------------------------------------------------------------------- |
| App        | Root component that stores all notes, controls state flow, and manages search   |
| NoteForm   | Handles note creation with input validation and keyboard support                |
| NoteList   | Displays the list of all notes in a responsive grid layout                      |
| NoteItem   | Displays individual note with edit, delete, and timestamp features              |
| Loader     | Shows loading indicator on initial render with spinner animation                |
| EmptyState | Shown when there are no notes available or no search results found              |

---

##  State Flow Explanation

All application state is managed inside the `App` component using `useState`.

The `addNote` function is passed to `NoteForm` to create new notes with timestamps.

The `deleteNote` function is passed to `NoteItem` through `NoteList` to remove notes.

The `updateNote` function is passed to `NoteItem` through `NoteList` to edit existing notes.

A loading state is simulated using `useEffect` to display the Loader for 1 second on initial load.

Notes are automatically persisted to `localStorage` and loaded on app initialization using `useEffect`.

---

##  Additional Features Implemented

- **Persistent Storage**: Notes are saved to localStorage and persist across browser sessions
- **Edit Functionality**: Users can edit existing notes inline with a dedicated edit mode
- **Search Feature**: Real-time search filter to find notes by title or description
- **Timestamps**: Each note displays creation date, time, and edit status
- **Confirmation Dialog**: Delete confirmation to prevent accidental data loss
- **Responsive Design**: Mobile-friendly grid layout that adapts to screen size
- **Enhanced UI/UX**: Modern gradient background, shadows, hover effects, and icons
- **Keyboard Support**: Press Enter to submit notes quickly
- **Note Counter**: Displays total number of notes in the header
- **Empty State Variants**: Different messages for no notes vs. no search results

---

##  Technologies Used

- **React.js** - Component-based UI library
- **React Hooks** - useState, useEffect for state management
- **Tailwind CSS** - Utility-first CSS framework for styling
- **Lucide React** - Modern icon library
- **LocalStorage API** - Browser storage for data persistence

---

##  Project Structure

```
src/
├── App.jsx                    # Main component with state and localStorage logic
└── components/
    ├── NoteForm.jsx          # Form component with validation
    ├── NoteList.jsx          # List wrapper with grid layout
    ├── NoteItem.jsx          # Individual note card with edit/delete
    ├── Loader.jsx            # Loading spinner component
    └── EmptyState.jsx        # Empty state with conditional messages
```

---

##  Key Learnings

This project demonstrates:
- Proper component composition and separation of concerns
- Effective use of React Hooks for state and side effects
- Props drilling and callback function patterns
- Conditional rendering for different UI states
- Browser storage integration with React
- Form validation and user input handling
- Responsive design principles with Tailwind CSS

---

##  Developer

**Bhavani Shankar**  
Frontend Development Intern Assessment - Codetikii
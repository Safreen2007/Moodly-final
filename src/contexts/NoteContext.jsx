import React, { createContext, useContext, useState } from 'react';

const NoteContext = createContext();
export const useNote = () => useContext(NoteContext);

export const NoteProvider = ({ children }) => {
  const [note, setNoteState] = useState(() => {
    return localStorage.getItem('personalNote') || '';
  });
  const [hasSetNote, setHasSetNoteState] = useState(() => {
    return localStorage.getItem('hasSetNote') === 'true';
  });

  const saveNote = (newNote) => {
    setNoteState(newNote);
    localStorage.setItem('personalNote', newNote);
    setHasSetNoteState(true);
    localStorage.setItem('hasSetNote', 'true');
  };

  return (
    <NoteContext.Provider value={{ note, hasSetNote, saveNote }}>
      {children}
    </NoteContext.Provider>
  );
};

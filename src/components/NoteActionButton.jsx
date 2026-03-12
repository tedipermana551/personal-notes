/* eslint-disable linebreak-style */
import React from 'react';

function NoteActionButton({ variant, onClick }) {
  return (
    <button
      className={`note-item__${variant}-button`}
      data-testid={`note-item-${variant}-button`}
      type="button"
      onClick={onClick}
    >
      {variant}
    </button>
  );
}

export default NoteActionButton;
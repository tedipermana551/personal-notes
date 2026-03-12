/* eslint-disable linebreak-style */
import React from 'react';

function NoteItemBody({ title, date, content }) {
  return (
    <div className="note-item__body" data-testid="note-item-body">
      <h3 className="note-item__title" data-testid="note-item-title">
        {title}
      </h3>
      <p className="note-item__date" data-testid="note-item-date">
        {date}
      </p>
      <p className="note-item__body" data-testid="note-item-body">
        {content}
      </p>
    </div>
  );
}

export default NoteItemBody;

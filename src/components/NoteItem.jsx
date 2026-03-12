import React from 'react';
import { showFormattedDate } from '../utils';
import NoteActionButton from './NoteActionButton';
import NoteItemBody from './NoteItemBody';
import HighlightedText from './HighlightedText';

function NoteItem({ note, onDelete, onArchive, searchKeyword = '' }) {
  // Pisahkan kata kunci menjadi array kata, kosongkan jika tidak ada
  const searchWords = searchKeyword.trim() ? searchKeyword.trim().split(/\s+/) : [];
  return (
    <div
      className="note-item"
      data-testid="note-item"
      data-note-id={note.id}
    >
      <div className="note-item__content" data-testid="note-item-content">
        {/* TODO [Basic] tampilkan judul catatan menggunakan note.title */}
        {/* TODO [Advanced] sorot kata kunci pencarian dalam judul menggunakan elemen <mark>. */}
        {/* TODO [Basic] gunakan util showFormattedDate untuk menampilkan tanggal dibuat. */}
        {/* TODO [Basic] tampilkan isi catatan dari note.body */}
        {/* TODO [Advanced] sorot kata kunci pencarian dalam isi menggunakan elemen <mark>. */}
        <NoteItemBody
          title={<HighlightedText text={note.title} searchWords={searchWords} />}
          date={showFormattedDate(note.createdAt)}
          content={<HighlightedText text={note.body} searchWords={searchWords} />}
        />
      </div>
      <div className="note-item__action" data-testid="note-item-action">
        {/* TODO [Skilled] pecah tombol aksi menjadi komponen terpisah bernama `NoteActionButton` dengan menerima props `variant` dan `onClick` */}
        <NoteActionButton
          variant="delete"
          onClick={() => onDelete(note.id)}
        />
        <NoteActionButton
          variant={note.archived ? 'unarchive' : 'archive'}
          onClick={() => onArchive(note.id)}
        />
        {/* TODO [Advanced] panggil onArchive dengan id catatan. */}


        {/* TODO [Advanced] implementasikan tombol arsip untuk fitur mengarsipkan catatan */}
      </div>
    </div>
  );
}

export default NoteItem;

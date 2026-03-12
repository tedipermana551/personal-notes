/* eslint-disable linebreak-style */
import React from 'react';
import Highlighter from 'react-highlight-words';

export default function HighlightedText({ text, searchWords }) {
  if (!searchWords || !searchWords.length || !text) return text;
  return (
    <Highlighter
      highlightTag={(markProps) => <mark {...markProps} />}
      searchWords={searchWords.filter(Boolean)}
      autoEscape={true}
      textToHighlight={text}
    />
  );
}

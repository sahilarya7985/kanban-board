import React, { useState } from 'react';
import { useKanban } from '../context/KanbanContext';
import '../styles/Card.css';

interface CardProps {
  id: string;
  title: string;
  columnId: string;
}

export const Card: React.FC<CardProps> = ({ id, title }) => {
  const { deleteCard, updateCardTitle } = useKanban();
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(title);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('cardId', id);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  const handleSaveTitle = () => {
    if (editValue.trim()) {
      updateCardTitle(id, editValue.trim());
    } else {
      setEditValue(title);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSaveTitle();
    } else if (e.key === 'Escape') {
      setEditValue(title);
      setIsEditing(false);
    }
  };

  const handleDelete = () => {
    deleteCard(id);
  };

  return (
    <div
      className={`card ${isDragging ? 'dragging' : ''}`}
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      {isEditing ? (
        <input
          type="text"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onBlur={handleSaveTitle}
          onKeyDown={handleKeyDown}
          autoFocus
          className="card-input"
        />
      ) : (
        <div className="card-content">
          <p className="card-title" onClick={() => setIsEditing(true)}>
            {title}
          </p>
          <button
            className="card-delete-btn"
            onClick={handleDelete}
            title="Delete card"
            aria-label="Delete card"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
};

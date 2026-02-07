import React, { useState } from 'react';
import { useKanban } from '../context/KanbanContext';
import { Card } from './Card';
import '../styles/Column.css';

interface ColumnProps {
  columnId: string;
  columnName: string;
}

export const Column: React.FC<ColumnProps> = ({ columnId, columnName }) => {
  const { state, addCard, moveCard } = useKanban();
  const [isAddingCard, setIsAddingCard] = useState(false);
  const [newCardTitle, setNewCardTitle] = useState('');
  const [isDragOver, setIsDragOver] = useState(false);

  const columnCards = state.cards.filter((card) => card.columnId === columnId);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const cardId = e.dataTransfer.getData('cardId');
    if (cardId) {
      moveCard(cardId, columnId);
    }
  };

  const handleAddCard = () => {
    if (newCardTitle.trim()) {
      addCard(columnId, newCardTitle.trim());
      setNewCardTitle('');
      setIsAddingCard(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleAddCard();
    } else if (e.key === 'Escape') {
      setNewCardTitle('');
      setIsAddingCard(false);
    }
  };

  return (
    <div className="column">
      <div className="column-header">
        <h2 className="column-title">{columnName}</h2>
        <span className="card-count">{columnCards.length}</span>
      </div>

      <div
        className={`column-content ${isDragOver ? 'drag-over' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {columnCards.length === 0 && !isAddingCard && (
          <p className="empty-state">No tasks yet</p>
        )}

        {columnCards.map((card) => (
          <Card
            key={card.id}
            id={card.id}
            title={card.title}
            columnId={card.columnId}
          />
        ))}

        {isAddingCard ? (
          <div className="card new-card">
            <input
              type="text"
              value={newCardTitle}
              onChange={(e) => setNewCardTitle(e.target.value)}
              onBlur={handleAddCard}
              onKeyDown={handleKeyDown}
              placeholder="Enter card title..."
              autoFocus
              className="card-input"
            />
          </div>
        ) : (
          <button
            className="add-card-btn"
            onClick={() => setIsAddingCard(true)}
          >
            + Add Card
          </button>
        )}
      </div>
    </div>
  );
};

import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { Card, KanbanState, KanbanContextType } from '../types';

// Initial mock data
const INITIAL_STATE: KanbanState = {
  columns: [
    { id: 'todo', name: 'Todo' },
    { id: 'in-progress', name: 'In Progress' },
    { id: 'done', name: 'Done' },
  ],
  cards: [
    { id: '1', title: 'Design UI mockups', columnId: 'todo' },
    { id: '2', title: 'Setup project structure', columnId: 'todo' },
    { id: '3', title: 'Implement authentication', columnId: 'in-progress' },
    { id: '4', title: 'Deploy to production', columnId: 'done' },
    { id: '5', title: 'Write unit tests', columnId: 'done' },
  ],
};

// Create context
const KanbanContext = createContext<KanbanContextType | undefined>(undefined);

// Context Provider component
export const KanbanProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<KanbanState>(INITIAL_STATE);

  // Add a new card to a column
  const addCard = (columnId: string, title: string) => {
    const newCard: Card = {
      id: `card-${Date.now()}`,
      title: title || 'New Card',
      columnId,
    };
    setState((prev) => ({
      ...prev,
      cards: [...prev.cards, newCard],
    }));
  };

  // Delete a card
  const deleteCard = (cardId: string) => {
    setState((prev) => ({
      ...prev,
      cards: prev.cards.filter((card) => card.id !== cardId),
    }));
  };

  // Move card to another column
  const moveCard = (cardId: string, targetColumnId: string) => {
    setState((prev) => ({
      ...prev,
      cards: prev.cards.map((card) =>
        card.id === cardId
          ? { ...card, columnId: targetColumnId }
          : card
      ),
    }));
  };

  // Update card title
  const updateCardTitle = (cardId: string, newTitle: string) => {
    setState((prev) => ({
      ...prev,
      cards: prev.cards.map((card) =>
        card.id === cardId ? { ...card, title: newTitle } : card
      ),
    }));
  };

  return (
    <KanbanContext.Provider
      value={{
        state,
        addCard,
        deleteCard,
        moveCard,
        updateCardTitle,
      }}
    >
      {children}
    </KanbanContext.Provider>
  );
};

// Custom hook to use Kanban context
export const useKanban = (): KanbanContextType => {
  const context = useContext(KanbanContext);
  if (!context) {
    throw new Error('useKanban must be used within a KanbanProvider');
  }
  return context;
};

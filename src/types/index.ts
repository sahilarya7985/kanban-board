// Define types for Kanban board
export interface Card {
  id: string;
  title: string;
  columnId: string;
}

export interface Column {
  id: string;
  name: string;
}

export interface KanbanState {
  columns: Column[];
  cards: Card[];
}

export interface KanbanContextType {
  state: KanbanState;
  addCard: (columnId: string, title: string) => void;
  deleteCard: (cardId: string) => void;
  moveCard: (cardId: string, targetColumnId: string, position?: number) => void;
  updateCardTitle: (cardId: string, newTitle: string) => void;
}

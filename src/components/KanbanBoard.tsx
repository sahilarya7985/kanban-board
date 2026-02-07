import React from 'react';
import { useKanban } from '../context/KanbanContext';
import { Column } from './Column';
import '../styles/KanbanBoard.css';

export const KanbanBoard: React.FC = () => {
  const { state } = useKanban();

  return (
    <div className="kanban-board">
      <div className="board-header">
        <h1>Kanban Board</h1>
        <p className="board-subtitle">Manage your tasks efficiently</p>
      </div>

      <div className="board-container">
        {state.columns.map((column) => (
          <Column
            key={column.id}
            columnId={column.id}
            columnName={column.name}
          />
        ))}
      </div>
    </div>
  );
};

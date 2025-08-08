import React from 'react';
import KanbanBoard from './components/KanbanBoard';

function App() {
  return (
    <div className="App">
      <h1 className="text-2xl font-bold text-center py-4 bg-white shadow">
        🚀 TechWalnut - Kanban Board
      </h1>
      <KanbanBoard />
    </div>
  );
}

export default App;


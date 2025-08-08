import React, { useState } from 'react';
import { DragDropContext } from '@hello-pangea/dnd';
import Column from './Column';
import initialData from '../data/initialData';
import { validateMove } from '../utils/rulesEngine';

const KanbanBoard = () => {
  const [data, setData] = useState(initialData);

  const onDragEnd = (result) => {
    const { source, destination, draggableId } = result;
    if (!destination) return;

    const sourceCol = data.columns[source.droppableId];
    const destCol = data.columns[destination.droppableId];

    if (sourceCol === destCol) return;

    const card = data.cards[draggableId];

    const isValid = validateMove(card, destCol, data);
    if (!isValid.status) {
      alert(isValid.message);
      return;
    }

    const newSourceIds = Array.from(sourceCol.cardIds);
    newSourceIds.splice(source.index, 1);
    const newDestIds = Array.from(destCol.cardIds);
    newDestIds.splice(destination.index, 0, draggableId);

    setData({
      ...data,
      columns: {
        ...data.columns,
        [sourceCol.id]: {
          ...sourceCol,
          cardIds: newSourceIds
        },
        [destCol.id]: {
          ...destCol,
          cardIds: newDestIds
        }
      }
    });
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex gap-4 p-4 overflow-x-auto bg-gray-100 min-h-screen">
        {data.columnOrder.map((colId) => {
          const column = data.columns[colId];
          const cards = column.cardIds.map((id) => data.cards[id]);

          return <Column key={colId} column={column} cards={cards} />;
        })}
      </div>
    </DragDropContext>
  );
};

export default KanbanBoard;

import React from 'react';
import { Droppable } from '@hello-pangea/dnd';
import Card from './Card';

const Column = ({ column, cards }) => {
  return (
    <div className="w-72 bg-white rounded-md shadow p-4">
      <h3 className="text-lg font-semibold mb-4">{column.title}</h3>
      <Droppable droppableId={column.id}>
        {(provided) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className="min-h-[100px] space-y-4"
          >
            {cards.map((card, index) => (
              <Card key={card.id} card={card} index={index} />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
};

export default Column;

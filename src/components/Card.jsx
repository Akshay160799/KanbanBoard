import React from 'react';
import { Draggable } from '@hello-pangea/dnd';

const Card = ({ card, index }) => {
  return (
    <Draggable draggableId={card.id} index={index}>
      {(provided) => (
        <div
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          ref={provided.innerRef}
          className="bg-gray-200 p-3 rounded shadow hover:bg-gray-300 transition-all duration-200"
          style={provided.draggableProps.style}
        >
          <div className="font-medium">{card.content}</div>
          <div className="text-xs mt-1">
            Checklist: {card.checklistDone ? '✅ Complete' : '❌ Incomplete'}
          </div>
          {card.reviewer && (
          <div className="text-xs mt-1 text-blue-600 font-semibold">
          Assigned to: {card.reviewer}
          </div>
          )}

        </div>
      )}
    </Draggable>
  );
};

export default Card;

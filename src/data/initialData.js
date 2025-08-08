const initialData = {
  columns: {
    todo: {
      id: "todo",
      title: "To Do",
      cardIds: ["1", "2", "3", "4"]
    },
    inprogress: {
      id: "inprogress",
      title: "In Progress",
      cardIds: []
    },
    review: {
      id: "review",
      title: "Review",
      cardIds: []
    },
    done: {
      id: "done",
      title: "Done",
      cardIds: []
    }
  },
  cards: {
    "1": { id: "1", content: "Create Login Page", checklistDone: true },
    "2": { id: "2", content: "Setup Backend", checklistDone: false },
    "3": { id: "3", content: "Create UI Mockups", checklistDone: true },
    "4": { id: "4", content: "Write Tests", checklistDone: false }
  },
  columnOrder: ["todo", "inprogress", "review", "done"]
};

export default initialData;


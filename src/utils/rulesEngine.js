export const validateMove = (card, destinationCol, data) => {
  const colId = destinationCol.id;

  // Rule 1: Limit in-progress cards
  if (colId === "inprogress" && destinationCol.cardIds.length >= 3) {
    return { status: false, message: "❌ Max 3 cards allowed in 'In Progress'." };
  }

  // Rule 2: Checklist must be complete to move to Done
  if (colId === "done" && !card.checklistDone) {
    return { status: false, message: "❌ Complete checklist before moving to 'Done'." };
  }

  // Rule 3: Assign reviewer if moving to Review
  if (colId === "review") {
    card.reviewer = "Reviewer1";
  } else {
    // Remove reviewer if moving away from Review
    delete card.reviewer;
  }

  return { status: true };
};

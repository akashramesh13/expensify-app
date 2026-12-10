export default (expenses, { text, sortBy, startDate, endDate }) => {
  const query = (text || "").trim().toLowerCase();

  return expenses
    .filter((expense) => {
      const expenseDate = new Date(expense.createdAt)
        .toISOString()
        .split("T")[0];
      const startDateMatch = startDate ? expenseDate >= startDate : true;
      const endDateMatch = endDate ? expenseDate <= endDate : true;
      const textMatch = query
        ? (expense.description || "").toLowerCase().includes(query) ||
          (expense.note || "").toLowerCase().includes(query)
        : true;
      return startDateMatch && endDateMatch && textMatch;
    })
    .sort((a, b) => {
      if (sortBy === "date") {
        return a.createdAt < b.createdAt ? 1 : -1;
      } else if (sortBy === "amount") {
        return a.amount < b.amount ? 1 : -1;
      }
      return 0;
    });
};

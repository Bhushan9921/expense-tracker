function ExpenseList({ expenses }) {
  return (
    <ul className="list-group">
      {expenses.length === 0 && (
        <li className="list-group-item text-center">No expenses yet</li>
      )}
      {expenses.map((expense) => (
        <li
          key={expense.id}
          className="list-group-item d-flex justify-content-between"
        >
          <span>{expense.title}</span>
          <span>₹{expense.amount}</span>
        </li>
      ))}
    </ul>
  );
}

export default ExpenseList;

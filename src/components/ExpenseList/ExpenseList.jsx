import React from "react";
import "./ExpenseList.scss";
import { useSelector } from "react-redux";
import ExpenseListItem from "../ExpenseListItem/ExpenseListItem";
import selectExpenses from "../../selectors/expenses";

const ExpenseList = () => {
  const expenses = useSelector((state) =>
    selectExpenses(state.expenses, state.filters)
  );

  return (
    <div className="content-container">
      <div className="expense-sheet">
        <div className="list-header">
          <div className="show-for-mobile">Expenses</div>
          <div className="show-for-desktop">Expense</div>
          <div className="show-for-desktop">Amount</div>
        </div>
        {expenses.length > 0 ? (
          <div className="expense-sheet__list">
            {expenses.map((expense) => (
              <ExpenseListItem {...expense} key={expense.id} />
            ))}
          </div>
        ) : (
          <div className="list-empty">
            <p className="list-empty__title">No expenses yet</p>
            <p className="list-empty__hint">Add an expense above to get started.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExpenseList;

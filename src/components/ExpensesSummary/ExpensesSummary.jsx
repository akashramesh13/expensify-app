import React from "react";
import "./ExpensesSummary.scss";
import { useSelector } from "react-redux";
import selectExpenses from "../../selectors/expenses";
import selectExpensesTotal from "../../selectors/expenses-total";
import { Link } from "react-router-dom";

const ExpensesSummary = () => {
  const visibleExpenses = useSelector((state) =>
    selectExpenses(state.expenses, state.filters)
  );

  const expenseCount = visibleExpenses.length;
  const expensesTotal = selectExpensesTotal(visibleExpenses);

  const expenseWord = expenseCount === 1 ? "expense" : "expenses";
  const formattedExpensesTotal = (expensesTotal / 100).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
    style: "currency",
    currency: "INR",
  });

  return (
    <section className="page-header" aria-label="Expenses summary">
      <div className="content-container">
        <div className="page-header__content">
          <div>
            <p className="page-header__eyebrow">
              <span>{expenseCount}</span> {expenseWord}
            </p>
            <h1 className="page-header__total">{formattedExpensesTotal}</h1>
          </div>
          <Link className="button button--add" to="/create">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            <span>Add Expense</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ExpensesSummary;

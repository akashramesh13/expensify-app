import React from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import ExpenseForm from "../ExpenseForm/ExpenseForm";
import { startAddExpense } from "../../store/expensesSlice";

const AddExpensePage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  return (
    <main>
      <div className="page-header">
        <div className="content-container">
          <Link to="/dashboard" className="page-header__back">
            ← Back to Expenses
          </Link>
          <h1 className="page-header__title">Add Expense</h1>
        </div>
      </div>
      <div className="content-container">
        <div className="form-sheet">
          <ExpenseForm
            onSubmit={(expense) => {
              dispatch(startAddExpense(expense));
              return navigate("/dashboard");
            }}
          />
        </div>
      </div>
    </main>
  );
};

export default AddExpensePage;

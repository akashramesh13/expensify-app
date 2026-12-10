import React, { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import ExpenseForm from "../ExpenseForm/ExpenseForm";
import ConfirmDialog from "../ConfirmDialog/ConfirmDialog";
import { startEditExpense, startRemoveExpense } from "../../store/expensesSlice";

const EditExpensePage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const dispatch = useDispatch();
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  const item = useSelector((state) =>
    state.expenses.find((expense) => expense.id === id)
  );

  const handleConfirmDelete = () => {
    setConfirmDeleteOpen(false);
    dispatch(startRemoveExpense({ id }));
    navigate("/dashboard");
  };

  return (
    <main>
      <div className="page-header">
        <div className="content-container">
          <Link to="/dashboard" className="page-header__back">
            ← Back to Expenses
          </Link>
          <h1 className="page-header__title">Edit Expense</h1>
        </div>
      </div>
      <div className="content-container">
        <div className="form-sheet">
          {item ? (
            <>
              <ExpenseForm
                expense={item}
                onSubmit={(expense) => {
                  dispatch(startEditExpense({ id, updates: expense }));
                  return navigate("/dashboard");
                }}
              />
              <div className="form-sheet__danger-zone">
                <p className="form-sheet__danger-hint">
                  Permanently remove this expense entry.
                </p>
                <button
                  type="button"
                  className="button button--danger"
                  onClick={() => setConfirmDeleteOpen(true)}
                >
                  Delete Expense
                </button>
              </div>
            </>
          ) : (
            <p className="list-empty__hint">
              This expense could not be found.{" "}
              <Link to="/dashboard">Return to dashboard</Link>
            </p>
          )}
        </div>
      </div>

      <ConfirmDialog
        isOpen={confirmDeleteOpen}
        onClose={() => setConfirmDeleteOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete this expense?"
        message={
          item
            ? `"${item.description}" will be permanently removed.`
            : "This action cannot be undone."
        }
        confirmText="Delete"
        cancelText="Keep"
        destructive
      />
    </main>
  );
};

export default EditExpensePage;

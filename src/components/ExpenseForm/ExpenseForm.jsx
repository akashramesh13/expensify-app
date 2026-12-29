import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./ExpenseForm.scss";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const ExpenseForm = ({ expense, onSubmit }) => {
  const [description, setDescription] = useState(
    expense ? expense.description : ""
  );
  const [note, setNote] = useState(expense ? expense.note : "");
  const [amount, setAmount] = useState(
    expense ? (expense.amount / 100).toString() : ""
  );
  const [createdAt, setCreatedAt] = useState(
    expense ? new Date(expense.createdAt) : new Date()
  );
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onAmountChange = (e) => {
    const value = e.target.value;
    if (!value || value.match(/^\d{1,}(\.\d{0,2})?$/)) {
      setAmount(value);
      if (error) setError("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedDescription = description.trim();
    if (!trimmedDescription || !amount || parseFloat(amount) <= 0) {
      setError("Please provide a valid description and amount greater than zero.");
      return;
    }

    setError("");
    setIsSubmitting(true);
    onSubmit({
      description: trimmedDescription,
      amount: Math.round(parseFloat(amount) * 100),
      createdAt: createdAt.getTime(),
      note: note.trim(),
    });
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      {error && (
        <div className="form__error" role="alert" aria-live="polite">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <span>{error}</span>
        </div>
      )}

      <div className="form__field">
        <label htmlFor="expense-description" className="form__label">
          Description <span aria-hidden="true">*</span>
        </label>
        <input
          id="expense-description"
          className="text-input"
          type="text"
          placeholder="Coffee, groceries, flights…"
          autoFocus
          required
          aria-invalid={error && !description.trim() ? "true" : undefined}
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            if (error) setError("");
          }}
        />
      </div>

      <div className="form__row">
        <div className="form__field">
          <label htmlFor="expense-amount" className="form__label">
            Amount <span aria-hidden="true">*</span>
          </label>
          <div className="form__currency-wrap">
            <span className="form__currency-prefix" aria-hidden="true">
              ₹
            </span>
            <input
              id="expense-amount"
              className="text-input form__currency-input"
              value={amount}
              onChange={onAmountChange}
              type="text"
              inputMode="decimal"
              placeholder="0.00"
              required
              aria-invalid={error && (!amount || parseFloat(amount) <= 0) ? "true" : undefined}
            />
          </div>
        </div>

        <div className="form__field">
          <label htmlFor="expense-date" className="form__label">
            Date
          </label>
          <div className="form__date-wrap">
            <svg
              className="form__date-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <DatePicker
              id="expense-date"
              selected={createdAt}
              onChange={(date) => setCreatedAt(date || new Date())}
              maxDate={new Date()}
              className="text-input text-input--date text-input--with-icon"
              dateFormat="MMM d, yyyy"
            />
          </div>
        </div>
      </div>

      <div className="form__field">
        <label htmlFor="expense-note" className="form__label">
          Note <span className="form__optional">(optional)</span>
        </label>
        <textarea
          id="expense-note"
          className="textarea"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Add context or receipt details…"
        />
      </div>

      <div className="form__actions">
        <button type="submit" className="button" disabled={isSubmitting}>
          {isSubmitting ? <span className="loader__spinner" role="status" aria-label="Saving" style={{display: "inline-block", width: 18, height: 18, borderColor: "currentColor", borderRightColor: "transparent"}} /> : "Save Expense"}
        </button>
        <Link className="button button--secondary" to="/dashboard">
          Cancel
        </Link>
      </div>
    </form>
  );
};

export default ExpenseForm;

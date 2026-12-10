import React from "react";
import { Link } from "react-router-dom";

const ExpenseListItem = ({ id, description, note, amount, createdAt }) => {
  const formattedDate = new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(createdAt));

  return (
    <Link className="list-item" to={`/edit/${id}`}>
      <div className="list-item__main">
        <h3 className="list-item__title">{description}</h3>
        <div className="list-item__meta">
          <span className="list-item__sub-title">{formattedDate}</span>
          {note && (
            <>
              <span className="list-item__dot" aria-hidden="true">·</span>
              <span className="list-item__note">{note}</span>
            </>
          )}
        </div>
      </div>
      <div className="list-item__trailing">
        <div className="list-item__data">
          {(amount / 100).toLocaleString("en-IN", {
            maximumFractionDigits: 2,
            style: "currency",
            currency: "INR",
          })}
        </div>
        <svg
          className="list-item__chevron"
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </div>
    </Link>
  );
};

export default ExpenseListItem;

import React from "react";
import "./ExpenseListFilters.scss";
import { useSelector, useDispatch } from "react-redux";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import {
  setTextFilter,
  sortByAmount,
  sortByDate,
  setStartDate,
  setEndDate,
  resetFilters,
} from "../../store/filtersSlice";

function parseLocalYMD(ymd) {
  if (!ymd) return null;
  const parts = ymd.split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

function formatLocalYMD(date) {
  if (!date) return "";
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

const ExpenseListFilters = () => {
  const filters = useSelector((state) => state.filters);
  const dispatch = useDispatch();

  const today = new Date();
  const hasActiveFilters = Boolean(
    filters.text || filters.startDate || filters.endDate
  );

  return (
    <search className="content-container" aria-label="Filter expenses">
      <div className="input-group">
        <div className="input-group__item input-group__item--search input-group__item--with-icon input-group__item--with-clear">
          <label htmlFor="filter-text" className="visually-hidden">
            Search expenses
          </label>
          <svg
            className="input-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            id="filter-text"
            placeholder="Search expenses…"
            className="text-input text-input--with-icon"
            type="search"
            autoCorrect="off"
            spellCheck={false}
            value={filters.text}
            onChange={(e) => dispatch(setTextFilter(e.target.value))}
          />
          {filters.text && (
            <button
              type="button"
              className="input-clear-btn"
              onClick={() => dispatch(setTextFilter(""))}
              aria-label="Clear search"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          )}
        </div>

        <div className="input-group__item">
          <label htmlFor="filter-sort" className="visually-hidden">
            Sort expenses
          </label>
          <select
            id="filter-sort"
            className="select"
            value={filters.sortBy}
            onChange={(e) => {
              if (e.target.value === "date") {
                dispatch(sortByDate());
              } else if (e.target.value === "amount") {
                dispatch(sortByAmount());
              }
            }}
          >
            <option value="date">Sort by Date</option>
            <option value="amount">Sort by Amount</option>
          </select>
        </div>

        <div className="input-group__item input-group__item--with-icon input-group__item--with-clear">
          <svg
            className="input-icon"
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
            ariaLabelledBy="filter-start-label"
            selected={parseLocalYMD(filters.startDate)}
            onChange={(date) => dispatch(setStartDate(formatLocalYMD(date)))}
            maxDate={today}
            placeholderText="Start date"
            className="text-input text-input--date text-input--with-icon"
            dateFormat="MMM d, yyyy"
          />
          <span id="filter-start-label" className="visually-hidden">Start date</span>
          {filters.startDate && (
            <button
              type="button"
              className="input-clear-btn"
              onClick={() => dispatch(setStartDate(""))}
              aria-label="Clear start date"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          )}
        </div>

        <div className="input-group__item input-group__item--with-icon input-group__item--with-clear">
          <svg
            className="input-icon"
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
            ariaLabelledBy="filter-end-label"
            selected={parseLocalYMD(filters.endDate)}
            onChange={(date) => dispatch(setEndDate(formatLocalYMD(date)))}
            maxDate={today}
            placeholderText="End date"
            className="text-input text-input--date text-input--with-icon"
            dateFormat="MMM d, yyyy"
          />
          <span id="filter-end-label" className="visually-hidden">End date</span>
          {filters.endDate && (
            <button
              type="button"
              className="input-clear-btn"
              onClick={() => dispatch(setEndDate(""))}
              aria-label="Clear end date"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {hasActiveFilters && (
        <div className="filters-meta">
          <button
            type="button"
            className="button--link filters-meta__clear"
            onClick={() => dispatch(resetFilters())}
          >
            Clear filters
          </button>
        </div>
      )}
    </search>
  );
};

export default ExpenseListFilters;

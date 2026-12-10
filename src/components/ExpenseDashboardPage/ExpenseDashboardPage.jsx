import React from "react";
import ExpenseList from "../ExpenseList/ExpenseList";
import ExpenseListFilters from "../ExpenseListFilters/ExpenseListFilters";
import ExpensesSummary from "../ExpensesSummary/ExpensesSummary";

const ExpenseDashboardPage = () => (
  <main style={{ minHeight: "calc(100dvh - 52px)" }}>
    <ExpensesSummary />
    <ExpenseListFilters />
    <ExpenseList />
  </main>
);

export default ExpenseDashboardPage;

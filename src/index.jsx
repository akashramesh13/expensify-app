import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import AppRouter from "./routers/AppRouter";
import "normalize.css/normalize.css";
import "./styles/styles.scss";
import configureStore from "./store/configureStore";
import { startSetExpenses } from "./store/expensesSlice";
import { login, logout } from "./store/authSlice";
import { auth, onAuthStateChanged } from "./firebase/firebase";
import LoadingPage from "./components/LoadingPage/LoadingPage";
import { updateExpensifyChrome } from "./components/ThemeToggle/ThemeToggle";

const root = ReactDOM.createRoot(document.getElementById("root"));
const store = configureStore();

const initialTheme =
  document.documentElement.getAttribute("data-theme") ||
  (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
updateExpensifyChrome(initialTheme);

window
  .matchMedia("(prefers-color-scheme: dark)")
  .addEventListener("change", (e) => {
    const stored = localStorage.getItem("expensify-theme");
    if (!stored || stored === "system" || stored === "theme-system") {
      updateExpensifyChrome(e.matches ? "dark" : "light");
    }
  });

const jsx = (
  <Provider store={store}>
    <AppRouter />
  </Provider>
);

let hasRendered = false;

const renderApp = () => {
  if (!hasRendered) {
    root.render(jsx);
    hasRendered = true;
  }
};

root.render(<LoadingPage />);

onAuthStateChanged(auth, (user) => {
  if (user) {
    store.dispatch(
      login({
        uid: user.uid,
        displayName: user.displayName,
        email: user.email,
        photoURL: user.photoURL,
      })
    );
    store.dispatch(startSetExpenses()).then(() => {
      renderApp();
    });
  } else {
    store.dispatch(logout());
    renderApp();
  }
});

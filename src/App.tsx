import { RouterProvider } from "react-router-dom";
import { router } from "./router/AppRoutes";
import ErrorBoundary from "./Components/ErrorBoundary";
import "./App.css";

export default function App() {
  return (
    <ErrorBoundary>
      <RouterProvider router={router} />
    </ErrorBoundary>
  );
}

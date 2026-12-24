import "@fontsource/inter/latin-400.css";
import "@fontsource/noto-sans-bengali/bengali-400.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/noto-sans-bengali/bengali-600.css";
import "@fontsource/inter/latin-700.css";
import "@fontsource/noto-sans-bengali/bengali-700.css";
import "@fontsource/inter/latin-800.css";
import "@fontsource/noto-sans-bengali/bengali-800.css";
import ReactDOM from "react-dom/client";
import { HashRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider } from "./context/AuthContext";
import { ApiError } from "./services/api";
import App from "./App";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles/global.css";
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (count, error) =>
        !(
          error instanceof ApiError &&
          error.status >= 400 &&
          error.status < 500
        ) && count < 1,
      staleTime: 30000,
    },
  },
});
ReactDOM.createRoot(document.getElementById("root")).render(
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <HashRouter>
        <App />
      </HashRouter>
    </AuthProvider>
  </QueryClientProvider>,
);

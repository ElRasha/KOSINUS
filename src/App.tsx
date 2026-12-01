
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import { useAuth } from "./hooks/useAuth";
import ProtectedRoute from "./components/ProtectedRoute";

import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";

function Placeholder({ title }: { title: string }) {
  return (
    <main className="min-h-screen bg-slate-950 p-8 text-white">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="mt-2 text-slate-400">
        Halaman ini sedang dalam pengembangan.
      </p>
    </main>
  );
}

function AppContent() {
  useAuth();

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      {/* Semua pengguna yang sudah login */}
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/pos" element={<Placeholder title="POS" />} />
        <Route
          path="/transactions"
          element={<Placeholder title="Transactions" />}
        />

        {/* Khusus Admin */}
        <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
          <Route
            path="/products"
            element={<Placeholder title="Products" />}
          />
          <Route
            path="/inventory"
            element={<Placeholder title="Inventory" />}
          />
          <Route
            path="/reports"
            element={<Placeholder title="Reports" />}
          />
          <Route
            path="/cashiers"
            element={<Placeholder title="Cashier Management" />}
          />
          <Route
            path="/settings"
            element={<Placeholder title="Settings" />}
          />
        </Route>
      </Route>  
      <Route
        path="*"
        element={<div>404 - Page Not Found</div>}
      />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;

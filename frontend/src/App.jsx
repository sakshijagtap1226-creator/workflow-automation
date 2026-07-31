import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ProtectedRoute from "./components/ProtectedRoute";

import Dashboard from "./modules/finance/pages/Dashboard";
import InvoicePage from "./modules/finance/pages/InvoicePage";
import ExpensePage from "./modules/finance/pages/ExpensePage";
import Reports from "./modules/finance/pages/Reports";
import FinanceAI from "./modules/finance/pages/FinanceAI";
import Login from "./modules/auth/pages/Login";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <Sidebar />
              <div className="app-content">
                <Navbar />
                <main className="page-content">
                  <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/invoices" element={<InvoicePage />} />
                    <Route path="/expenses" element={<ExpensePage />} />
                    <Route path="/reports" element={<Reports />} />
                    <Route path="/finance-ai" element={<FinanceAI />} />
                  </Routes>
                </main>
              </div>
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

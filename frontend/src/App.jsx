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

function App() {
    return (
        <BrowserRouter>

            <Navbar />
            <Sidebar />

            <div style={{ marginLeft: "260px", padding: "20px" }}>

                <Routes>

                    <Route path="/login" element={<Login />} />

                    <Route
                        path="/"
                        element={
                            <ProtectedRoute>
                                <Dashboard />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute>
                                <Dashboard />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/invoices"
                        element={
                            <ProtectedRoute>
                                <InvoicePage />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/expenses"
                        element={
                            <ProtectedRoute>
                                <ExpensePage />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/reports"
                        element={
                            <ProtectedRoute>
                                <Reports />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/finance-ai"
                        element={
                            <ProtectedRoute>
                                <FinanceAI />
                            </ProtectedRoute>
                        }
                    />

                </Routes>

            </div>

        </BrowserRouter>
    );
}

export default App;
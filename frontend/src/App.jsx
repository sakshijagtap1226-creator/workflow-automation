import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./modules/finance/pages/Dashboard";
import InvoicePage from "./modules/finance/pages/InvoicePage";
import ExpensePage from "./modules/finance/pages/ExpensePage";
import Reports from "./modules/finance/pages/Reports";
import FinanceAI from "./modules/finance/pages/FinanceAI";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/invoices" element={<InvoicePage />} />
                <Route path="/expenses" element={<ExpensePage />} />
                <Route path="/reports" element={<Reports />} />
                <Route path="/ai" element={<FinanceAI />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
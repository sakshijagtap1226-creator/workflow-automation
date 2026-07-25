import "./App.css";
import InvoicePage from "./modules/hr/finance/pages/InvoicePage";
import ExpensePage from "./modules/hr/finance/pages/ExpensePage";
import FinanceAI from "./modules/hr/finance/pages/FinanceAI";
 
function App() {
    return <FinanceAI />;
  return (
    <div className="App">
      <InvoicePage />

      <hr
        style={{
          margin: "40px 0",
          border: "1px solid #ddd",
        }}
      />

      <ExpensePage />
    </div>
  );
}

export default App;
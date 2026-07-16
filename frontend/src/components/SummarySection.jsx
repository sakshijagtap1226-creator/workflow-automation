function SummarySection({ dashboardData }) {
  return (
    <div>
      <h2>Dashboard Summary</h2>

      <p>Total Revenue: {dashboardData.total_revenue}</p>
      <p>Total Expenses: {dashboardData.total_expenses}</p>
      <p>Total Profit: {dashboardData.total_profit}</p>
      <p>Total Invoices: {dashboardData.total_invoices}</p>
      <p>Paid Invoices: {dashboardData.paid_invoices}</p>
      <p>Pending Invoices: {dashboardData.pending_invoices}</p>
      <p>Expense Count: {dashboardData.expense_count}</p>
    </div>
  );
}

export default SummarySection;
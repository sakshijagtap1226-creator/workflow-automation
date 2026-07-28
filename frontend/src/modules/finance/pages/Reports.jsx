import React, { useState } from "react";
import "./Reports.css";
import ReportFilter from "../components/ReportFilter";
import ExportButtons from "../components/ExportButtons";

const Reports = () => {
  const [reportType, setReportType] = useState("Invoices");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const handleExport = (format) => {
    if (!startDate || !endDate) {
      alert("Please select start and end dates.");
      return;
    }

    alert(
      `Exporting ${reportType} Report\nFormat: ${format.toUpperCase()}\nFrom: ${startDate}\nTo: ${endDate}`
    );

    // Backend API will be connected later
  };

  return (
    <div className="reports-page">
      <div className="reports-card">
        <h1>📊 Reports</h1>

        <ReportFilter
    startDate={startDate}
    endDate={endDate}
    reportType={reportType}
    setStartDate={setStartDate}
    setEndDate={setEndDate}
    setReportType={setReportType}
/>

        </div>

      <ExportButtons
    reportType={reportType}
    startDate={startDate}
    endDate={endDate}
/>
      </div>
  );
};

export default Reports;
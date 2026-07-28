import React from "react";
import "./ExportButtons.css";

const ExportButtons = ({
  reportType,
  startDate,
  endDate,
}) => {

  const downloadReport = (format) => {

    if (!startDate || !endDate) {
      alert("Please select Start Date and End Date");
      return;
    }

    let endpoint = "";

    switch (reportType) {

      case "invoice":
        endpoint = "reports/invoices";
        break;

      case "expense":
        endpoint = "reports/expenses";
        break;

      case "dashboard":
        endpoint = "reports/dashboard";
        break;

      default:
        return;
    }

    const url =
      `http://127.0.0.1:8000/finance/${endpoint}` +
      `?start_date=${startDate}` +
      `&end_date=${endDate}` +
      `&format=${format}`;

    window.open(url, "_blank");
  };

  return (
    <div className="export-buttons">

      <button
        className="csv-btn"
        onClick={() => downloadReport("csv")}
      >
        Export CSV
      </button>

      <button
        className="pdf-btn"
        onClick={() => downloadReport("pdf")}
      >
        Export PDF
      </button>

    </div>
  );
};

export default ExportButtons;
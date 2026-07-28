import React from "react";
import "./ReportFilter.css";

const ReportFilter = ({
  startDate,
  endDate,
  reportType,
  setStartDate,
  setEndDate,
  setReportType,
}) => {
  return (
    <div className="report-filter">

      <div className="filter-group">
        <label>Start Date</label>

        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />
      </div>

      <div className="filter-group">
        <label>End Date</label>

        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />
      </div>

      <div className="filter-group">
        <label>Report Type</label>

        <select
          value={reportType}
          onChange={(e) => setReportType(e.target.value)}
        >
          <option value="invoice">
            Invoice Report
          </option>

          <option value="expense">
            Expense Report
          </option>

          <option value="dashboard">
            Dashboard Report
          </option>
        </select>
      </div>

    </div>
  );
};

export default ReportFilter;
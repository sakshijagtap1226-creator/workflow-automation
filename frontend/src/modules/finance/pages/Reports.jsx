import React, {
    useState,
    useCallback,
    memo,
} from "react";

import "../styles/Reports.css";

import ReportFilter from "../components/ReportFilter";
import ExportButtons from "../components/ExportButtons";

import LoadingSpinner from "../../../commom/LoadingSpinner";

const Reports = () => {

    const [reportType, setReportType] = useState("Invoices");

    const [startDate, setStartDate] = useState("");

    const [endDate, setEndDate] = useState("");

    const [loading, setLoading] = useState(false);

    const [success, setSuccess] = useState("");

    const [error, setError] = useState("");

    const handleExport = useCallback(async (format) => {

        if (!startDate || !endDate) {

            setError("Please select both dates.");

            return;

        }

        setLoading(true);

        setError("");

        setSuccess("");

        try {

            await new Promise(resolve => setTimeout(resolve, 1500));

            setSuccess(
                `${reportType} report exported successfully (${format.toUpperCase()})`
            );

        } catch (err) {

            console.error(err);

            setError("Report generation failed.");

        } finally {

            setLoading(false);

        }

    }, [reportType, startDate, endDate]);

    return (

        <div className="reports-page">

            <div className="reports-card">

                <h1>📊 Finance Reports</h1>

                <p>
                    Download Invoice, Expense and Dashboard reports.
                </p>

                <ReportFilter

                    reportType={reportType}

                    setReportType={setReportType}

                    startDate={startDate}

                    endDate={endDate}

                    setStartDate={setStartDate}

                    setEndDate={setEndDate}

                />

                {loading && (
                    <LoadingSpinner text="Generating report..." />
                )}

                {success && (
                    <div className="success-message">
                        {success}
                    </div>
                )}

                {error && (
                    <div className="error-message">
                        {error}
                    </div>
                )}

                <ExportButtons
                    reportType={reportType}
                    startDate={startDate}
                    endDate={endDate}
                    onExport={handleExport}
                />

            </div>

        </div>

    );

};

export default memo(Reports);

import React from "react";

const ExportButtons = ({ onExport }) => {

    return (

        <div className="button-row">

            <button
                className="csv-btn"
                onClick={() => onExport("csv")}
            >
                ⬇ Download CSV
            </button>

            <button
                className="pdf-btn"
                onClick={() => onExport("pdf")}
            >
                📄 Download PDF
            </button>

        </div>

    );

};

export default ExportButtons;
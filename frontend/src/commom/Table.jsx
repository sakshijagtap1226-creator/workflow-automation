import "./Common.css";

function Table({ children }) {

    return (

        <table className="common-table">

            {children}

        </table>

    );

}

export default Table;
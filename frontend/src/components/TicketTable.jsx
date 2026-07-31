import { Link } from "react-router-dom";

function TicketTable({ tickets }) {

  return (

    <div className="table-container">

      <table className="ticket-table">

        <thead>

          <tr>

            <th>Title</th>
            <th>Status</th>
            <th>Priority</th>
            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {tickets.length === 0 ? (

            <tr>

              <td
                colSpan="4"
                className="empty-row"
              >
                No tickets found.
              </td>

            </tr>

          ) : (

            tickets.map((ticket) => (

              <tr key={ticket.id}>

                <td>{ticket.title}</td>

                <td>

                  <span
                    className={`status ${ticket.status.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {ticket.status}
                  </span>

                </td>

                <td>

                  <span
                    className={`priority ${ticket.priority.toLowerCase()}`}
                  >
                    {ticket.priority}
                  </span>

                </td>

                <td>

                  <Link
                    className="table-link"
                    to={`/tickets/${ticket.id}`}
                  >
                    View
                  </Link>

                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>

  );

}

export default TicketTable;
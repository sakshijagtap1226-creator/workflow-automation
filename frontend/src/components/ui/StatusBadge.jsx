                                                         import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getTickets } from "../services/ticketService";

import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Loader from "../components/ui/Loader";
import ErrorMessage from "../components/ui/ErrorMessage";

function Tickets() {

  const [tickets, setTickets] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {

    async function loadTickets() {

      try {

        const data = await getTickets();

        setTickets(data);

      } catch (error) {

        console.error(error);

        setError("Unable to load tickets.");

      } finally {

        setLoading(false);

      }

    }

    loadTickets();

  }, []);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  return (

    <div className="tickets-page">

      <div className="page-header">

        <h1>Tickets</h1>

        <Link to="/tickets/create">

          <Button>

            Create Ticket

          </Button>

        </Link>

      </div>

      {tickets.length === 0 ? (

        <Card>

          <p>No tickets found.</p>

        </Card>

      ) : (

        <div className="ticket-grid">

          {tickets.map((ticket) => (

            <Card key={ticket.id}>

              <h3>{ticket.title}</h3>

              <p>Status : {ticket.status}</p>

              <p>Priority : {ticket.priority}</p>

              <Link to={`/tickets/${ticket.id}`}>

                View Details

              </Link>

            </Card>

          ))}

        </div>

      )}

    </div>

  );

}

export default Tickets;                                                   
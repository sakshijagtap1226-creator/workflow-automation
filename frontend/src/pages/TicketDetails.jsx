import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getTicketById } from "../services/ticketService";

function TicketDetails() {

  const { ticketId } = useParams();

  const [ticket, setTicket] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {

    const loadTicket = async () => {

      try {

        const data =
          await getTicketById(ticketId);

        setTicket(data);

      } catch (error) {

        console.error(
          "Failed to load ticket:",
          error
        );

        setError(
          "Unable to load ticket."
        );

      } finally {

        setLoading(false);

      }

    };

    loadTicket();

  }, [ticketId]);


  if (loading) {
    return (
      <p>
        Loading ticket...
      </p>
    );
  }


  if (error) {
    return (
      <p>
        {error}
      </p>
    );
  }


  if (!ticket) {
    return (
      <p>
        Ticket not found.
      </p>
    );
  }


  return (
    <div>

      <h1>
        {ticket.title}
      </h1>

      <p>
        Description:
        {ticket.description}
      </p>

      <p>
        Status:
        {ticket.status}
      </p>

      <p>
        Priority:
        {ticket.priority}
      </p>

    </div>
  );
}

export default TicketDetails;
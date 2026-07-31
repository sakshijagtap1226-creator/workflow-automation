import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getTickets } from "../services/ticketService";

import TicketTable from "../components/TicketTable";
import EmptyState from "../components/ui/EmptyState";
import Loader from "../components/ui/Loader";
import ErrorMessage from "../components/ui/ErrorMessage";
import Button from "../components/ui/Button";
import SearchBar from "../components/ui/SearchBar";
import StatusFilter from "../components/ui/StatusFilter";
import Pagination from "../components/Pagination";

import { showError } from "../utils/toast";

function Tickets() {

  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  const [currentPage, setCurrentPage] = useState(1);

  const ticketsPerPage = 5;

  useEffect(() => {

    async function loadTickets() {

      try {

        const data = await getTickets();

        setTickets(data);

      } catch (error) {

        console.error(error);

        setError("Unable to load tickets.");

        showError("Unable to load tickets.");

      } finally {

        setLoading(false);

      }

    }

    loadTickets();

  }, []);

  useEffect(() => {

    setCurrentPage(1);

  }, [search, status]);

  const filteredTickets = tickets.filter((ticket) => {

    const matchesSearch =
      ticket.title
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesStatus =
      status === "" || ticket.status === status;

    return matchesSearch && matchesStatus;

  });

  const indexOfLastTicket =
    currentPage * ticketsPerPage;

  const indexOfFirstTicket =
    indexOfLastTicket - ticketsPerPage;

  const currentTickets =
    filteredTickets.slice(
      indexOfFirstTicket,
      indexOfLastTicket
    );

  const totalPages =
    Math.ceil(
      filteredTickets.length /
      ticketsPerPage
    );

  if (loading) return <Loader />;

  if (error) return <ErrorMessage message={error} />;

  return (

    <div className="tickets-page">

      <div className="page-header">

        <h1>Tickets</h1>

        <div className="quick-actions">

    <Link
        to="/tickets/create"
        className="action-button"
    >
        Create Ticket
    </Link>

    <Link
        to="/tickets"
        className="action-button"
    >
        View Tickets
    </Link>

    <Link
        to="/workflows"
        className="action-button"
    >
        Workflows
    </Link>

    <Link
        to="/notifications"
        className="action-button"
    >
        Notifications
    </Link>

</div>

      </div>

      <div className="filters">

        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search tickets..."
        />

        <StatusFilter
          value={status}
          onChange={setStatus}
        />

      </div>

      {filteredTickets.length === 0 ? (

        <EmptyState
          message="No tickets found."
        />

      ) : (

        <>

          <TicketTable
            tickets={currentTickets}
          />

          <Pagination

            currentPage={currentPage}

            totalPages={totalPages}

            onPageChange={setCurrentPage}

          />

        </>

      )}

    </div>

  );

}

export default Tickets;

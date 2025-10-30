import React, { useState, useEffect } from "react";
import './App.css'

function App() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [ticketId, setTicketId] = useState("");
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const size = 5;

  // Función para traer todos los buses
  const fetchAllTickets = (pageNumber = 0) => {
    setLoading(true);
    fetch(`https://api-rest-helpdesk-fqaff3axb8e0deep.canadacentral-01.azurewebsites.net/ticket/page?page=${pageNumber}&size=${size}`)
      .then((response) => response.json())
      .then((data) => {
        setTickets(data.content);
        setPage(data.number);
        setTotalPages(data.totalPages);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error al obtener tickets:", error);
        setLoading(false);
      });
  };

  // Función para buscar un bus por ID
  const buscarTicket = () => {
    if (!ticketId) {
      fetchAllTickets();
      return;
    }

    setLoading(true);
    fetch(`https://api-rest-helpdesk-fqaff3axb8e0deep.canadacentral-01.azurewebsites.net/ticket/${ticketId}`)
      .then((response) => {
        if (!response.ok) throw new Error("Ticket no encontrado");
        return response.json();
      })
      .then((data) => {
        setTickets([data]);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setTickets([]);
        setLoading(false);
      });
  };


  useEffect(() => {
    fetchAllTickets();
  }, []);

  if (loading) {
    return <h2>Cargando tickets...</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Lista de Tickets</h1>

      <div className="search-bar">
        <input
          type="number"
          placeholder="Ingrese ID de ticket"
          value={ticketId}
          onChange={(e) => setTicketId(e.target.value)}
          className="search-input"
        />
        <button onClick={buscarTicket} className="search-button">
          Buscar
        </button>
      </div>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Número</th>
            <th>Categoria</th>
            <th>Titulo</th>
            <th>Descripción</th>
            <th>Usuario</th>
            <th>Soporte</th>
            <th>Estado</th>
            <th>Fecha de Creación</th>
            <th>Fecha de Asignación</th>
          </tr>
        </thead>
        <tbody>
          {tickets.length > 0 ? (
            tickets.map((ticket) => (
              <tr key={ticket.idTicket}>
                <td>{ticket.idTicket}</td>
                <td>{ticket.nroTicket}</td>
                <td>{ticket.categoria?.nomCategoria || "Sin categoria"}</td>
                <td>{ticket.tituloTicket}</td>
                <td>{ticket.descTicket}</td>
                <td>{ticket.usuario?.nomUsuario || "Sin usuario"}</td>
                <td>{ticket.soporte?.nomSoporte || "Sin soporte"}</td>
                <td>{ticket.estadoTicket === 1 ? "Activo" : "Inactivo"}</td>
                <td>{new Date(ticket.fechaCreacionTicket).toLocaleString()}</td>
                <td>{new Date(ticket.fechaAsignacionTicket).toLocaleString()}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7">No se encontraron tickets</td>
            </tr>
          )}
        </tbody>
      </table>

      {!ticketId && (
        <div className="pagination">
          <button
            disabled={page === 0}
            onClick={() => fetchAllTickets(page - 1)}
          >
            ◀ Anterior
          </button>
          <span>Página {page + 1} de {totalPages}</span>
          <button
            disabled={page + 1 === totalPages}
            onClick={() => fetchAllTickets(page + 1)}
          >
            Siguiente ▶
          </button>
        </div>
      )}
    </div>
  );
}

export default App;


import { useState, useEffect } from 'react';
import { Container, Row, Navbar, Nav, NavDropdown, Modal, Button, Badge, Col } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import JuegoCard from './JuegoCard';

function App() {
  const [juegos, setJuegos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [filtro, setFiltro] = useState('Todos');
  const [busqueda, setBusqueda] = useState ("")
  
  // Estados para el Modal de detalles
  const [show, setShow] = useState(false);
  const [juegoSeleccionado, setJuegoSeleccionado] = useState(null);

  useEffect(() => {
    obtenerJuegos();
    obtenerCategorias();
  }, []);

  const obtenerJuegos = async () => {
    try {
      const response = await fetch('/api/juegos');
      const data = await response.json();
      if (Array.isArray(data)) setJuegos(data);
    } catch (error) {
      console.error("Error al conectar con el backend:", error);
    }
  };

  const obtenerCategorias = async () => {
    try {
      const response = await fetch('/api/juegos/categorias');
      const data = await response.json();
      setCategorias(data);
    } catch (error) {
      console.error("Error al obtener categorías:", error);
    }
  };

  // Función para abrir el modal (esta se la pasaremos a JuegoCard)
  const verDetalles = (juego) => {
    setJuegoSeleccionado(juego);
    setShow(true);
  };

 // Lógica de filtrado ACTUALIZADA para que funcione el buscador
  const juegosFiltrados = juegos.filter(j => {
    const cumpleFiltro = filtro === 'Todos' || j.categoria === filtro;
    const cumpleBusqueda = j.titulo.toLowerCase().includes(busqueda.toLowerCase());
    return cumpleFiltro && cumpleBusqueda;
  });

  return (
    <div className="min-vh-100" >
      <Navbar bg="dark" variant="dark" expand="lg" className="mb-4 sticky-top shadow">
        <Container>
          <Navbar.Brand href="#" className="fw-bold text-info"> CRISTIAN GAMES</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link onClick={() => setFiltro('Todos')}>Inicio</Nav.Link>
              
              {/* Dropdown de Categorías Dinámico */}
              <NavDropdown title={`Categoría: ${filtro}`} id="basic-nav-dropdown">
                <NavDropdown.Item onClick={() => setFiltro('Todos')}>Todos</NavDropdown.Item>
                <NavDropdown.Divider />
                {categorias.map(vd => (
                  <NavDropdown.Item key={vd} onClick={() => setFiltro(vd)}>
                    {vd}
                  </NavDropdown.Item>
                ))}
              </NavDropdown>
            </Nav>
            <div className="ms-lg-3 mt-3 mt-lg-0" >
            <input 
              type="search" 
              className="form-control form-control-sm bg-dark text-white border-info" 
              placeholder="search" 
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container>
        <h1 className="text-center mb-5 fw-bold">
          {filtro === 'Todos' ? 'Explora nuestros Juegos' : `Juegos de ${filtro}`}
        </h1>
        
        <Row xs={1} sm={2} md={3} lg={4} className="g-4">
          {juegosFiltrados.length > 0 ? (
            juegosFiltrados.map((juego) => (
              <JuegoCard 
                key={juego.id} 
                juego={juego} 
                onVerDetalles={() => verDetalles(juego)} 
              />
            ))
          ) : (
            <div className="text-center w-100 mt-5">
              <div className="spinner-border text-info" role="status"></div>
              <p className="mt-2">Buscando juegos en la base de datos...</p>
            </div>
          )}
        </Row>
      </Container>

      <Modal show={show} onHide={() => setShow(false)} centered size="lg" contentClassName="bg-dark text-white">
        {juegoSeleccionado && (
          <>
            <Modal.Header closeButton closeVariant="white">
              <Modal.Title>{juegoSeleccionado.titulo}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Row>
                <Col md={6}>
                  <img 
                    src={juegoSeleccionado.imagen_url} 
                    alt={juegoSeleccionado.titulo} 
                    className="img-fluid rounded shadow"
                  />
                </Col>
                <Col md={6}>
                  <Badge bg="info" className="mb-2">{juegoSeleccionado.categoria}</Badge>
                  <h3>${juegoSeleccionado.precio}</h3>
                  <p className="text-secondary mt-3">
                    {juegoSeleccionado.descripcion}
                  </p>

                </Col>
              </Row>
            </Modal.Body>
          </>
        )}
      </Modal>
    </div>
  );
}

export default App;
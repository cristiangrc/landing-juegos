import { Card, Button, Col } from 'react-bootstrap';

function JuegoCard ( {juego, onVerDetalles} )  {
    
  return (
    <Col className="mb-4 d-flex align-items-stretch">
      <Card className="shadow-lg border-0 w-100 h-100 bg-dark text-white overflow-hidden">
        <Card.Img 
          variant="top" 
          src={juego.imagen_url } 
          style={{ height: '220px', objectFit: 'cover' }}
        />
        <Card.Body className="d-flex flex-column p-3">
          <Card.Title className="fw-bold">{juego.titulo}</Card.Title>
          <Card.Subtitle className="mb-2 text-info">{juego.categoria}</Card.Subtitle>
          <Card.Text className="text-secondary small">
          </Card.Text>
          
          <div className="mt-auto">
            <h5 className="text-info">${juego.precio}</h5>
            <Button 
              variant="info" 
              className="w-100 fw-bold text-white shadow-sm"
              onClick={onVerDetalles} 
            >
              Ver Juego
            </Button>
          </div>
        </Card.Body>
      </Card>
    </Col>
  );
};

export default JuegoCard;
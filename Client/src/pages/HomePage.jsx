import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const HomePage = () => {
  const [cars, setCars] = useState([]);

  useEffect(() => {
    const fetchCars = async () => {
      const res = await axios.get('http://localhost:5000/api/cars');
      setCars(res.data);
    };
    fetchCars();
  }, []);

  return (
    <div>
      <h1 className="mb-4 text-center">Available Cars for Sale</h1>
      <Row>
        {cars.map((car) => (
          <Col key={car._id} sm={12} md={6} lg={4} className="mb-4">
            <Card>
              <Card.Img variant="top" src={`http://localhost:5000${car.imageUrl}`} />
              {car.status === 'sold' && (
                <Badge bg="danger" style={{ position: 'absolute', top: '10px', right: '10px' }}>SOLD</Badge>
              )}
              <Card.Body>
                <Card.Title>{car.year} {car.make} {car.model}</Card.Title>
                <Card.Text><strong>Price:</strong> ₹{car.price.toLocaleString('en-IN')}</Card.Text>
                <Button as={Link} to={`/car/${car._id}`} variant="primary" disabled={car.status === 'sold'}>
                  {car.status === 'sold' ? 'View Details' : 'Buy Now'}
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default HomePage;
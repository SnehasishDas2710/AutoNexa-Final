import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { Container, Row, Col, Image, Button, Card, ListGroup, Stack, Badge } from 'react-bootstrap';

const CarDetailsPage = ({ user }) => {
  const [car, setCar] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:5000/api/cars/${id}`).then(res => setCar(res.data));
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this listing?")) {
      try {
        await axios.delete(`http://localhost:5000/api/cars/${id}`);
        navigate('/');
      } catch (err) {
        alert("Failed to delete the car listing.");
      }
    }
  };

  const handlePayment = async () => {
    if (!user) {
        alert("Please log in to purchase a car.");
        navigate('/login');
        return;
    }
    try {
      const { data } = await axios.post('http://localhost:5000/api/payment/create-order', {
        id: car._id,
        amount: car.price * 100,
        currency: 'INR',
      });
      const options = {
        key: rzp_test_RCj20utf1o0AVa,
        amount: data.amount,
        currency: data.currency,
        name: "AutoNexa",
        description: `Purchase of ${car.make} ${car.model}`,
        order_id: data.id,
        handler: async (response) => {
          try {
            await axios.post('http://localhost:5000/api/payment/verify', {
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
              carId: id,
            });
            alert("Payment successful! The car is now marked as sold.");
            setCar({ ...car, status: 'sold' });
          }
          catch (err) {
            alert("Payment verification failed. Please contact support.");
          }
        },
        prefill: {
          name: user.name,
          email: user.email,
        },
        theme: {
          color: "#3399cc",
        },
      };
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      alert("Failed to initiate payment. Please try again.");
    }
  };

  if (!car) return <div>Loading...</div>;

  return (
    <Container>
      <Row>
        <Col md={8}>
          <Image src={`http://localhost:5000${car.imageUrl}`} fluid rounded />
        </Col>
        <Col md={4}>
          <Card>
            <Card.Header as="h2">{car.year} {car.make} {car.model}</Card.Header>
            <Card.Body>
              {car.status === 'sold' && <Badge bg="danger" className="mb-2">SOLD</Badge>}
              <Card.Title className="text-primary" style={{fontSize: '2rem'}}>₹{car.price.toLocaleString('en-IN')}</Card.Title>
              <ListGroup variant="flush"><ListGroup.Item><strong>Make:</strong> {car.make}</ListGroup.Item><ListGroup.Item><strong>Model:</strong> {car.model}</ListGroup.Item><ListGroup.Item><strong>Year:</strong> {car.year}</ListGroup.Item></ListGroup>
              <hr /><p>{car.description}</p>
              <Button variant="success" size="lg" className="w-100" onClick={handlePayment} disabled={car.status === 'sold'}>Buy Now</Button>
              {user && car && String(user.id) === String(car.seller) && (
                <Stack direction="horizontal" gap={2} className="mt-3">
                  <Button as={Link} to={`/edit-car/${car._id}`} variant="warning" className="flex-grow-1">Edit</Button>
                  <Button variant="danger" className="flex-grow-1" onClick={handleDelete}>Delete</Button>
                </Stack>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default CarDetailsPage;
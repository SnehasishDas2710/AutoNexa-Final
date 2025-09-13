import React, { useState } from 'react';
import { Form, Button, Container, Row, Col } from 'react-bootstrap';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddCarPage = () => {
  const [formData, setFormData] = useState({ make: '', model: '', year: '', price: '', description: '' });
  const [image, setImage] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleImageChange = (e) => setImage(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.keys(formData).forEach(key => data.append(key, formData[key]));
    data.append('image', image);

    try {
      await axios.post('http://localhost:5000/api/cars/add', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      navigate('/');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Container>
      <Row className="justify-content-md-center">
        <Col md={8}>
          <h2 className="text-center">Add a New Car Listing</h2>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3"><Form.Label>Make</Form.Label><Form.Control type="text" name="make" onChange={handleChange} required /></Form.Group>
            <Form.Group className="mb-3"><Form.Label>Model</Form.Label><Form.Control type="text" name="model" onChange={handleChange} required /></Form.Group>
            <Form.Group className="mb-3"><Form.Label>Year</Form.Label><Form.Control type="number" name="year" onChange={handleChange} required /></Form.Group>
            <Form.Group className="mb-3"><Form.Label>Price (INR)</Form.Label><Form.Control type="number" name="price" onChange={handleChange} required /></Form.Group>
            <Form.Group className="mb-3"><Form.Label>Description</Form.Label><Form.Control as="textarea" rows={3} name="description" onChange={handleChange} required /></Form.Group>
            <Form.Group className="mb-3"><Form.Label>Car Image</Form.Label><Form.Control type="file" onChange={handleImageChange} required /></Form.Group>
            <Button variant="primary" type="submit" className="w-100">Add Car</Button>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default AddCarPage;
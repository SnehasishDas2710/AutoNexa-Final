import React, { useState, useEffect } from 'react';
import { Form, Button, Container, Row, Col } from 'react-bootstrap';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const EditCarPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [carData, setCarData] = useState({ make: '', model: '', year: '', price: '', description: '' });
  const [image, setImage] = useState(null);
  const [currentImageUrl, setCurrentImageUrl] = useState('');

  useEffect(() => {
    const fetchCar = async () => {
      const { data } = await axios.get(`http://localhost:5000/api/cars/${id}`);
      setCarData(data);
      setCurrentImageUrl(data.imageUrl);
    };
    fetchCar();
  }, [id]);

  const handleChange = (e) => setCarData({ ...carData, [e.target.name]: e.target.value });
  const handleImageChange = (e) => setImage(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.keys(carData).forEach(key => data.append(key, carData[key]));
    if (image) data.append('image', image);

    try {
      await axios.put(`http://localhost:5000/api/cars/${id}`, data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      navigate(`/car/${id}`);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Container>
      <Row className="justify-content-md-center">
        <Col md={8}>
          <h2 className="text-center">Edit Car Listing</h2>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3"><Form.Label>Make</Form.Label><Form.Control type="text" name="make" value={carData.make} onChange={handleChange} required /></Form.Group>
            <Form.Group className="mb-3"><Form.Label>Model</Form.Label><Form.Control type="text" name="model" value={carData.model} onChange={handleChange} required /></Form.Group>
            <Form.Group className="mb-3"><Form.Label>Year</Form.Label><Form.Control type="number" name="year" value={carData.year} onChange={handleChange} required /></Form.Group>
            <Form.Group className="mb-3"><Form.Label>Price (INR)</Form.Label><Form.Control type="number" name="price" value={carData.price} onChange={handleChange} required /></Form.Group>
            <Form.Group className="mb-3"><Form.Label>Description</Form.Label><Form.Control as="textarea" rows={3} name="description" value={carData.description} onChange={handleChange} required /></Form.Group>
            <Form.Group className="mb-3"><Form.Label>Current Image</Form.Label><br/><img src={`http://localhost:5000${currentImageUrl}`} alt="Current Car" width="150" className="mb-2" /><Form.Control type="file" onChange={handleImageChange} /><Form.Text className="text-muted">Upload a new image to replace the current one.</Form.Text></Form.Group>
            <Button variant="primary" type="submit" className="w-100">Update Car</Button>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default EditCarPage;
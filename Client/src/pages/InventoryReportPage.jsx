import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Table, Badge } from 'react-bootstrap';

const InventoryReportPage = () => {
  const [cars, setCars] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/cars').then(res => setCars(res.data));
  }, []);

  return (
    <Container>
      <h1 className="my-4 text-center">Inventory Report</h1>
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>#</th>
            <th>Make</th>
            <th>Model</th>
            <th>Year</th>
            <th>Price (INR)</th>
            <th>Status</th>
            <th>Listed On</th>
          </tr>
        </thead>
        <tbody>
          {cars.map((car, index) => (
            <tr key={car._id}>
              <td>{index + 1}</td>
              <td>{car.make}</td>
              <td>{car.model}</td>
              <td>{car.year}</td>
              <td>{car.price.toLocaleString('en-IN')}</td>
              <td>
                <Badge bg={car.status === 'sold' ? 'danger' : 'success'}>
                  {car.status.toUpperCase()}
                </Badge>
              </td>
              <td>{new Date(car.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
};

export default InventoryReportPage;
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Table } from 'react-bootstrap';

const SalesReportPage = () => {
  const [soldCars, setSoldCars] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/cars/reports/sales').then(res => setSoldCars(res.data));
  }, []);

  return (
    <Container>
      <h1 className="my-4 text-center">Sales Report</h1>
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>Car</th>
            <th>Sale Price (INR)</th>
            <th>Seller</th>
            <th>Buyer</th>
            <th>Date Sold</th>
          </tr>
        </thead>
        <tbody>
          {soldCars.map((car) => (
            <tr key={car._id}>
              <td>{car.year} {car.make} {car.model}</td>
              <td>{car.price.toLocaleString('en-IN')}</td>
              <td>{car.seller?.username || 'N/A'}</td>
              <td>{car.soldTo?.username || 'N/A'}</td>
              <td>{new Date(car.saleDate).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
};

export default SalesReportPage;
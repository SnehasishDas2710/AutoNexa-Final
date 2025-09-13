import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import axios from 'axios';
import AppNavbar from './components/AppNavbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import EditCarPage from './pages/EditCarPage';
import AddCarPage from './pages/AddCarPage';
import CarDetailsPage from './pages/CarDetailsPage';
import InventoryReportPage from './pages/InventoryReportPage';
import SalesReportPage from './pages/SalesReportPage';
import { Container } from 'react-bootstrap';
import './App.css';

axios.defaults.withCredentials = true;

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const checkLoggedIn = async () => {
        const response = await axios.get('http://localhost:5000/api/auth/check-auth');
        if (response.data.loggedIn) {
          setUser(response.data.user);
        }
    }
    checkLoggedIn();
  }, []);

  return (
    <div className="d-flex flex-column min-vh-100">
      <AppNavbar user={user} setUser={setUser} />
      <Container className="mt-4 flex-grow-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage setUser={setUser} />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/add-car" element={user ? <AddCarPage /> : <LoginPage setUser={setUser} />} />
          <Route path="/car/:id" element={<CarDetailsPage user={user}/>} />
          <Route path="/edit-car/:id" element={user ? <EditCarPage /> : <LoginPage setUser={setUser} />} />
          <Route path="/inventory-report" element={user ? <InventoryReportPage /> : <LoginPage setUser={setUser} />} />
          <Route path="/sales-report" element={user ? <SalesReportPage /> : <LoginPage setUser={setUser} />} />
        </Routes>
      </Container>
      <Footer />
    </div>
  );
}

export default App;
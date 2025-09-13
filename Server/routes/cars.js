// server/routes/cars.js
const router = require('express').Router();
const Car = require('../models/Car');
const multer = require('multer');
const path = require('path');
const fs = require('fs'); // File System module for deleting images

// --- Multer Storage Configuration ---
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage: storage });

// --- 1. ADD (CREATE) A NEW CAR ---
router.post('/add', upload.single('image'), async (req, res) => {
  if (!req.session.user) {
    return res.status(401).json("You must be logged in to add a car.");
  }
  const newCar = new Car({
    make: req.body.make,
    model: req.body.model,
    year: req.body.year,
    price: req.body.price,
    description: req.body.description,
    imageUrl: `/uploads/${req.file.filename}`,
    seller: req.session.user.id,
  });
  try {
    const savedCar = await newCar.save();
    res.status(200).json(savedCar);
  } catch (err) {
    res.status(500).json(err);
  }
});

// --- 2. VIEW (READ) ALL CARS ---
router.get('/', async (req, res) => {
  try {
    const cars = await Car.find();
    res.status(200).json(cars);
  } catch (err) {
    res.status(500).json(err);
  }
});

// --- 3. VIEW (READ) A SINGLE CAR ---
router.get('/:id', async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    res.status(200).json(car);
  } catch (err) {
    res.status(500).json(err);
  }
});

// --- 4. EDIT (UPDATE) A CAR ---
router.put('/:id', upload.single('image'), async (req, res) => {
  if (!req.session.user) {
    return res.status(401).json("You are not authenticated!");
  }
  try {
    const car = await Car.findById(req.params.id);
    if (car.seller.toString() !== req.session.user.id) {
      return res.status(403).json("You can only update your own car listings!");
    }

    const updatedData = { ...req.body };

    if (req.file) {
      const oldImagePath = path.join(__dirname, '..', car.imageUrl);
      if (fs.existsSync(oldImagePath)) fs.unlinkSync(oldImagePath);
      updatedData.imageUrl = `/uploads/${req.file.filename}`;
    }

    const updatedCar = await Car.findByIdAndUpdate(
      req.params.id,
      { $set: updatedData },
      { new: true }
    );
    res.status(200).json(updatedCar);
  } catch (err) {
    res.status(500).json(err);
  }
});

router.delete('/:id', async (req, res) => {
  if (!req.session.user) {
    return res.status(401).json("You are not authenticated!");
  }
  try {
    const car = await Car.findById(req.params.id);
    if (!car) return res.status(404).json("Car not found!");
    if (car.seller.toString() !== req.session.user.id) {
      return res.status(403).json("You can only delete your own car listings!");
    }

    const imagePath = path.join(__dirname, '..', car.imageUrl);
    if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);
    
    await Car.findByIdAndDelete(req.params.id);
    res.status(200).json("Car has been deleted successfully.");
  } catch (err) {
    res.status(500).json(err);
  }
});

// Add this new route inside server/routes/cars.js

// --- 6. GET SALES REPORT DATA ---
router.get('/reports/sales', async (req, res) => {
  if (!req.session.user) {
      return res.status(401).json("You are not authenticated!");
  }
  try {
      const soldCars = await Car.find({ status: 'sold' })
          .populate('seller', 'username email') // Get seller's name and email
          .populate('soldTo', 'username email'); // Get buyer's name and email
      res.status(200).json(soldCars);
  } catch (err) {
      res.status(500).json(err);
  }
});

module.exports = router;
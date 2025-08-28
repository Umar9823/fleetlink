const express = require('express');
const router = express.Router();
const { addVehicle, getVehicles, getAvailableVehicles } = require('../controllers/vehicles');

router.post('/', addVehicle);
router.get('/', getVehicles);  
router.get('/available', getAvailableVehicles);


module.exports = router;

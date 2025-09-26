// src/routes/restaurants.routes.js
const express = require('express');
const restaurantsController = require('../controllers/restaurants.controller');

const router = express.Router();

router.get('/', restaurantsController.getRestaurants);
router.get('/sync-demo', restaurantsController.getRestaurantsSync);
router.get('/popular', restaurantsController.getPopularRestaurants);

router.post('/', restaurantsController.createRestaurant);
router.get('/:id(\\d+)', restaurantsController.getRestaurant)
router.post('/reset-demo', restaurantsController.resetDemoData);

module.exports = router;
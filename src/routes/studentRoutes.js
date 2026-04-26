// src/routes/studentRoutes.js
const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');

// Kiểm tra kỹ các dòng này
router.get('/', studentController.getAll);
router.get('/stats', studentController.getStats); 
router.get('/stats/class', studentController.getClassStats);
router.get('/:id', studentController.getOne); // Nếu dòng 11 là dòng này, hãy check hàm getOne bên controller
router.post('/', studentController.create);
router.delete('/:id', studentController.deleteSoft);

module.exports = router;

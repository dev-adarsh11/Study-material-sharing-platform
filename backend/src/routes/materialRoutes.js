const express = require('express');
const router = express.Router();
const {
  getMaterials,
  createMaterial,
  deleteMaterial
} = require('../controllers/materialController');

router
  .route('/')
  .get(getMaterials)
  .post(createMaterial);

router
  .route('/:id')
  .delete(deleteMaterial);

module.exports = router;

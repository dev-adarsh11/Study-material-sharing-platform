const Material = require('../models/Material');

// @desc    Get all materials (with optional subject search)
// @route   GET /api/materials
// @access  Public
exports.getMaterials = async (req, res) => {
  try {
    const { subject } = req.query;
    let query = {};

    if (subject) {
      // Use regex for partial, case-insensitive match on subject
      query.subject = { $regex: subject, $options: 'i' };
    }

    const materials = await Material.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: materials.length,
      data: materials
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error: ' + error.message
    });
  }
};

// @desc    Create new study material
// @route   POST /api/materials
// @access  Public
exports.createMaterial = async (req, res) => {
  try {
    const { title, subject, semester, description, fileLink } = req.body;

    // Create material in DB
    const material = await Material.create({
      title,
      subject,
      semester,
      description,
      fileLink
    });

    res.status(201).json({
      success: true,
      data: material
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({
        success: false,
        error: messages.join(', ')
      });
    }

    res.status(500).json({
      success: false,
      error: 'Server Error: ' + error.message
    });
  }
};

// @desc    Delete study material
// @route   DELETE /api/materials/:id
// @access  Public
exports.deleteMaterial = async (req, res) => {
  try {
    const material = await Material.findById(req.params.id);

    if (!material) {
      return res.status(404).json({
        success: false,
        error: 'No material found with that ID'
      });
    }

    await material.deleteOne();

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error: ' + error.message
    });
  }
};

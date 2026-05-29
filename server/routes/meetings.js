/**
 * Meeting Routes - API Endpoints
 */

const express = require('express');
const router = express.Router();
const Meeting = require('../models/Meeting');
const validateMeeting = require('../middleware/validateMeeting');

// @route   GET /api/meetings
// @desc    Get all meetings
// @access  Public
router.get('/', async (req, res) => {
  try {
    const meetings = await Meeting.find().sort({ savedAt: -1 });
    res.json({
      success: true,
      count: meetings.length,
      data: meetings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// @route   GET /api/meetings/:id
// @desc    Get single meeting by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const meeting = await Meeting.findById(req.params.id);

    if (!meeting) {
      return res.status(404).json({
        success: false,
        error: 'Meeting not found'
      });
    }

    res.json({
      success: true,
      data: meeting
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// @route   POST /api/meetings
// @desc    Create new meeting
// @access  Public
router.post('/', validateMeeting, async (req, res) => {
  try {
    const meeting = await Meeting.create(req.body);
    res.status(201).json({
      success: true,
      data: meeting
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// @route   PUT /api/meetings/:id
// @desc    Update meeting
// @access  Public
router.put('/:id', validateMeeting, async (req, res) => {
  try {
    let meeting = await Meeting.findById(req.params.id);

    if (!meeting) {
      return res.status(404).json({
        success: false,
        error: 'Meeting not found'
      });
    }

    meeting = await Meeting.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.json({
      success: true,
      data: meeting
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// @route   DELETE /api/meetings/:id
// @desc    Delete meeting
// @access  Public
router.delete('/:id', async (req, res) => {
  try {
    const meeting = await Meeting.findById(req.params.id);

    if (!meeting) {
      return res.status(404).json({
        success: false,
        error: 'Meeting not found'
      });
    }

    await meeting.deleteOne();

    res.json({
      success: true,
      data: {}
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// @route   DELETE /api/meetings
// @desc    Delete all meetings
// @access  Public
router.delete('/', async (req, res) => {
  try {
    await Meeting.deleteMany({});
    res.json({
      success: true,
      data: {},
      message: 'All meetings deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router;

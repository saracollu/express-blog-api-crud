const express = require('express');
const router = express.Router();

const postController = require('../controllers/postController.js');

// index route to all posts

router.get('/', postController.index);
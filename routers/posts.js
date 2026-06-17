const express = require('express');
const router = express.Router();

const postController = require('../controllers/postConstroller');

// index route to all posts



router.get('/', postController.index);


//show route b id

router.get('/:id', postController.show)

router.post('/', postController.store);

router.put('/:id', postController.update);

router.delete('/:id', postController.destroy);

module.exports = router;
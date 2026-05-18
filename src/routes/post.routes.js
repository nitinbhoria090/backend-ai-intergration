const express = require('express')
const authmiddleware = require('../middleware/auth.middleware');
const router = express.Router();
const multer = require('multer');
const {createPostController} = require('../controllers/post.controller');

const upload = multer({
  storage: multer.memoryStorage(),
})


router.post('/',authmiddleware,
  upload.single("image"),
   createPostController)

module.exports = router;

const postModel = require('../models/post.model');
const {generateCaption} = require('../services/ai.service');  
const { uploadFile } = require('../services/storage.service');
const uuidv4 = require('uuid').v4; 

async function createPostController(req,res){
  const file = req.file;
  console.log("file received",file);

  const based64Image = new Buffer.from(file.buffer).toString('base64');
  
  const caption = await generateCaption(based64Image);
  if (!file) {
    return res.status(400).json({
      message: 'Image file is required.'
    })
  }

  const result = await uploadFile(file.buffer, `${uuidv4()}`);
  const post = await postModel.create({
    caption: caption,
    image: result.url,
    user: req.user._id,
  })

  res.status(201).json({
    message: 'post created successfully',
    post,
  })
}

async function getPostsController(req, res) {
  const posts = await postModel.find()
    .populate('user', 'username')
    .sort({ createdAt: -1 });

  res.status(200).json({
    posts,
  })
}

module.exports = {
  createPostController,
  getPostsController,
}
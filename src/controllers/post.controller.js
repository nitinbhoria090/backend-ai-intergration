const postModel = require('../models/post.model');
const generateCaption = require('../services/ai.service');  
const { uploadFile } = require('../services/storage.service');
const uuidv4 = require('uuid').v4; 

async function createPostController(req,res){
  const file = req.file;
  console.log("file received",file);

  const based64Image = new Buffer.from(file.buffer).toString('base64');
  
  const caption = await generateCaption(based64Image);
  const result  = await uploadFile(file.buffer, `${uuidv4()}`);
  // res.json({caption, result});

  const post  = await postModel.create({
    caption: caption,
    image: result.url,
    user: req.user_id })
    res.status(201).json({
      message: "post created successfully",
      post
    })

} 

module.exports ={
createPostController
}
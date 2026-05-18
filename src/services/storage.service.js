const Imagekit = require('imagekit');

const imagekit = new Imagekit({
    publicKey: process.env.Public_key,
    privateKey: process.env.Private_key,
    urlEndpoint: process.env.urlEndpoint

});

async function uploadFile(file, filename){
    const response = await imagekit.upload({
        file:file,
        fileName: filename,
        folder: "nitinbhoria"
    })
    return response;
}

module.exports = { uploadFile };
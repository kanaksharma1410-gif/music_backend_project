const {ImageKit} = require("@imagekit/nodejs")

const ImagekitClient = new ImageKit({
    privateKey:process.env.IMAGEKIT_PRIVATE_KEY
})

async function uploadfile(file){
    const result =await ImagekitClient.files.upload({
        file,
        fileName:"music"+ Date.now(),
        folder:"backend_project2/music"
        
    })
    return result
}

module.exports = {uploadfile}
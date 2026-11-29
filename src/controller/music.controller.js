const musicModel = require("../model/music.model")
const albumModel = require("../model/album.model")
const userModel = require("../model/user.model")
const jwt = require("jsonwebtoken")
const {uploadfile} = require("../services/storage.services")
async function createMusic(req,res){
 
const {title} = req.body
const file = req.file

const result = await uploadfile(file.buffer.toString('base64'))
console.log(result);

const music = await musicModel.create({
  uri:result.url,
  title,
  artist:req.User.id
})

res.status(201).json({
  mesaage:"music created successfully",
 id:music.id,
 artist:music.artist,
 title:music.title,
 url:music.uri
})
}


async function createAlbum(req,res){
  
    const{title,musics}= req.body

    const album = await albumModel.create({
      title,
      musics:musics,
     artist:req.User.id

    })

    res.status(201).json({
      msg:"album created successfully",
      title:album.title,
      id:album.id,
      musics:album.musics,
      artist:album.artist,
      
    })

  }

async function getAllMusics(req,res){
  const musics = await musicModel.find()
  .skip(2)
  .limit(3).populate("artist", "username email")
  res.status(200).json({
    message:"Music fetched successfully",
    musics:musics
  })
}
async function getAllAlbums(req,res){
  const albums = await albumModel.find().select("title artist ").populate("artist", "username email")
  res.status(200).json({
    msg:"album fetched successfully",
    album:albums
  })
}
async function getAlbumById(req,res){
const albumId= req.params.albumId;
const album = await albumModel.findById(albumId).populate("artist" , "username email").populate("musics")
return res.status(200).json({
  msg:"Album Fetched Successfully", 
  album:album
})
}
module.exports = {createMusic,createAlbum,getAllMusics,getAllAlbum}
const musicModel = require("../model/music.model")

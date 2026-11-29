const express = require("express")
const musicController = require("../controller/music.controller")
const router = express.Router()
const multer = require("multer")
const authMiddleware = require("../middlewares/auth.middlewares")

const upload = multer({
    storage: multer.memoryStorage() 
});

router.post("/upload",authMiddleware.authArtist, upload.single("music") ,musicController.createMusic)  
router.post("/album", authMiddleware.authArtist, musicController.createAlbum)
router.get("/", authMiddleware.authUser, musicController.getAllMusics)
router.get("/album",authMiddleware.authUser, musicController.getAllAlbums )
router.get("/album/:albumId",authMiddleware.authUser, musicController.getAlbumById)
module.exports = router


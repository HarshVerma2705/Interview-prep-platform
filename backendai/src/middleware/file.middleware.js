const multer = require("multer");

const upload = multer({
    storage : multer.memoryStorage(),
    limits : {
        fileSize : 1024 * 1024 * 6 // 6MB
    }
})

module.exports = upload

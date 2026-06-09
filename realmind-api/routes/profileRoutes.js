const express = require("express")

const router = express.Router()

const {
    getProfile,
    updateNickname
} = require(
    "../controllers/profileController"
)

router.get("/:id", getProfile)

router.put(
    "/apodo",
    updateNickname
)

module.exports = router
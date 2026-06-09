const express = require("express")

const router = express.Router()

const {

    getPublications,

    createPublication,

    addLike

} = require(
    "../controllers/publicationController"
)

router.get("/", getPublications)

router.post("/", createPublication)

router.put(
    "/like/:id",
    addLike
)

module.exports = router
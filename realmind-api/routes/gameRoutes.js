const express = require("express")

const router = express.Router()

const {
    createGame,
    finishGame,
    getGames
} = require("../controllers/gameController")

router.post("/start", createGame)

router.put("/finish", finishGame)

router.get("/", getGames)

module.exports = router
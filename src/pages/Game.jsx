import { useEffect, useState } from "react"

import {
    useParams,
    useNavigate
} from "react-router-dom"

import "../styles/game.css"

function Game() {

    const { categoria } = useParams()

    const navigate = useNavigate()

    const [questions, setQuestions] =
        useState([])

    const [currentQuestion, setCurrentQuestion] =
        useState(0)

    const [score, setScore] =
        useState(0)

    const [timeLeft, setTimeLeft] =
        useState(15)

    const [selectedAnswer, setSelectedAnswer] =
        useState(null)

    const [showFeedback, setShowFeedback] =
        useState(false)

    const [gameId, setGameId] =
        useState(null)

    const [gameFinished, setGameFinished] =
        useState(false)

    const [multiplier, setMultiplier] =
        useState(1)

        const [lives, setLives] =
    useState(3)

    const [gameLost, setGameLost] =
    useState(false)

const [infiniteLives, setInfiniteLives] =
    useState(false)

    const user =
        JSON.parse(
            localStorage.getItem("user")
        )

    // ======================
    // INICIAR PARTIDA
    // ======================

    useEffect(() => {

    setQuestions([])

    setCurrentQuestion(0)

    setScore(0)

    setTimeLeft(15)

    setGameFinished(false)

    setGameLost(false)

    // Crear partida

    fetch(
        "http://localhost:3000/api/games/start",
        {
            method: "POST",

            headers: {
                "Content-Type":
                    "application/json"
            },

            body: JSON.stringify({

                idUsuario:
                    user.idUsuario,

                modoJuego:
                    categoria
            })
        }
    )

    .then((response) =>
        response.json()
    )

    .then((data) => {

        console.log(
            "ID PARTIDA:",
            data.idPartida
        )

        setGameId(
            data.idPartida
        )
    })

    // Obtener booster activo

    fetch(
        `http://localhost:3000/api/store/active-booster/${user.idUsuario}`
    )

    .then((response) =>
        response.json()
    )

    .then((data) => {

        console.log(
            "BOOSTER:",
            data
        )

        setMultiplier(
            data.multiplicador || 1
        )
    })

    // Cargar preguntas

    fetch(
        `http://localhost:3000/api/questions/${categoria}`
    )

    .then((response) =>
        response.json()
    )

    .then((data) => {

        const randomQuestions =
            [...data]

            .sort(() =>
                Math.random() - 0.5
            )

            .slice(0, 3)

        setQuestions(
            randomQuestions
        )
    })

    if (user.idPlan === 1) {

    setLives(3)

}

if (user.idPlan === 2) {

    setLives(5)

}

if (user.idPlan === 3) {

    setInfiniteLives(true)

}

}, [categoria])

    // ======================
    // TIMER
    // ======================

    useEffect(() => {

        if (
            currentQuestion >=
            questions.length
        ) {
            return
        }

        const timer =
            setInterval(() => {

                setTimeLeft((prev) => {

                    if (prev <= 1) {

                        clearInterval(
                            timer
                        )

                        setCurrentQuestion(
                            (old) =>
                                old + 1
                        )

                        return 15
                    }

                    return prev - 1
                })

            }, 1000)

        return () =>
            clearInterval(timer)

    }, [
        currentQuestion,
        questions
    ])

    // ======================
    // FINALIZAR PARTIDA
    // ======================

    const finishGame =
        async (finalScore) => {

        if (
            gameFinished ||
            !gameId
        ) {
            return
        }

        setGameFinished(true)

        console.log(
            "FINALIZANDO PARTIDA:",
            gameId
        )

        await fetch(
            "http://localhost:3000/api/games/finish",
            {
                method: "PUT",

                headers: {
                    "Content-Type":
                        "application/json"
                },

                body: JSON.stringify({

                    idPartida:
                        gameId,

                    puntajeTotal:
                        finalScore
                })
            }
        )
    }

    // ======================
    // RESPONDER
    // ======================

    const handleAnswer =
        async (respuesta) => {

        if (showFeedback)
            return

        setSelectedAnswer(
            respuesta.idRespuesta
        )

        setShowFeedback(true)

        let newScore = score

        if (respuesta.correcta) {

    newScore += 10 * multiplier

    setScore(newScore)

} else {

    if (!infiniteLives) {

        const remainingLives =
            lives - 1

        setLives(
            remainingLives
        )

        if (
            remainingLives <= 0
        ) {

            setGameLost(true)

            await finishGame(0)

            setCurrentQuestion(
                questions.length
            )

            return
        }
    }

    // Mostrar respuesta incorrecta durante 1 segundo

    setTimeout(() => {

        setSelectedAnswer(
            null
        )

        setShowFeedback(
            false
        )

    }, 1000)

    return
}

        setTimeout(
            async () => {

                if (
                    currentQuestion + 1 >=
                    questions.length
                ) {

                    await finishGame(
                        newScore
                    )
                }

                setCurrentQuestion(
                    currentQuestion + 1
                )

                setTimeLeft(15)

                setSelectedAnswer(
                    null
                )

                setShowFeedback(
                    false
                )

            },
            1000
        )
    }

    // ======================
    // CARGANDO
    // ======================

    if (
        questions.length === 0
    ) {

        return (
            <h1>
                Cargando...
            </h1>
        )
    }

    // ======================
    // FIN DEL JUEGO
    // ======================

    if (
    currentQuestion >=
    questions.length
) {

    return (

        <div className="game-container">

            <div className="game-card">

                <h1 className="end-title">

                    {
                        gameLost
                        ? "Has perdido"
                        : "Juego terminado"
                    }

                </h1>

                <h2 className="final-score">

                    {
                        gameLost
                        ? "Te quedaste sin vidas"
                        : `Puntaje: ${score}`
                    }

                </h2>

                <button
                    className="answer-btn"
                    onClick={() =>
                        navigate("/home")
                    }
                >
                    Volver al menú
                </button>

            </div>

        </div>
    )
}

    const question =
        questions[
            currentQuestion
        ]

    return (

        <div className="game-container">

            <div className="game-card">

                <div className="timer">
                    {timeLeft}s
                </div>

                <div className="score">
                    Puntaje:
                    {" "}
                    {score}
                </div>


<div className="lives">

    {
        infiniteLives

        ? "❤️Vidas Infinitas"

        : `❤️ ${lives}`
    }

</div>

                <div className="category">
                    {
                        categoria
                            .toUpperCase()
                    }
                </div>

                <h1 className="question">
                    {
                        question.pregunta
                    }
                </h1>

                <div className="answers">

                    {
                        question.respuestas.map(
                            (
                                respuesta
                            ) => (

                                <button

                                    key={
                                        respuesta.idRespuesta
                                    }

                                    className={`

                                        answer-btn

                                        ${
                                            showFeedback &&
                                            respuesta.correcta

                                                ? "correct"

                                                : ""
                                        }

                                        ${
                                            showFeedback &&
                                            selectedAnswer ===
                                            respuesta.idRespuesta &&
                                            !respuesta.correcta

                                                ? "wrong"

                                                : ""
                                        }
                                    `}

                                    disabled={
                                        showFeedback
                                    }

                                    onClick={() =>
                                        handleAnswer(
                                            respuesta
                                        )
                                    }
                                >

                                    {
                                        respuesta.textoRespuesta
                                    }

                                </button>
                            )
                        )
                    }

                </div>

            </div>

        </div>
    )
}

export default Game
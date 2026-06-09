import {
    useEffect,
    useState
} from "react"

import "../styles/profile.css"
import Navbar from "../components/Navbar"

function Profile() {

    const [profile, setProfile] =
        useState(null)

    const user =
        JSON.parse(
            localStorage.getItem("user")
        )

    const [achievements, setAchievements] =
    useState([])

    const [inventory, setInventory] =
    useState([])

    const activateItem = async (idItem) => {

    const response = await fetch(
        "http://localhost:3000/api/store/activate",
        {
            method: "PUT",

            headers: {
                "Content-Type":
                    "application/json"
            },

            body: JSON.stringify({

                idUsuario:
                    user.idUsuario,

                idItem
            })
        }
    )

    const data =
        await response.json()

    alert(data.message)
}
const equipNickname = async (apodo) => {

    const response = await fetch(
        "http://localhost:3000/api/profile/apodo",
        {
            method: "PUT",

            headers: {
                "Content-Type":
                    "application/json"
            },

            body: JSON.stringify({

                idUsuario:
                    user.idUsuario,

                apodo
            })
        }
    )

    const data =
        await response.json()

    alert(data.message)

    window.location.reload()
}

    useEffect(() => {

        fetch(
        `http://localhost:3000/api/profile/${user.idUsuario}`
    )

    .then((response) =>
        response.json()
    )

    .then((data) => {

        setProfile(data)
    })

    // Logros

    fetch(
        `http://localhost:3000/api/achievements/${user.idUsuario}`
    )

    .then((response) =>
        response.json()
    )

    .then((data) => {

        setAchievements(data)
    })

    fetch(
    `http://localhost:3000/api/store/inventory/${user.idUsuario}`
)
.then(res => res.json())
.then(data => setInventory(data))

}, [])



    if (!profile) {

        return <h1>Cargando...</h1>
    }

    return (
        <>
    <Navbar />

    <div className="profile-container">

            <div className="profile-card">

                <h1 className="profile-title">
                    Perfil
                </h1>

                <div className="profile-info">

                    <p>
                        <strong>Usuario:</strong>
                        {" "}
                        {profile.nombre}
                    </p>

                    <p>
                    <strong>Apodo:</strong>
                        {" "}
                        {profile.apodoActivo || "Ninguno"}
                    </p>

                    <p>
                        <strong>Email:</strong>
                        {" "}
                        {profile.email}
                    </p>

                    <p>
                        <strong>Plan:</strong>
                        {" "}
                        {profile.plan}
                    </p>

                    <p>
                        <strong>Partidas jugadas:</strong>
                        {" "}
                        {profile.partidasJugadas}
                    </p>

                    <p>
                        <strong>Puntaje total:</strong>
                        {" "}
                        {profile.puntajeTotal}
                    </p>

                    <p>
                        <strong>Mejor puntaje:</strong>
                        {" "}
                        {profile.mejorPuntaje}
                    </p>

                    <p>
                        <strong>Monedas:</strong>
                        {" "}
                        {profile.monedas}
                    </p>

                    <h2 className="section-title"> Inventario </h2>

<div className="inventory-container">

    

    {
        inventory.length === 0
        ? (
            <p>
                No tienes objetos.
            </p>
        )
        : (
            inventory.map((item) => (

    <div
        key={item.idItem}
        className="inventory-item"
    >

        <h3>
            {item.nombreItem}
        </h3>

        <p>
            {item.descripcion}
        </p>

        <p>
            Cantidad:
            {" "}
            {item.cantidad}
        </p>

        {
            item.tipoItem === "BOOSTER" && (

                <button
                    onClick={() =>
                        activateItem(item.idItem)
                    }
                >
                    Activar
                </button>


            )
        }

        {
    (
        item.tipoItem === "APODO" ||
        item.tipoItem === "APODO_LOGRO"
    ) && (

        <button
            onClick={() =>
                equipNickname(
                    item.nombreItem
                )
            }
        >
            Equipar
        </button>

    )
}

    </div>
))
        )
    }

</div>

<h2 className="section-title">Logros</h2>

<div className="achievements-container">

    {achievements.map((achievement) => (

        <div

            key={achievement.idLogro}

            className={
                achievement.obtenido
                ? "achievement unlocked"
                : "achievement locked"
            }
        >

            <h3>
                {achievement.obtenido
                    ? "🏆"
                    : "🔒"}
                {" "}
                {achievement.nombreLogro}
            </h3>

            <p>
                {achievement.descripcion}
            </p>

        </div>
    ))}

</div>

                </div>

            </div>

        </div>


</>

        
    )
}

export default Profile
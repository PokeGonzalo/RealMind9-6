import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

import "../styles/market.css"
import Navbar from "../components/Navbar"

function Market() {

    const navigate = useNavigate()

    const user =
        JSON.parse(
            localStorage.getItem("user")
        )

    const [selectedPlan, setSelectedPlan] =
        useState(user.idPlan)

    const plans = [

        {
            id: 1,
            nombre: "GRATIS",
            descripcion:
                "3 vidas"
        },

        {
            id: 2,
            nombre: "BÁSICO",
            descripcion:
                "5 vidas"
        },

        {
            id: 3,
            nombre: "PREMIUM",
            descripcion:
                "vidas infinitas"
        }
    ]

    const changePlan = async () => {

        const response = await fetch(
            "http://localhost:3000/api/plans/update",
            {
                method: "PUT",

                headers: {
                    "Content-Type":
                        "application/json"
                },

                body: JSON.stringify({

                    idUsuario:
                        user.idUsuario,

                    idPlan:
                        selectedPlan
                })
            }
        )

        if (response.ok) {

            user.idPlan =
                selectedPlan

            localStorage.setItem(
                "user",
                JSON.stringify(user)
            )

            alert(
                "Plan actualizado correctamente"
            )

            navigate("/home")
        }
    }

    const [profile, setProfile] =
    useState(null)

    const [items, setItems] =
    useState([])

    useEffect(() => {

    fetch(
        `http://localhost:3000/api/profile/${user.idUsuario}`
    )
    .then(res => res.json())
    .then(data => setProfile(data))

    fetch(
        "http://localhost:3000/api/store"
    )
    .then(res => res.json())
    .then(data => setItems(data))

}, [])

const buyItem = async (idItem) => {

    const response = await fetch(
        "http://localhost:3000/api/store/buy",
        {
            method: "POST",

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

    if (response.ok) {

        alert(
            "Compra realizada"
        )

        setProfile({

            ...profile,

            monedas:
                data.monedasRestantes
        })

    } else {

        alert(data.message)
    }
}

    return (
        <>
    <Navbar />

    <div className="market-container">

            <div className="market-card">

                <h1>
                    Mercado de Planes
                </h1>

                <h2>
                    Monedas:
                    {" "}
                    {profile?.monedas || 0}
                </h2>

                {

                    plans.map((plan) => (

                        <div
                            key={plan.id}

                            className={`plan-card ${
                                selectedPlan ===
                                plan.id
                                    ? "selected"
                                    : ""
                            }`}
                        >

                            <h2>
                                {plan.nombre}
                            </h2>

                            <p>
                                {plan.descripcion}
                            </p>

                            {

                                user.idPlan ===
                                plan.id && (

                                    <span>
                                        Plan Actual
                                    </span>
                                )
                            }

                            <input

                                type="radio"

                                checked={
                                    selectedPlan ===
                                    plan.id
                                }

                                onChange={() =>
                                    setSelectedPlan(
                                        plan.id
                                    )
                                }
                            />

                        </div>
                    ))
                }

                <button
                    className="accept-btn"
                    onClick={changePlan}
                >

                    Aceptar

                </button>

                <h2>
    Tienda
</h2>

<div className="store-container">

    {
        items.map((item) => (

            <div
                key={item.idItem}
                className="store-item"
            >

                <h3>
                    {item.nombreItem}
                </h3>

                <p>
                    {item.descripcion}
                </p>

                <p>
                    💰
                    {" "}
                    {item.precioMonedas}
                </p>

                <button
                    onClick={() =>
                        buyItem(
                            item.idItem
                        )
                    }
                >
                    Comprar
                </button>

            </div>
        ))
    }

</div>

            </div>

        </div>
</>

        
    )
}

export default Market
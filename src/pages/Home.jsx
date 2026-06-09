import { useNavigate } from "react-router-dom"

import "../styles/home.css"
import Navbar from "../components/Navbar"

function Home() {

    const navigate = useNavigate()

    const categories = [

        "adivinanzas",

        "matematicos",

        "logica",

        "graficos"
    ]

    const selectCategory = (category) => {

        navigate(`/game/${category}`)
    }

    return (

        <>

            <Navbar />

            <div className="home-container">

                <div className="home-card">

                    <h1 className="home-title">
                        REALMIND
                    </h1>

                    <p className="home-subtitle">
                        Elige una categoría
                    </p>

                    <div className="category-list">

                        {
                            categories.map((category) => (

                                <button

                                    key={category}

                                    className="category-btn"

                                    onClick={() =>
                                        selectCategory(category)
                                    }
                                >

                                    {category}

                                </button>
                            ))
                        }

                    </div>

                </div>

            </div>

        </>
    )
}

export default Home
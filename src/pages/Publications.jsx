import {
    useEffect,
    useState
} from "react"

import "../styles/publications.css"
import Navbar from "../components/Navbar"

function Publications() {

    const [posts, setPosts] =
        useState([])

    const [content, setContent] =
        useState("")

    const user =
        JSON.parse(
            localStorage.getItem("user")
        )

    const loadPosts = () => {

        fetch(
            "http://localhost:3000/api/publications"
        )

        .then((response) =>
            response.json()
        )

        .then((data) =>
            setPosts(data)
        )
    }

    useEffect(() => {

        loadPosts()

    }, [])

    const createPost = async () => {

        if (!content.trim()) return

        await fetch(
            "http://localhost:3000/api/publications",
            {
                method: "POST",

                headers: {
                    "Content-Type":
                        "application/json"
                },

                body: JSON.stringify({

                    idUsuario:
                        user.idUsuario,

                    contenido:
                        content
                })
            }
        )

        setContent("")

        loadPosts()
    }

    const likePost = async (id) => {

    const response = await fetch(

        `http://localhost:3000/api/publications/like/${id}`,

        {
            method: "PUT",

            headers: {
                "Content-Type":
                    "application/json"
            },

            body: JSON.stringify({

                idUsuario:
                    user.idUsuario
            })
        }
    )

    const data =
        await response.json()

    if (!response.ok) {

        alert(data.message)

        return
    }

    loadPosts()
}

    return (
        <>
    <Navbar />

    <div className="posts-container">

            <div className="new-post">

                <textarea

                    value={content}

                    onChange={(e) =>
                        setContent(
                            e.target.value
                        )
                    }

                    placeholder="¿Qué estás pensando?"
                />

                <button
                    onClick={createPost}
                >
                    Publicar
                </button>

            </div>

            {

                posts.map((post) => (

                    <div

                        key={
                            post.idPublicacion
                        }

                        className="post-card"
                    >

                        <h3>
                            {post.nombre}

                            {
                                post.apodoActivo &&
                                post.apodoActivo !== "Ninguno" &&
                                `, ${post.apodoActivo}`
                            }
                        </h3>

                        <small>
                            {
                                new Date(
                                    post.fechaPublicacion
                                ).toLocaleString()
                            }
                        </small>

                        <p>
                            {post.contenido}
                        </p>

                        <button

                            onClick={() =>
                                likePost(
                                    post.idPublicacion
                                )
                            }
                        >

                            ❤️ {post.likes}

                        </button>

                    </div>
                ))
            }

        </div>
</>

        
    )
}

export default Publications
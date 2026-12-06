import { useLocation, useNavigate } from "react-router"

import { useState, useEffect } from "react"

import Message from "../components/Message"
import LinkBtn from "../layout/LinkBtn"
import styles from "./Projects.module.css"
import Cards from "../components/Cards"
import Loading from "../layout/Loading"

function Projects() {

    const [projects, setProjects] = useState([])
    const [removeLoading, setRemoveLoading] = useState(false)
    const [removwMessage, setRemoveMessage] = useState('')

    const location = useLocation()
    const navigate = useNavigate()

    // guarda a mensagem uma vez, no primeiro render
    const [message] = useState(location.state?.message || '')

    // limpa o state do histórico pra não voltar no F5
    useEffect(() => {
        if (location.state?.message) {
            navigate(location.pathname, { replace: true, state: null })
        }
    }, [])

    useEffect(() => {
        setTimeout(() => {
            fetch("http://localhost:5000/projects", {
                method: "GET",
                headers: { 'Content-Type': 'application/json' },
            })
                .then((resp) => resp.json())
                .then((data) => {
                    setProjects(data)
                    setRemoveLoading(true)
                })
                .catch((err) => {
                    console.log(err)
                    setRemoveLoading(true)
                })
        }, 2000)
    }, [])

    function removeCard(id) {
        fetch(`http://localhost:5000/projects/${id}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' },
        })
            .then((resp) => resp.json())
            .then(() => {
                setProjects(projects.filter((project) => project.id !== id))

                setRemoveMessage('')
                setTimeout(() => setRemoveMessage('Projeto removido com sucesso!'), 0)

            })
            .catch((err) => console.loh(err))
    }

    return (
        <>
            <section id="cont-projetos">
                {message && <Message type="success" msg={message} />}
                {removwMessage && <Message type="success" msg={removwMessage} />}
                <div className={styles.myprojects} >
                    <h1>Meus projetos</h1>
                    <LinkBtn to="/newproject" text="Criar projeto" />
                </div>
                <div id={styles.projetos_container}>
                    {projects.length > 0 &&
                        projects.map((project) => (
                            <Cards
                                name={project.name}
                                id={project.id}
                                budget={project.budget}
                                category={project.category.name}
                                key={project.id}
                                handleRemove={removeCard}
                            />
                        ))
                    }
                    {!removeLoading && [1, 2, 3, 4].map((n) => <Loading key={n} />)}
                </div>
            </section>
        </>
    )
}

export default Projects
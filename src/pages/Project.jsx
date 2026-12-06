import { v4 as uuidv4 } from 'uuid'

import styles from './Project.module.css'
import Form from "../components/Form.jsx"

import { useParams } from 'react-router'
import { useState, useEffect } from 'react'

import Message from '../components/Message.jsx'
import ServiceForm from '../components/ServiceForm.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import Loading from '../layout/Loading.jsx'

function Project() {

    const [project, setProject] = useState(null)
    const { id } = useParams()
    const [showProject, setShowProject] = useState(false)
    const [services, setServices] = useState(null)
    const [showForm, setShowForm] = useState(false)
    const [message, setMessage] = useState()
    const [removeLoading, setRemoveLoading] = useState(false)
    const [type, setType] = useState()

    useEffect(() => {
        fetch(`http://localhost:5000/projects/${id}`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
        })
            .then((resp) => resp.json())
            .then((data) => {
                setProject(data) // o projeto aparece na hora

                // os serviços aparecem depois, então o skeleton fica visível
                setTimeout(() => {
                    setServices(data.services)
                    setRemoveLoading(true)
                }, 4000)
            })
            .catch((err) => {
                console.log(err)
                setRemoveLoading(true)
            })
    }, [id])

    function editPost(project) {

        setMessage('')

        if (Number(project.budget) < Number(project.cost)) {

            setMessage("O orçamento não pode ser menor que o custo do projeto")
            setType('error')
            return false
        }

        fetch(`http://localhost:5000/projects/${project.id}`, {
            method: "PATCH",
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(project)
        })
            .then(resp => resp.json())
            .then((data) => {
                setProject(data)
                setShowProject(false)
                setMessage("Projeto atualizado!")
                setType('success')
            })
            .catch((err) => console.log(err))
    }

    // Project.jsx
    function createService(project) {
        setMessage('')

        const lastService = project.services[project.services.length - 1]
        lastService.id = uuidv4()

        const newCost = parseFloat(project.cost) + parseFloat(lastService.cost)

        if (newCost > parseFloat(project.budget)) {
            setMessage('Orçamento ultrapassado, verifique o valor do serviço')
            setType('error')
            project.services.pop()
            return false
        }

        project.cost = newCost


        fetch(`http://localhost:5000/projects/${project.id}`, {
            method: "PATCH",
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(project)
        })
            .then(resp => resp.json())
            .then((data) => {
                setProject(data)
                setServices(data.services)
                setShowForm(false)

            })
            .catch(err => console.log(err))

    }

    function removeService(id, cost) {
        const servicosUptade = project.services.filter(
            (service) => service.id !== id
        )

        const projectUpdated = project

        projectUpdated.services = servicosUptade
        projectUpdated.cost = parseFloat(projectUpdated.cost) - parseFloat(cost)


        fetch(`http://localhost:5000/projects/${project.id}`, {
            method: "PATCH",
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(projectUpdated)
        })
            .then((resp => resp.json()))
            .then((data) => {
                setProject(projectUpdated)
                setServices(servicosUptade)
                setMessage('Serviço rmovido com sucesso!')
                setType('success')
            })
            .catch((err => console.log(err)))
    }

    function toggleProject() {
        setShowProject(!showProject)
    }
    function toggleForm() {
        setShowForm(!showForm)
    }

    return (
        <>
            {project ? (
                <section className={styles.project_details}>
                    <div className={styles.cont_details}>
                        {message && <Message type={type} msg={message} />}
                        <h1>Projeto: {project.name}</h1>
                        <button className={styles.btn} onClick={toggleProject}>
                            {!showProject ? 'Editar projeto' : 'Fechar'}
                        </button>
                        {!showProject ? (
                            <div className={styles.project_info}>
                                <p>
                                    <span>Categoria:</span> {project.category.name}
                                </p>
                                <p>
                                    <span>Total do orçamento:</span> R$ {project.budget}
                                </p>
                                <p>
                                    <span>Total do Utilizado:</span> R$ {project.cost}
                                </p>
                            </div>
                        ) : (
                            <div className={styles.project_info}>
                                <Form handleSubmit={editPost} btnText='Concluir edição' projectData={project} />
                            </div>
                        )}
                    </div>
                    <div className={styles.service_form_cont}>
                        <h2>Adicione serviços</h2>
                        <button className={styles.btn} onClick={toggleForm}>
                            {!showForm ? 'Adicionar serviço' : 'Fechar'}
                        </button>
                        <div className={styles.project_info}>
                            {showForm && (
                                <ServiceForm
                                    handleSubmit={createService}
                                    btnText="Adicionar serviço"
                                    projectData={project}
                                />
                            )}
                        </div>
                    </div>
                    <h2>Serviços</h2>
                    <div className={styles.cont_cards}>
                            {project.services?.length === 0 ? (
                                <p>Não há serviços no momento</p>
                            ) : !removeLoading ? (
                                [1, 2].map((n) => <Loading key={n} />)
                            ) : (
                                services?.map((service) => (
                                    <div>
                                        <ServiceCard
                                            id={service.id}
                                            name={service.name}
                                            cost={service.cost}
                                            description={service.description}
                                            key={service.id}
                                            handleRemove={removeService}
                                        />
                                    </div>
                                ))
                            )}
                    </div>
                </section>
            ) : (
                <Loading />
            )}
        </>
    )
}

export default Project
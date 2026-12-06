import { useNavigate } from "react-router"
import Form from "../components/Form.jsx"

function NewProject() {

    const navigate = useNavigate()

    function creatPost(project) {

        // inicializar cost e serviços
        project.cost = 0
        project.services = []

        fetch("http://localhost:5000/projects", {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(project),
        })
        .then((resp) => resp.json())
        .then((data) => {
            console.log(data)
            navigate("/projects", { state: { message: "Projeto criado com sucesso!" } })
        })    
        .catch((err) => console.log(err) )

    }

    return(
        <>
            <section id="new-projetos">
                <h1>Criar pojetos</h1>
                <p>Crie seu projetos lojo abaixo</p>
                <Form btnText="Criar" handleSubmit={creatPost} />
            </section>
        </>    
    )
}

export default NewProject
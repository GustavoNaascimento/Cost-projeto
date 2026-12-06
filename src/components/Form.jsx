import { useState, useEffect } from "react"

import Input from "../form_components/Input.jsx"
import Select from "../form_components/Select.jsx"
import Submit from "../form_components/Submit.jsx"

function Form({ btnText, handleSubmit, projectData }) {

    const [categories, setCategories] = useState([])
    const [project, setProject] = useState(projectData || {})


    useEffect(() => {
        fetch("http://localhost:5000/categories", {
        method: "GET",
        headers: {
            'Content-Type': 'application/json'
        }
    })
        .then((resp) => resp.json())
        .then((data) => setCategories(data))
        .catch(err => console.log(err))
    }, [])
    
    // chamada da função submit
    const submit = (e) => {
        e.preventDefault()
        handleSubmit(project)
    }

    function handleChange(e) {
        setProject({ ...project, [e.target.name]: e.target.value })
    }
    
    function handleCategory(e) {
        setProject({ ...project,
            category: {
                id: e.target.value,
                name: e.target.options[e.target.selectedIndex].text,
            },
        })
    }
    
    return (
        <>
            <form id="form_cont" onSubmit={submit}>
            <Input
                type="text"
                text="Nome do projeto"
                name="name"
                placeholder="Insira o nome do projeto"
                handleoOnChange={handleChange}
                value={project.name ? project.name : ''}
            />
            <Input
                type="number"
                text="Valor do projeto"
                name="budget"
                placeholder="Insira o valor do projeto"
                handleoOnChange={handleChange}
                value={project.budget ? project.budget : ''}
            />                
                <Select 
                name="category_id"
                text="Selecione uma categoria"
                option={categories}
                handleoOnChange={handleCategory}
                value={project.category ? project.category.id : ''}
                />
                <Submit type="submit" text={btnText}/>
            </form>
        </>
    )
}

export default Form
import { useState } from 'react'

import Submit from '../form_components/Submit.jsx'
import Input from '../form_components/Input'

function ServiceForm({ handleSubmit, btnText, projectData }) {

    const [service, setSrevice] = useState()

    function handleChange(e) {
        setSrevice({ ...service, [e.target.name]: e.target.value })
    }

    function submit(e) {
        e.preventDefault()
        projectData.services.push(service)
        handleSubmit(projectData)
    }

    return (
        <>
            <form onSubmit={submit}>
                <Input
                    type="text"
                    text="Nome do serviço"
                    name="name"
                    placeholder="Escreva o nome do serviço"
                    handleoOnChange={handleChange}
                />
                <Input
                    type="number"
                    text="Custo do serviço"
                    name="cost"
                    placeholder="Insira o custo do serviço"
                    handleoOnChange={handleChange}
                />
                <Input
                    type="text"
                    text="Descrição do serviço"
                    name="description"
                    placeholder="Descreva o serviço"
                    handleoOnChange={handleChange}
                />
                <Submit type="submit" text={btnText} />
            </form>
        </>
    )
}

export default ServiceForm
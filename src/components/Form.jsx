import Input from "../form_components/Input.jsx"
import Select from "../form_components/Select.jsx"
import Submit from "../form_components/Submit.jsx"

function Form({ btnText }) {
    return (
        <>
            <form id="form_cont">
                <Input
                type="text"
                text="Nome do projeto"
                nome="Nome"
                placeholder="Insira o nome do projeto" 
                />
                <Input
                type="number"
                text="Valor do projeto"
                name="valor"
                placeholder="Insira o valor do projeto"
                />
                <Select name="category_id" text="Selecione uma categoria" />
                <Submit type="submit" text={btnText}/>
            </form>
        </>
    )
}

export default Form
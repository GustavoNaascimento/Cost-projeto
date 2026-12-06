# 💰 Costs — Gerenciador de Projetos e Orçamentos

Aplicação web em **React** para criar projetos, definir um orçamento para cada um e controlar os custos adicionando serviços. O sistema impede que o total gasto ultrapasse o orçamento definido.

Projeto desenvolvido para praticar React, rotas com `react-router`, consumo de API REST e componentização.

---

## 📌 Funcionalidades

- Criar projetos informando **nome**, **orçamento** e **categoria**
- Listar todos os projetos em cards
- Editar os dados de um projeto
- Excluir projetos
- Adicionar **serviços** a um projeto (nome, custo e descrição)
- Remover serviços (o custo é descontado automaticamente do total utilizado)
- Validações de orçamento:
  - o orçamento não pode ser menor que o custo atual do projeto
  - não é possível adicionar um serviço que faça o custo passar do orçamento
- Mensagens de sucesso e erro que somem sozinhas
- Efeito de *loading* (skeleton) enquanto os dados carregam
- Navegação entre páginas sem recarregar (SPA)

---

## 🛠️ Tecnologias utilizadas

| Tecnologia | Uso |
| --- | --- |
| [React 19](https://react.dev/) | Biblioteca principal da interface |
| [Vite](https://vite.dev/) | Ambiente de desenvolvimento e build |
| [React Router](https://reactrouter.com/) | Rotas e navegação |
| [json-server](https://github.com/typicode/json-server) | API REST falsa (backend simulado) |
| [React Icons](https://react-icons.github.io/react-icons/) | Ícones |
| [uuid](https://github.com/uuidjs/uuid) | Geração de IDs únicos para os serviços |
| CSS Modules | Estilização com escopo por componente |
| ESLint | Padronização e análise do código |

---

## 📁 Estrutura de pastas

```
project-costs/
├── db.json                  # "Banco de dados" usado pelo json-server
├── index.html
├── vite.config.js
├── eslint.config.js
├── package.json
└── src/
    ├── main.jsx             # Ponto de entrada e definição das rotas
    ├── App.jsx              # Layout base (Navegação + conteúdo + Rodapé)
    ├── index.css            # Estilos globais
    ├── assets/              # Imagens (logo e capa)
    ├── components/          # Componentes reutilizáveis
    │   ├── Navegation.jsx   # Menu de navegação
    │   ├── Footer.jsx       # Rodapé
    │   ├── Form.jsx         # Formulário de projeto (criar/editar)
    │   ├── ServiceForm.jsx  # Formulário de serviço
    │   ├── Cards.jsx        # Card de projeto
    │   ├── ServiceCard.jsx  # Card de serviço
    │   └── Message.jsx      # Mensagem de sucesso/erro
    ├── form_components/     # Campos de formulário
    │   ├── Input.jsx
    │   ├── Select.jsx
    │   └── Submit.jsx
    ├── layout/              # Componentes de layout
    │   ├── LinkBtn.jsx      # Botão em formato de link
    │   └── Loading.jsx      # Skeleton de carregamento
    └── pages/               # Páginas da aplicação
        ├── Home.jsx
        ├── Projects.jsx     # Lista de projetos
        ├── NewProject.jsx   # Criação de projeto
        ├── Project.jsx      # Detalhes, edição e serviços
        ├── Company.jsx
        └── Contatc.jsx
```

---

## 🧭 Rotas

| Rota | Página | Descrição |
| --- | --- | --- |
| `/` | Home | Tela inicial com botão para criar projeto |
| `/projects` | Projects | Lista de todos os projetos |
| `/newproject` | NewProject | Formulário de criação de projeto |
| `/project/:id` | Project | Detalhes do projeto, edição e gerenciamento de serviços |
| `/company` | Company | Página da empresa (em construção) |
| `/contact` | Contact | Página de contato (em construção) |

---

## 🔌 API (json-server)

O backend é simulado com o `json-server`, usando o arquivo `db.json` e rodando em `http://localhost:5000`.

| Método | Endpoint | Ação |
| --- | --- | --- |
| `GET` | `/projects` | Lista os projetos |
| `GET` | `/projects/:id` | Busca um projeto |
| `POST` | `/projects` | Cria um projeto |
| `PATCH` | `/projects/:id` | Atualiza projeto/serviços |
| `DELETE` | `/projects/:id` | Remove um projeto |
| `GET` | `/categories` | Lista as categorias |

### Exemplo de projeto no `db.json`

```json
{
  "id": "mh2kkFusH2s",
  "name": "Meu projeto",
  "budget": "10000",
  "category": { "id": "2", "name": "Designer" },
  "cost": 300,
  "services": [
    {
      "id": "5500a738-1b08-4839-bd4f-e196dd279253",
      "name": "Logo",
      "cost": "300",
      "description": "Criação da identidade visual"
    }
  ]
}
```

**Categorias disponíveis:** Desenvolvimento, Designer, Planejamento e Logística.

---

## 🚀 Como executar o projeto

### Pré-requisitos

- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- npm

### Passo a passo

1. Clone o repositório:

```bash
git clone https://github.com/SEU-USUARIO/project-costs.git
cd project-costs
```

2. Instale as dependências:

```bash
npm install
```

3. Inicie a API (json-server) em um terminal:

```bash
npm run backend
```

4. Em **outro terminal**, inicie o front-end:

```bash
npm run dev
```

5. Acesse no navegador o endereço exibido pelo Vite (normalmente `http://localhost:5173`).

> ⚠️ O front-end e a API precisam estar rodando ao mesmo tempo. Sem o `npm run backend`, os projetos não serão carregados.

---

## 📜 Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run backend` | Inicia o json-server na porta 5000 |
| `npm run build` | Gera a versão de produção |
| `npm run preview` | Visualiza a build de produção |
| `npm run lint` | Executa o ESLint |

---

## 🔄 Como funciona o controle de custos

1. Ao criar um projeto, o custo (`cost`) começa em `0` e a lista de serviços em `[]`.
2. Ao adicionar um serviço, o sistema soma o custo dele ao custo atual do projeto.
3. Se o novo total passar do orçamento, o serviço **não é adicionado** e uma mensagem de erro é exibida.
4. Ao remover um serviço, o custo dele é subtraído do total utilizado.
5. Ao editar o projeto, o novo orçamento não pode ser menor que o custo já utilizado.

---

## 🚧 Melhorias futuras

- Implementar as páginas **Empresa** e **Contato**
- Adicionar validação de campos obrigatórios nos formulários
- Usar variável de ambiente para a URL da API em vez de `localhost:5000` fixo
- Evitar que o orçamento e os custos sejam salvos como texto (converter para número)
- Adicionar tratamento visual de erros quando a API estiver offline
- Deploy da aplicação

---

## 👨‍💻 Autor

Desenvolvido por **Gustavo** — estudante de Análise e Desenvolvimento de Sistemas.

- GitHub: [@SEU-USUARIO](https://github.com/SEU-USUARIO)
- LinkedIn: [seu-perfil](https://linkedin.com/in/seu-perfil)

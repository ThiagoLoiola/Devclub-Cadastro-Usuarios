import { Title, Container, Form, ContainerInputs, InputLabel, Input } from "./styles"
import Button from "../../components/Button"
import TopBackground from "../../components/TopBackground"
import { Navigate, useNavigate } from "react-router-dom"
import { useRef } from "react"
import api from "../../services/api"



function Home() {
 const inputName = useRef()
 const inputAge = useRef()
 const inputEmail = useRef()

 const navigate = useNavigate()

  async function registerNewUser() {
   await api.post('/usuarios', {
    email: inputEmail.current.value,
    age: parseInt(inputAge.current.value),
    name: inputName.current.value,
  })

 }

  return (

    <Container>

      <TopBackground />


      <Form>
        <Title>Cadastrar Usuarios</Title>

        <ContainerInputs>
            <div>
              <InputLabel>Nome<span> *</span></InputLabel>
              <Input type = 'text' placeholder = 'Nome do Usuario' ref={inputName} /> 
            </div>

            <div>
              <InputLabel>Idade<span> *</span></InputLabel>
<             Input type = 'number' placeholder = 'Idade do Usuario' ref={inputAge} />  
            </div>
            
            </ContainerInputs>

            <div style={{width: '100%'}}>
              <InputLabel>E-mail<span> *</span></InputLabel>
              <Input type = 'email' placeholder = 'E-mail do Usuario' ref={inputEmail} />
            </div>
            
        
        <Button type="button" onClick={registerNewUser} theme = "primary">Cadastrar Usuario</Button>
      </Form>

      <Button type="button" onClick ={() => navigate('/lista-de-usuarios')}>Ver Lista de Usuarios</Button>
    </Container>

  )
}

export default Home

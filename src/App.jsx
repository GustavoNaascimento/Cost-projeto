import { Outlet } from "react-router"
import Navegation from "./components/Navegation"
import Footer from "./components/Footer"

function App() {
  return (
    <>
      <Navegation />
      <main>
        <Outlet />
      </main>
      <Footer/>
    </>
  )
}

export default App

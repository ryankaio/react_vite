import Footer from './componentes/Footer'
import './App.css'
import Cabecalho from './componentes/Cabecalho'
import BemVindo from './componentes/BemVindo'
import SecaoHabitos from './componentes/SecaoHabitos'
import HabitList from './componentes/HabitList'
import Contador from './componentes/contador'



function App() {
  return(
    <div>
      <Cabecalho/>
      <BemVindo nomeUsuario= "Turma iteam"/>
      <SecaoHabitos titulo="Meus Habitos"/>
      <HabitList/>
      <SecaoHabitos/>
      <Footer/>
    </div>
  )
  
}

export default App

import Footer from './componentes/Footer'
import './App.css'
import Cabecalho from './componentes/Cabecalho'
import BemVindo from './componentes/BemVindo'





function App() {
  return (
    <div>
      <Cabecalho />
      <BemVindo nomeUsuario="turma iteam" totalHabitos={5} />
      <Footer />
    </div>
  );
}

export default App

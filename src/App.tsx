
//import { useState } from "react"
import './App.css'
// import MyButton from './components/MyButton'
// import Card from './components/Card'
// import Lista from './components/Lista';
// import CounterButton from './components/CounterButton';
//import FormNoControlado from './components/FormNoControlado';
// import FormControlado from './components/FormControlado';
// import UsoUseEfecct from './components/UsoUseEfecct';
//import Modal from './components/Modal';
import UsoApi from './components/UsoApi';

function App() {

  {/* //para ejemplo de limpieza de useEffect */ }
  // const [isOpen, setIsOpen] = useState(true)

  return (
    <>
      <div className='container mx-auto'>

        {/* <Card /> */}
        {/* <MyButton /> */}
        {/* <Lista /> */}
        {/* <CounterButton />  */}
        {/* <FormNoControlado /> */}
        {/* <FormControlado /> */}
        {/* <UsoUseEfecct /> */}


        {/* //para ejemplo de limpieza de useEffect */}
        {/* <button className="btn btn-primary" onClick={() => setIsOpen(!isOpen)}>
          {
            isOpen ? "Cerrar" : "Abrir"
          }
        </button> */}

        {/* el modal lo mostramos cuando el open sea true */}
        {/* {isOpen && <Modal />} */}

        {/* ejercicio uso de Api */}
        <UsoApi />


      </div>


    </>

  );


};

export default App

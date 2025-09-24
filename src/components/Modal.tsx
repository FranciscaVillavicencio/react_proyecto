import { useEffect } from "react"


// en el siguiente ejecicio la idea es crear un modal que se muestre cuando pinche un btn pero que ademas tenga un timer

const Modal = () => {

    useEffect(() => {

        //timer
        const timer = setInterval(() => {
            console.log("me ejecuto cada segundo")
        }, 1000)


        // la funcion que nosotros pasamos como primer argumento, tambien puede retirnar una funcioon de limpieza
        // se ejecuta cuando se desmonta el componente
        return () => {
            clearInterval(timer)
            console.log("temporizador detenido")
        }

    }, [])

    return (
        <>
            <div className="alert alert-warning">Este es un mensaje</div>


        </>
    )
}

export default Modal
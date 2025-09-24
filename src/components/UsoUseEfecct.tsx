import { useEffect, useState } from "react"

const UsoUseEfecct = () => {

    const [count, setCount] = useState(0)

    // hook que necesita una funcion de callback, callback es simplemente una función que le pasas a otra función para que se ejecute más tarde.
    // Se ejecuta al momento de montar el componente
    // Recibe como segundo argumento un array de dependencias [], que si esta vacio, useEfect solo se ejecutara 1 vez, pero tambien puede servir para hacer seguimiento a otros datos
    useEffect(() => {
        console.log("El componente esta listo")
    }, [])


    return (

        <>
            <div>Uso UseEfecct</div>
            {/*en el onClick usamos una funcion de callBack o anonima porque utiliza argumentos (count+1) */}
            <button onClick={() => setCount(count + 1)}> Incrementar:{count}</button>
        </>

    )
}

export default UsoUseEfecct
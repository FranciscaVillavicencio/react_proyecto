import { useState } from "react"

const CounterButton = () => {

    const [counter, setCounter] = useState(0);

    const handleClickIncrement = () => {

        const newValor = counter + 1
        setCounter(newValor)

    }



    return (
        <button onClick={handleClickIncrement} >BTN CONTADOR {counter}</button>
    )
}

export default CounterButton
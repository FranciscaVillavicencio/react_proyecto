
const MyButton = () => {

    const handleClick = (message: string) => {
        alert(message)

    };

    return (
        <button
            // si la funcion tiene parametros como en este caso que es un mensaje, se debe  agregar una funcion anonima antes
            onClick={() => handleClick("mensaje desde el btn")}
        >
            My button</button>
    );
};

export default MyButton
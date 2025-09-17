import { useRef, type FormEvent } from "react"


// formulario con formData

const FormNoControlado = () => {


    //para tener referencias a todos los input
    const formExample = useRef(null)

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();


        //validamos en caso que formExample no exista, esto evita la alerta de typescript 
        if (!formExample.current) return

        //le pasamos la referencia : formExample.current al FormData
        const formData = new FormData(formExample.current)

        // en el get va lo que se agrego en el name del input
        const username = formData.get("username");
        const color = formData.get("color");

        //con !! accept nos devolvera un booleano
        const accept = !!formData.get("accept");

        console.log({ username, color, accept })
        //AVERIGUAR, AHORA ESTAMOS TRAYENDO CADA UNO DE LOS VALORES DE LOS INPUT, PERO HAY UNA FORMA DE TRAER TODA LA INFORMACION COMO OBJETO algo como conformEntries
    }

    return (
        <>
            <div>
                <span>Form No Controlado</span>
                <form
                    onSubmit={handleSubmit}
                    // ahora la referencia esta en el formulario completo
                    ref={formExample}
                >

                    {/* //cada input con formDate debe tener un name para poder acceder a su informacion*/}
                    <input
                        type="text"
                        name="username"
                        placeholder="ingresa tu nombre">

                    </input>

                    <br />

                    <select name="color" defaultValue={""}>
                        <option value="" disabled>Selecciona un color</option>
                        <option value="red">Rojo</option>
                        <option value="azul">Azul</option>
                        <option value="verde">Verde</option>
                    </select>

                    <br />

                    <label>
                        <input
                            type="checkbox"
                            name="accept"></input>
                        acepta las condiciones
                    </label>
                    <br />

                    <button type="submit"> Enviar </button>
                </form>
            </div>
        </>
    )
}

export default FormNoControlado



// const FormNoControlado = () => {

//     // para hacer referencia al input usamos un hook llamado useRef
//     // useRef se inicializa en null.
//     const inputRef = useRef<HTMLInputElement>(null)

//     const handleSubmit = (e: FormEvent) => {
//         e.preventDefault();
//         console.log("formulario procesado");
//         console.log(inputRef.current?.value)
//     }

//     return (
//         <>
//             <div>
//                 <span>Form No Controlado</span>
//                 <form onSubmit={handleSubmit}>
//                     <input
//                         type="text"
//con el inputRef tenemos una referencia a este elemento del DOM y podemos aacceder a su informacion
//                         ref={inputRef}>
//                     </input>
//                     <button type="submit"> Enviar </button>
//                 </form>
//             </div>
//         </>
//     )
// }

// export default FormNoControlado

//en los formularios controlados los valores de los campos se controlan por el estado del componente
//los formularios controlados ocupan menos recursos
// trabajamos las validaciones del formulario pero de manera "nativa" sin usar libreria

import { useState, type FormEvent } from "react"



const FormControlado = () => {


    //creamos los estados para los input 
    const [username, setUsername] = useState("");
    const [color, setColor] = useState("");
    const [accept, setAccept] = useState<boolean>(false);


    // esto nos servira para ver si el usuario esta en ese input o se movio
    const [touched, setTouched] = useState({
        username: false,
        color: false,
        accept: false
    })


    // esta keyof typeof touched es una forma de hacer mas dinamico esta seccion 
    const handleBlur = (field: keyof typeof touched) => {
        // forma mas segura de modificar estados
        setTouched((prev) => ({
            // lo que le digo es : coloca los mismos datos que tengo originalmente username: false,  color: false, accept: false, pero cambialos a true
            ...prev,
            [field]: true
        }));

    };


    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();

        // cuando envie el formulario con submit tambien me gustaria validar
        setTouched({
            username: true,
            color: true,
            accept: true
        })


        // se enviara siempre y cuando se pasen las validaciones
        if (username.length >= 3 && color !== "" && accept) {
            alert("enviando informacion")
        }

        console.log({ username, color, accept })
    }

    return (
        <>
            <div className="container mx-auto">
                <span>Form No Controlado</span>
                <form
                    onSubmit={handleSubmit}
                >

                    <div className="mb-3">
                        <input
                            type="text"
                            placeholder="Your name"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            //validacion con bootstrap
                            className={`form-control ${touched.username && (
                                username.length >= 3 ? "is-valid" : "is-invalid"
                            )
                                }`}
                            onBlur={() => handleBlur("username")}
                        />

                        <div className="invalid-feedback"> El user name debe tener mínimo 3 carácteres</div>
                    </div>


                    <div className="mb-3">
                        <select value={color} onChange={(e) => setColor(e.target.value)}
                            onBlur={() => handleBlur("color")}
                            className={
                                `form-select ${touched.color && (
                                    color != "" ? "is-valid" : "is-invalid"
                                )}
                                `

                            }
                        >
                            <option value="" disabled >Selecciona un color</option>
                            <option value="red">Rojo</option>
                            <option value="azul">Azul</option>
                            <option value="verde">Verde</option>
                        </select>

                        <div className="invalid-feedback"> Color obligatorio</div>
                    </div>


                    <div className="mb-3 form-check">
                        <input
                            type="checkbox"
                            checked={accept}
                            onChange={(e) => setAccept(e.target.checked)}
                            className={`form - check - input ${touched.accept && (accept ? "is-valid" : "is-invalid")}`}
                            onBlur={() => handleBlur("accept")}
                        />
                        <label className="form-check-label">acepta las condiciones</label>

                        <div className="invalid-feedback"> Debes aceptar los términos</div>
                    </div>

                    <button type="submit" className="btn btn-primary">Enviar</button>
                </form>
            </div>
        </>
    )
}

export default FormControlado





// const FormControlado = () => {

//     const [username, setUsername] = useState("");


//     return (
//         <>

//             <div>Form Controlado</div>
//             <input
//                 type="text"
//                 value={username} // estado
//                 onChange={(e) => setUsername(e.target.value)} //funcion que modifica el estado
//             />
//             <p>{username}</p>

//         </>

//     )
// }

// export default FormControlado
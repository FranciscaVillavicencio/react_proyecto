
const Card = () => {


    const user = {
        username: "Lucas",
        email: "lucas@gmail.com",
        imagenUrl: "https://i.pravatar.cc/150?img=9",
        loggedIn: true
    }


    // destructuring de objetos

    const { username, email, imagenUrl, loggedIn } = user;


    // el operador ! niega el valor, entonces significa “el usuario no está logueado
    if (!loggedIn) {
        return (
            <p> Sin inicio de sesion</p>
        )
    }


    return (
        <>

            {/* //Una forma de evaluacion */}
            {/* <h1>hello {user.username ? user.username : "Anonimo"}</h1> */}

            {/* //Otra forma de evaluacion */}
            {username && (
                <div>
                    <h1>hello {username ? username : "Anonimo"}</h1>
                    <span>Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Sapiente tenetur itaque molestias dolore harum? </span>
                </div>
            )}


            <h2>{email}</h2>
            <img src={imagenUrl} alt={`image-${username}`}></img>


        </>
    )
}

export default Card
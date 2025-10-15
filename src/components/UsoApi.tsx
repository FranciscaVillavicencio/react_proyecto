// import { useEffect, useState } from "react"
import { useFetch } from "../hooks/useFetch";

interface Todo {
    userId: number;
    id: number;
    title: string;
    completed: boolean;
}



const UsoApi = () => {

    // const [todo, setTodo] = useState<Todo | null>(null);
    // const [isLoading, setIsLoading] = useState(true);

    // // para manejo de errores
    // const [error, setError] = useState<null | string>(null);


    //useEffect recibe una funcion de callback y un array vacio como segundo argumento
    // Fetch con then y catch
    // useEffect(() => {

    //     //para consumir una api externa usamos algo de js que se llama fetch, que es un metodo que vive en el navegador para hacer peticiones externas
    //     fetch("https://jsonplaceholder.typicode.com/todos/10000000")
    //         //fetch nos devuelve una promesa, que se pueden consumir con async o await o then y catch
    //         // la promesa devuelve una respuesta, que nosotros la retornamos en json
    //         .then((res) => {
    //             if (res.ok) return res.json();

    //             // el texto de throw new Error viajara  al catch al e
    //             throw new Error("404 en la API");
    //         })
    //         // el json es otra promesa que debemos consumirla
    //         .then((data: Todo) => {
    //             console.log(data);
    //             //setTodo recibe la data externa
    //             setTodo(data);
    //             setIsLoading(false);
    //         })

    //         // captura cualquier excepcion
    //         .catch((e: unknown) => {
    //             if (e instanceof Error) {
    //                 setError(e.message);
    //                 return;
    //             }
    //             console.log(e);
    //             setError("error mas grave....")
    //         })

    //         // si alguna de las promesas falla pasa por el finaly
    //         .finally(() => {
    //             setIsLoading(false);

    //         });


    //     // en la consola data se vera dos veces porque en el main estamos ocupando strictMode, que hace verificaciones adiocionales
    // }, [])




    // Fetch con then y catch
    // REGLA: useEffect no puede recibir una funcion de callback que retorne una promesa
    // el useEffect solor recibe una funcion con una respuesta vacia o una funcion de limpieza
    // useEffect(() => {

    //     const fetchData = async () => {
    //         try {
    //             const res = await fetch("https://jsonplaceholder.typicode.com/todos/1")
    //             if (!res.ok) throw new Error("404 en la API");
    //             const data = (await res.json()) as Todo;
    //             setTodo(data);
    //         } catch (e: unknown) {
    //             if (e instanceof Error) {
    //                 setError(e.message);
    //                 return;
    //             }
    //             console.log(e);
    //             setError("error mas grave....")
    //         } finally {
    //             setIsLoading(false);
    //         }
    //     };


    //     fetchData();

    //     // en la consola data se vera dos veces porque en el main estamos ocupando strictMode, que hace verificaciones adiocionales
    // }, [])


    // uso de Hook useFetch
    //useFetch<Todo> envio la interface
    const { data: todo, error, isLoading } = useFetch<Todo>("https://jsonplaceholder.typicode.com/todos/1")

    if (isLoading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>
    return (

        <>
            {/* <h1>Fetch</h1>
            <p>{todo?.title}</p>
            <p>{todo?.completed ? "completada" : "No completada"}</p> */}

            {/* PARA DESARROLLO */}

            <pre>{JSON.stringify(todo, null, 2)}</pre>

        </>

    )
}

export default UsoApi
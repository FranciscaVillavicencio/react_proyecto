import { useEffect, useState } from "react"

// este archivo exportara una funcion


export const useFetch = <T,>(url: string) => {

    const [data, setData] = useState<T | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    // para manejo de errores
    const [error, setError] = useState<null | string>(null);


    useEffect(() => {

        const fetchData = async () => {
            try {
                const res = await fetch(url)
                if (!res.ok) throw new Error("404 en la API");
                const data = (await res.json()) as T;
                setData(data);
            } catch (e: unknown) {
                if (e instanceof Error) {
                    setError(e.message);
                    return;
                }
                console.log(e);
                setError("error mas grave....")
            } finally {
                setIsLoading(false);
            }
        };


        fetchData();

        // en la consola data se vera dos veces porque en el main estamos ocupando strictMode, que hace verificaciones adiocionales
    }, [url])

    return { data, isLoading, error }

}
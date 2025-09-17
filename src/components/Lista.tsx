import ProductItem from "./ProductItem";

const Lista = () => {


    const products = [
        { title: "🍉", id: 1 },
        { title: "🍎", id: 2 },
        { title: "🍐", id: 3 },
    ];

    return (

        <>
            <div>Lista</div>

            <ul>

                {products.map((item) => (
                    <ProductItem
                        key={item.id}
                        title={item.title}
                        id={item.id}
                    />
                ))}

            </ul>

        </>

    )
}

export default Lista
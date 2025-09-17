

//interface es parte de typescript
interface Props {
    title: string,
    id: number,

}


//   destructuring
const ProductItem = ({ title, id }: Props) => {

    return (

        <>
            <li>{id} - {title}</li>
        </>

    )
}

export default ProductItem
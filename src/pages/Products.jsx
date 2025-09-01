import { Link, useNavigate } from "react-router-dom";

export const products = [
    {
        id: 1,
        name: "Casual Hoodie",
        description: "A soft cotton hoodie for everyday comfort.",
        price: "₹1,299",
        images: [
            "https://images.unsplash.com/photo-1523381210434-271e8be1f52b",
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
            "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb",
        ],
    },
    {
        id: 2,
        name: "Classic Sneakers",
        description: "Lightweight sneakers for casual wear.",
        price: "₹2,499",
        images: [
            "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f",
            "https://images.unsplash.com/photo-1519744792095-2f2205e87b6f",
            "https://images.unsplash.com/photo-1505685296765-3a2736de412f",
        ],
    },
    {
        id: 3,
        name: "Denim Jacket",
        description: "Trendy denim jacket with a modern fit.",
        price: "₹1,899",
        images: [
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
            "https://images.unsplash.com/photo-1520962918287-7448c2878f65",
            "https://images.unsplash.com/photo-1520333789090-1afc82db536a",
        ],
    },
];

const Products = () => {
    const navigate = useNavigate();
    const handleNavigate = (product) => {
        navigate(`/products/${product.id}`, {state:{ product} });
    }
    return (
        <div style={{ display: 'flex', justifyContent: "center" }}>

            <ul>
                {products.map(product => (
                    <li key={product.id} style={{cursor:'pointer'}} onClick={() => handleNavigate(product)}>
                        {product.name}
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Products
import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { ProductDetailsContext } from "../context/ProductDetailsContext ";

const ProductDetailsPage = () => {
    const { id } = useParams();
    const { productDetails, setProductDetails } = useContext(ProductDetailsContext);

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        setLoading(true);
        setError(null);


        if (productDetails && productDetails.id === Number(id)) {
            setProduct(productDetails);
            setLoading(false);
            return;
        }


        axios
            .get(`https://dummyjson.com/products/${id}`)
            .then((res) => {
                setProduct(res.data);
                setProductDetails(res.data);
            })
            .catch((err) => {
                setError("Product fetch error: " + err.message);
            })
            .finally(() => {
                setLoading(false);
            });
    }, [id, productDetails, setProductDetails]);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;
    if (!product) return <p>Product not found.</p>;

    return (
        <div className="container my-5">
            <h1>{product.title}</h1>
            <img
                src={product.images?.[0]}
                alt={product.title}
                style={{ maxWidth: "400px", objectFit: "contain" }}
            />
            <h3>${product.price}</h3>
            <p>{product.description}</p>
        </div>
    );
};

export default ProductDetailsPage;

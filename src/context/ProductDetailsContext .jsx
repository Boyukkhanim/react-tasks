import { createContext, useState } from "react";

export const ProductDetailsContext = createContext();

export const ProductDetailsProvider = ({ children }) => {
    const [productDetails, setProductDetails] = useState(null);

    return (
        <ProductDetailsContext.Provider value={{ productDetails, setProductDetails }}>
            {children}
        </ProductDetailsContext.Provider>
    );
};

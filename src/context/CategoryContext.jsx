import axios from "axios";
import { createContext, useEffect, useState } from "react";

export const CategoryContext = createContext();

export const CategoryProvider = ({ children }) => {
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        axios
            .get("https://dummyjson.com/products/categories")
            .then((res) => {
                setCategories(res.data);
            })
            .catch((err) => console.error("Category fetch error:", err));
    }, []);

    return (
        <CategoryContext.Provider value={categories}>
            {children}
        </CategoryContext.Provider>
    );
};

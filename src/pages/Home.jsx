import { useContext, useEffect, useState } from "react";
import { ProductContext } from "../context/ProductContext";
import { LangContext } from "../context/LangContext";
import { CategoryContext } from "../context/CategoryContext";
import SingleCard from "../components/SingleCard";
import backgroundImg from "../images/backgroundImg.jpg";
import "../assets/css/style.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Sale from '../images/sale.png'
const Home = () => {
  const allData = useContext(ProductContext);
  const [lang] = useContext(LangContext);
  const categories = useContext(CategoryContext);

  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    if (!selectedCategory) {
      setProducts(allData);
    } else {
      const catSlug = selectedCategory.slug.toLowerCase();

      axios
        .get(`https://dummyjson.com/products/category/${encodeURIComponent(catSlug)}`)
        .then((res) => setProducts(res.data.products))
        .catch((err) => {
          console.error(err);
          setProducts([]);
        });
    }
  }, [selectedCategory, allData]);






  return (
    <div className="hero">
      <img src={backgroundImg} alt="background" className="backgroundImg" />
      <div className="text">
        <h2>{lang === "en" ? "SABAH SATIŞDA" : "ON SALE TOMORROW"}</h2>
        <h1>{lang === "en" ? "Qonaq otağı mebeli" : "Living Room Furniture"}</h1>
        <p>{lang === "en" ? "Bütün məhsulların 50%-ə qədər satışı" : "Sale up to 50% all products"}</p>
        <button onClick={() => navigate("/shop")}>
          {lang === "en" ? "İndi alış-veriş et!" : "Shop Now"}
        </button>
        <img src={Sale} alt="Sale" style={{ position: 'absolute', left: '135%', top: '50%' }} />
      </div>

      <h1 className="text-center my-5">
        {lang === "az" ? "Mehsullar" : "Products"}
      </h1>
      <div className="shop">
        <h1 style={{ color: "black", textAlign: "center" }}>
          {lang === "en" ? "Mağaza" : "Shop"}
        </h1>
        <div className="container my-5">
          <div className="row">
            <div className="col-md-3">
              <h4>Category</h4>
              <ul className="list-group">
                <li
                  className={`list-group-item ${!selectedCategory ? "active" : ""}`}
                  onClick={() => setSelectedCategory(null)}
                  style={{ cursor: "pointer" }}
                >
                  {lang === "en" ? "Bütün məhsullar" : "All"}
                </li>

                {categories?.map((cat, index) => (
                  <li
                    key={index}
                    className={`list-group-item ${selectedCategory?.slug === cat.slug ? "active" : ""}`}
                    onClick={() => setSelectedCategory(cat)}
                    style={{ cursor: "pointer" }}
                  >
                    {cat.name}
                  </li>

                ))}
              </ul>
            </div>

            <div className="col-md-9">
              <div className="row g-4">
                {products?.length > 0 ? (
                  products.map((item) => (
                    <div key={item.id} className="col-12 col-sm-6 col-md-4">
                      <SingleCard alldata={item} />
                    </div>
                  ))
                ) : (
                  <p style={{ padding: "1rem" }}>
                    {lang === "en" ? "No products found." : "Məhsul tapılmadı."}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

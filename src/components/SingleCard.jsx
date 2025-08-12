import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { ProductDetailsContext } from "../context/ProductDetailsContext ";
import { LangContext } from "../context/LangContext";


const SingleCard = ({ alldata }) => {
  const { setProductDetails } = useContext(ProductDetailsContext);
  const navigate = useNavigate();
  const [lang] = useContext(LangContext);

  const handleReadMore = () => {
    setProductDetails(alldata);
    navigate(`/product/${alldata.id}`);
  };

  return (
    <div className="card h-100">
      <img
        src={alldata.images?.[0] || ""}
        height={200}
        style={{ objectFit: "contain" }}
        className="card-img-top"
        alt={alldata.title}
      />
      <div className="card-body d-flex flex-column">
        <h4 className="card-title">
          {alldata.title ? `${alldata.title.slice(0, 20)}...` : ""}
        </h4>
        <h3 className="card-text">${alldata.price}</h3>
        <button className="btn btn-dark mt-auto" onClick={handleReadMore}>
          {lang === "en" ? "Etrafli gor" : "Read More"}
        </button>
      </div>
    </div>
  );
};

export default SingleCard;

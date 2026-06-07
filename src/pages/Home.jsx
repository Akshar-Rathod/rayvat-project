import { useState, useEffect } from "react";
// import { useDispatch } from "react-redux";
// import { addToCart } from "../redux/cartSlice";
import isAuthenticated from "../utils/auth";
import { useNavigate } from "react-router-dom";

function Home() {
    const auth = isAuthenticated();
    const navigate = useNavigate();
    if (!auth) {
        navigate("/");
    }
    // const dispatch = useDispatch();
    const [products, setProducts] = useState([]);
    const [totalPages, setTotalPages] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const [categories, setCategories] = useState([]);
    const [selectCategory, setSelectCategory] = useState();
    const [loading, setLoading] = useState(false);
    const limit = 9;
    const skip = (currentPage - 1) * limit;

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const res = await fetch(`https://dummyjson.com/products${selectCategory ? "/category/" + selectCategory : ""}?limit=${limit}&skip=${skip}`);
            const data = await res.json();
            setProducts(data.products);
            setTotalPages(Math.ceil(data.total / limit));
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    }

    const fetchCategory = async () => {
        const res = await fetch("https://dummyjson.com/products/category-list");
        const data = await res.json();
        setCategories(data);
    }

    useEffect(() => {
        setCurrentPage(1);
        fetchProducts();
        window.scrollTo(0, 0);
    }, [currentPage, selectCategory]);

    useEffect(() => {
        fetchCategory();
    }, []);

    return (
        <div>
            <section style={{ backgroundColor: "#eee" }}>
                <div className="text-center container py-5">
                    <h4 className="mt-4 mb-5"><strong>Products</strong></h4>

                    <div className="my-3">
                        <button className="btn btn-sm btn-primary rounded-pill mx-2 my-1" onClick={() => { setSelectCategory() }}>All</button>
                        {categories.map((category) => {
                            return (
                                <button key={category} className="btn btn-sm btn-primary rounded-pill mx-2 my-1" onClick={() => { setSelectCategory(category) }}>{category}</button>
                            );
                        })}
                    </div>

                    <div className="h5 my-2">Current Category : {selectCategory ? selectCategory : "All"}</div>
                    {loading ? "Loading..." :
                        <div className="row">
                            {products.map((product) => {
                                return (
                                    <div className="col-lg-4 col-md-12 mb-4" key={product.id}>
                                        <div className="card">
                                            <div className="bg-image hover-zoom ripple ripple-surface ripple-surface-light"
                                                data-mdb-ripple-color="light">
                                                <img src={product.thumbnail}
                                                    className="w-100" />
                                            </div>
                                            <div className="card-body">
                                                <h5 className="card-title mb-3">{product.title}</h5>
                                                <p>{product.category}</p>
                                                <h6 className="mb-3">${product.price}</h6>
                                                {/* <button className="btn btn-success" onClick={() => { dispatch(addToCart(product)) }}>Add to Cart</button> */}
                                                <button className="btn btn-success">Add to Cart</button>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    }

                    <nav aria-label="Page navigation example">
                        <ul className="pagination">
                            <li className="page-item"><button className="page-link" onClick={() => { setCurrentPage(currentPage - 1) }}>Previous</button></li>
                            {(() => {
                                let pages = [];
                                for (let i = 1; i <= totalPages; i++) {
                                    pages.push(
                                        <li className="page-item" key={i}><button className="page-link" onClick={() => { setCurrentPage(i) }}>{i}</button></li>
                                    );
                                }
                                return pages;
                            })()}
                            <li className="page-item"><button className="page-link" onClick={() => { setCurrentPage(currentPage + 1) }}>Next</button></li>
                        </ul>
                    </nav>

                </div>
            </section>
        </div>
    );
}

export default Home;
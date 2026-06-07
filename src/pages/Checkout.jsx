// import { useSelector } from "react-redux";
import isAuthenticated from "../utils/auth";
import { useNavigate } from "react-router-dom";

function Checkout() {
    const auth = isAuthenticated();
    const navigate = useNavigate();
    if (!auth) {
        navigate("/");
    }
    // const cartItems = useSelector((state) => {
    //     if (state.cart) {
    //         return state.cart;
    //     } else {
    //         return null;
    //     }
    // })
    // console.log(cartItems);
    return (
        <div>

            {/* <section style={{ backgroundColor: "#eee" }}>
                <div className="text-center container py-5">
                    <h4 className="mt-4 mb-5"><strong>Cart</strong></h4>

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
                                            <button className="btn btn-success" onClick={() => { dispatch(addToCart(product)) }}>Add to Cart</button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section> */}

            Checkout Page
        </div>
    );
}

export default Checkout;
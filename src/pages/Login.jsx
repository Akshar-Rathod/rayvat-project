import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        try {
            setLoading(true);
            const response = await fetch('https://dummyjson.com/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({

                    username: username,
                    password: password,
                }),
                credentials: 'include' // Include cookies (e.g., accessToken) in the request
            });
            if (response.ok) {
                const data = await response.json();
                const token = data.accessToken;
                localStorage.setItem("token", token);
                // console.log(token);
                alert("Login successful");
                navigate("/home");
            } else {
                alert("Login failed");
            }

        } catch (error) {
            console.log(error);
            alert(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <section className="vh-100 d-flex align-items-center justify-content-center">
                <div className="container-fluid h-custom">``
                    <div className="row d-flex justify-content-center align-items-center h-100">
                        <div className="col-md-9 col-lg-6 col-xl-5">
                            <img src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-login-form/draw2.webp"
                                className="img-fluid" alt="Sample image" />
                        </div>
                        <div className="col-md-8 col-lg-6 col-xl-4 offset-xl-1">
                            <form>

                                <div data-mdb-input-init className="form-outline mb-4">
                                    <input type="text" id="form3Example3" className="form-control form-control-lg"
                                        placeholder="Enter a valid username" value={username} onChange={(e) => setUsername(e.target.value)} />
                                    <label className="form-label" htmlFor="form3Example3">Username</label>
                                </div>

                                <div data-mdb-input-init className="form-outline mb-3">
                                    <input type="password" id="form3Example4" className="form-control form-control-lg"
                                        placeholder="Enter password" value={password} onChange={(e) => setPassword(e.target.value)} />
                                    <label className="form-label" htmlFor="form3Example4">Password</label>
                                </div>

                                <div className="text-center text-lg-start mt-4 pt-2">
                                    <button type="button" data-mdb-button-init data-mdb-ripple-init className="btn btn-primary btn-lg"
                                        style={{ paddingLeft: "2.5rem", paddingRight: "2.5rem" }} onClick={handleSubmit}>{loading ? 'Loading...' : 'Login'}</button>
                                    <p className="small fw-bold mt-2 pt-1 mb-0">Don't have an account? <a href="#!"
                                        className="link-danger">Register</a></p>
                                </div>

                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Login;

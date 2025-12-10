import { useState, useEffect, useMemo } from 'react';
import './Landing.css'
import { useNavigate } from 'react-router-dom';
import { useLocation } from "react-router-dom";

export function Landing() {

    const navigate = useNavigate();
    const { state } = useLocation();

    const [products, setProducts] = useState([]);
    const [dropdown, setdrop] = useState(false);
    const [search, setSearch] = useState("");
    const [search_arr, set_search_arr] = useState([]);
    const [first_five, setfive] = useState([]);
    const [indexx, setindex] = useState(0);

    const [cart_count, setcount] = useState(() => {
        const saved = JSON.parse(localStorage.getItem("cart")) || [];
        return saved;
    });

    const [selectt, setselect] = useState("");


    const cart_product = state?.cart_product;
    const cart_products = state?.cart_products;

    useEffect(() => {
        window.history.replaceState({}, document.title);
    }, []);

    useEffect(() => {
        if (cart_products && Array.isArray(cart_products)) {
            setcount(cart_products);
            localStorage.setItem("cart", JSON.stringify(cart_products));
            return;
        }
    
        if (cart_product) {
            const stored = JSON.parse(localStorage.getItem("cart")) || [];
            if (!stored.some(item => item.id === cart_product.id)) {
                const updated = [...stored, cart_product];
                setcount(updated);
                localStorage.setItem("cart", JSON.stringify(updated));
            }
        }
    }, [cart_product, cart_products]);
    
    
    


    useEffect(() => {
        console.log("Updated cart:", cart_count);
    }, [cart_count]);

    useEffect(() => {
        fetch("https://dummyjson.com/products?")
            .then(res => res.json())
            .then(data => {
                setProducts(data.products);
                setfive(data.products.slice(0, 5));
            });
    }, []);

    useEffect(() => {
        function handle_click(e) {
            if (!e.target.closest('.input_div')) {
                setdrop(false)
            }
        }
        document.addEventListener('click', handle_click);
        return () => document.removeEventListener('click', handle_click);
    }, []);

    function input_text(e) {
        setSearch(e.target.value)
    }

    useEffect(() => {
        if (search === "") {
            set_search_arr(products);
        } else {
            const arrr = products.filter(obj =>
                obj.title.toLowerCase().startsWith(search.toLowerCase())
            );
            set_search_arr(arrr);
        }
    }, [search, products]);

    useEffect(() => {
        const interval = setInterval(() => {
            setindex(prev => prev === first_five.length - 1 ? 0 : prev + 1);
        }, 3000);
        return () => clearInterval(interval);
    }, [first_five]);

    const beauty = products.filter(obj =>
        selectt === "" ? obj : obj.category === selectt
    );

    const unique_category = useMemo(() => {
        const categories = products.map(obj => obj.category);
        return [...new Set(categories)];
    }, [products]);

    function discount(discount_rate, price) {
        return price - (price * discount_rate / 100);
    }

    return (
        <>
            <nav>

                <h1>Website</h1>

                <div className='input_div'>
                    <input
                        type="text"
                        placeholder='Search products...'
                        id='search'
                        onClick={() => setdrop(prev => !prev)}
                        onChange={input_text}
                    />
                    <div className={`input_dropdown ${dropdown ? 'show' : ""}`}>
                        {search_arr.length > 0
                            ? search_arr.map(obj =>
                                <div
                                    key={obj.id}
                                    className='input_options'
                                    onClick={() => navigate('/cart', { state: { product: obj } })}
                                >
                                    {obj.title}
                                </div>
                            )
                            : <div className='input_options'>No Result</div>}
                    </div>
                    <a href="">
                        <i className="fa-solid fa-magnifying-glass"></i>
                    </a>
                </div>

                <ul>
                    <li><button >SignUp</button></li>
                    <li><button>Login</button></li>
                    <li>
                        <button onClick={() => navigate("/cart_page", { state: { cart_products: cart_count } })}>
                            <i className="fa-solid fa-cart-shopping"></i>
                            {cart_count.length}
                        </button>
                    </li>
                </ul>
            </nav>

            <br /><br /><br />

            <section className='product_about'>
                <div className='about_text'>
                    <h1>Limited time offer!!! Up to 50% off! come!</h1>
                    <p>#Redefine your everyday Style</p>
                </div>
                <div className='five_product'>
                    <div className='slider'>
                        <img src={first_five[indexx]?.thumbnail} alt="" />
                    </div>
                </div>
            </section>

            <br /><br /><br />

            <section className='products_section'>
                <h1 className='product_head'>
                    Select Category:
                    <select id="select" defaultValue={""} onChange={(e) => setselect(e.target.value)}>
                        <option value="">ALL</option>
                        {unique_category.map(obj =>
                            <option key={obj} value={obj}>{obj.toUpperCase()}</option>
                        )}
                    </select>
                </h1>

                <section className='products'>
                    <div className='beauty'>
                        {beauty.map(obj =>
                            <div key={obj.id} className='beauty_product'
                                onClick={() => navigate('/cart', { state: { product: obj } })}>
                                <img src={obj.thumbnail} alt={obj.title} />
                                <h3 style={{ fontSize: "x-large" }}>{obj.title}</h3>
                                <div>
                                    <h3><i className="fa-solid fa-star"></i>{obj.rating}</h3>
                                    <p>{obj.availabilityStatus}</p>
                                </div>
                                <div>
                                    <p>₹{Math.floor(discount(obj.discountPercentage, obj.price))}</p>
                                    <p><del>₹{obj.price}</del></p>
                                </div>
                            </div>
                        )}
                    </div>
                </section>
            </section>

            <br /><br /><br />

            <section className='products_section'>
                <h1 className='product_head'>Beauty:</h1>
                <section className='products'>
                    <section className='beauty'>
                        {products.map(obj =>
                            obj.category === "beauty" ?
                                <div key={obj.id} className='beauty_product'
                                    onClick={() => navigate('/cart', { state: { product: obj } })}>
                                    <img src={obj.thumbnail} alt={obj.title} />
                                    <h3 style={{ fontSize: "x-large" }}>{obj.title}</h3>
                                    <div>
                                        <h3><i className="fa-solid fa-star"></i>{obj.rating}</h3>
                                        <p>{obj.availabilityStatus}</p>
                                    </div>
                                    <div>
                                        <p>₹{Math.floor(discount(obj.discountPercentage, obj.price))}</p>
                                        <p><del>₹ {obj.price}</del></p>
                                    </div>
                                </div> : null
                        )}
                    </section>
                </section>
            </section>

            <br /><br /><br />

            <section className='products_section'>
                <h1 className='product_head'>Fragrance:</h1>
                <section className='products'>
                    <section className='beauty'>
                        {products.map(obj =>
                            obj.category === "fragrances" ?
                                <div key={obj.id} className='beauty_product'
                                    onClick={() => navigate('/cart', { state: { product: obj } })}>
                                    <img src={obj.thumbnail} alt={obj.title} />
                                    <h3 style={{ fontSize: "x-large" }}>{obj.title}</h3>
                                    <div>
                                        <h3><i className="fa-solid fa-star"></i>{obj.rating}</h3>
                                        <p>{obj.availabilityStatus}</p>
                                    </div>
                                    <div>
                                        <p>₹{Math.floor(discount(obj.discountPercentage, obj.price))}</p>
                                        <p><del>₹{obj.price}</del></p>
                                    </div>
                                </div> : null
                        )}
                    </section>
                </section>
            </section>

            <br /><br /><br />

            <footer>
                <div className='footer_div'>
                    <div className='footer_head'>
                        <div>
                            <h1>Website</h1>
                            <h3>lets shop beyond boundaries</h3>
                        </div>
                        <ul>
                            <li><a href=""><i className="fa-brands fa-facebook"></i></a></li>
                            <li><a href=""><i className="fa-brands fa-twitter"></i></a></li>
                            <li><a href=""><i className="fa-brands fa-youtube"></i></a></li>
                            <li><a href=""><i className="fa-brands fa-instagram"></i></a></li>
                        </ul>
                    </div>
                    <ul>
                        <li>BeliBeli</li>
                        <li>About Website</li>
                        <li>Career</li>
                        <li>mitra blog</li>
                        <li>B2B Digital</li>
                    </ul>
                    <ul>
                        <li>Buy</li>
                        <li>Bill & Top up</li>
                        <li>Website COD</li>
                        <li>blog</li>
                        <li>promo</li>
                    </ul>
                    <ul>
                        <li>Sell</li>
                        <li>Bill & Top up</li>
                        <li>Website COD</li>
                        <li>blog</li>
                        <li>promo</li>
                    </ul>
                    <ul>
                        <li>Guide and Help</li>
                        <li>Bill & Top up</li>
                        <li>Website COD</li>
                        <li>blog</li>
                        <li>promo</li>
                    </ul>
                </div>
                <hr />
                <div className='copy'>©2001 - 2003, Website.com</div>
                <hr />
            </footer>
        </>
    );
}

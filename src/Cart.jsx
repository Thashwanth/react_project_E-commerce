import { useNavigate, useLocation } from 'react-router-dom';
import './cart.css';

export function Cart() {
    const navigate = useNavigate();
    const { state } = useLocation();
    const { product } = state;

    console.log(product);

    const discountedPrice = Math.floor(product.price - (product.price * product.discountPercentage / 100));

    return (
        <>
            <section className='main_section'>
                <div className='image'>
                    <img src={product.thumbnail} alt={product.title} />
                </div>
                <div className='details'>
                    <h1>{product.description}</h1>
                    <hr />
                    <h3>Ratings: {product.rating}</h3>
                    <h2>Price: ₹{discountedPrice}</h2>

                    <button
                        onClick={() => navigate('/', { state: { cart_product: product } })}
                    >
                        BUY
                    </button>

                    <select>
                        <option value="">Quantity</option>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                    </select>

                    <hr />
                    <table>
                        <tr>
                            <td>Brand</td>
                            <td>{product.brand}</td>
                        </tr>
                        <tr>
                            <td>Item Weight</td>
                            <td>{product.weight || "N/A"}</td>
                        </tr>
                        <tr>
                            <td>Item Dimensions L x W x H</td>
                            <td>{product.dimensions ? `${product.dimensions.width} x ${product.dimensions.height} x ${product.dimensions.depth}` : "N/A"}</td>
                        </tr>
                        <tr>
                            <td>Warranty Information</td>
                            <td>{product.warranty || "N/A"}</td>
                        </tr>
                        <tr>
                            <td>Stock</td>
                            <td>{product.stock}</td>
                        </tr>
                        <tr>
                            <td>Availability Status</td>
                            <td>{product.availabilityStatus || "In Stock"}</td>
                        </tr>
                    </table>
                </div>
            </section>

            <section className='multi_image'>
                {product.images && product.images.map((img, idx) => (
                    <img key={idx} src={img} alt={`${product.title} ${idx + 1}`} />
                ))}
            </section>

            <section className='reviews'>
    <h2>Customer Reviews</h2>
    <hr />

    {product.reviews && product.reviews.length > 0 ? (
        product.reviews.map((rev, index) => (
            <div key={index} className='review-card'>
                <h3>{rev.reviewerName || "Anonymous"}</h3>
                <p>Rating: ⭐ {rev.rating || "N/A"}</p>
                <p>{rev.comment || "No comment"}</p>
                <p className='review-date'>
                    {rev.date ? new Date(rev.date).toLocaleDateString() : "No date"}
                </p>
                <hr />
            </div>
        ))
    ) : (
        <p>No reviews yet.</p>
    )}
</section>

        </>
    );
}

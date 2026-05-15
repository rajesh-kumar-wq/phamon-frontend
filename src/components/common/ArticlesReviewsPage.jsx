import { Link } from 'react-router-dom'

const articles = [
    {
        id: 1,
        category: 'Buying Guide',
        title: 'How to Choose the Right Brake Pads for Your Car',
        date: 'May 2026',
        readTime: '5 min read',
        image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=900&q=80',
        summary:
            'Learn how to check brake pad quality, material type, compatibility, and safety signs before buying.',
    },
    {
        id: 2,
        category: 'Maintenance',
        title: 'Engine Oil Guide: When Should You Change It?',
        date: 'May 2026',
        readTime: '4 min read',
        image: 'https://images.unsplash.com/photo-1692194802575-013ba1229382?auto=format&fit=crop&w=900&q=80',
        summary:
            'Understand oil grades, replacement intervals, and how the right engine oil protects your vehicle.',
    },
    {
        id: 3,
        category: 'Parts Check',
        title: 'Signs Your Car Battery Needs Replacement',
        date: 'April 2026',
        readTime: '3 min read',
        image: 'https://images.unsplash.com/photo-1625047509168-a7026f36de04?auto=format&fit=crop&w=900&q=80',
        summary:
            'Slow start, dim lights, corrosion, and warning indicators can all mean your battery is failing.',
    },
]

const reviews = [
    {
        id: 1,
        name: 'Rajesh Kumar',
        role: 'Customer',
        rating: 5,
        title: 'Genuine parts and fast delivery',
        comment:
            'I ordered brake pads and engine oil. Product quality was good and delivery was faster than expected.',
    },
    {
        id: 2,
        name: 'AutoZone UG',
        role: 'Vendor',
        rating: 5,
        title: 'Easy vendor dashboard',
        comment:
            'Adding products and managing orders is simple. The platform is useful for auto parts sellers.',
    },
    {
        id: 3,
        name: 'Michael S.',
        role: 'Customer',
        rating: 4,
        title: 'Good product details',
        comment:
            'Vehicle compatibility information helped me select the correct part before buying.',
    },
]

export default function ArticlesReviewsPage() {
    return (
        <main className="articles-page">
            <section className="articles-hero">
                <div className="articles-hero-content">
                    <span className="eyebrow">PHAMON Knowledge Hub</span>
                    <h1>Articles & Reviews</h1>
                    <p>
                        Read vehicle maintenance guides, auto parts buying tips, product
                        reviews, and customer experiences before choosing the right parts.
                    </p>

                    <div className="articles-hero-actions">
                        <Link to="/products" className="primary-action">
                            Explore Products
                        </Link>
                        <a href="#reviews" className="secondary-action">
                            Read Reviews
                        </a>
                    </div>
                </div>
            </section>

            <section className="articles-section">
                <div className="section-header">
                    <div>
                        <span className="eyebrow dark">Latest Articles</span>
                        <h2>Auto Parts Guides</h2>
                    </div>
                    <Link to="/products" className="see-all">
                        Shop Parts
                    </Link>
                </div>

                <div className="article-grid">
                    {articles.map((article) => (
                        <article className="article-card" key={article.id}>
                            <div className="article-image">
                                <img src={article.image} alt={article.title} />
                                <span>{article.category}</span>
                            </div>

                            <div className="article-body">
                                <div className="article-meta">
                                    <small>{article.date}</small>
                                    <small>{article.readTime}</small>
                                </div>

                                <h3>{article.title}</h3>
                                <p>{article.summary}</p>

                                <button type="button" className="read-more-btn">
                                    Read Article
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section className="review-section" id="reviews">
                <div className="section-header">
                    <div>
                        <span className="eyebrow dark">Customer Trust</span>
                        <h2>Reviews from Customers & Vendors</h2>
                    </div>
                </div>

                <div className="review-grid">
                    {reviews.map((review) => (
                        <div className="review-card" key={review.id}>
                            <div className="review-top">
                                <div className="review-avatar">
                                    {review.name.charAt(0)}
                                </div>

                                <div>
                                    <h3>{review.name}</h3>
                                    <small>{review.role}</small>
                                </div>
                            </div>

                            <div className="rating">
                                {'★'.repeat(review.rating)}
                                {'☆'.repeat(5 - review.rating)}
                            </div>

                            <h4>{review.title}</h4>
                            <p>{review.comment}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="review-cta">
                <div>
                    <span className="eyebrow">Need the right part?</span>
                    <h2>Find verified auto parts for your vehicle</h2>
                    <p>
                        Search by part name, vehicle model, brand, or category and buy from
                        trusted vendors.
                    </p>
                </div>

                <Link to="/products" className="primary-action">
                    Browse Products
                </Link>
            </section>
        </main>
    )
}
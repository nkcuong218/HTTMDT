import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import FilterSidebar from '../components/FilterSidebar';
import { clothingProducts } from '../data/products';
import '../App.css';

export default function Clothing() {
    return (
        <div className="page-container">
            <div className="category-banner">
                <img src="https://api.muji.com.vn/media/catalog/category/25AW_-_o_o_ng.png" alt="Clothing Banner" />
            </div>

            <div className="container">
                <div className="breadcrumb">
                    <Link to="/">Trang chủ</Link> &gt; <span className="active">Quần áo</span>
                </div>

                <h1 className="page-title page-title--left">
                    Quần áo <span className="product-count">{clothingProducts.length} mặt hàng</span>
                </h1>

                <div className="page-layout">
                    <FilterSidebar />
                    <div className="product-content" style={{ flex: 1 }}>
                        <div className="product-toolbar" style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '20px' }}>
                            <div className="sort-box">
                                <span className="sort-label">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '4px' }}>
                                        <line x1="8" y1="6" x2="21" y2="6"></line>
                                        <line x1="8" y1="12" x2="21" y2="12"></line>
                                        <line x1="8" y1="18" x2="21" y2="18"></line>
                                        <line x1="3" y1="6" x2="3.01" y2="6"></line>
                                        <line x1="3" y1="12" x2="3.01" y2="12"></line>
                                        <line x1="3" y1="18" x2="3.01" y2="18"></line>
                                    </svg>
                                    Sắp xếp theo:
                                </span>
                                <div className="sort-dropdown">
                                    <span className="sort-selected">Gợi ý</span>
                                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" stroke="currentColor">
                                        <path d="M1 1L5 5L9 1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    <div className="sort-menu">
                                        <div className="sort-item active">Gợi ý</div>
                                        <div className="sort-item">Hàng mới về</div>
                                        <div className="sort-item">Hàng bán chạy</div>
                                        <div className="sort-item">Giá từ cao tới thấp</div>
                                        <div className="sort-item">Giá từ thấp tới cao</div>
                                        <div className="sort-item">Tên A - Z</div>
                                        <div className="sort-item">Tên Z - A</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="product-grid">
                            {clothingProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

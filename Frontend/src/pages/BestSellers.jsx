import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import FilterSidebar from '../components/FilterSidebar';
import { bestSellers } from '../data/products';
import '../App.css';

export default function BestSellers() {
    return (
        <div className="page-container">
            <div className="container">
                <div className="breadcrumb">
                    <Link to="/">Trang chủ</Link> &gt; <span className="active">Bán Chạy</span>
                </div>

                <h1 className="page-title page-title--left">
                    Sản Phẩm Bán Chạy <span className="product-count">{bestSellers.length} mặt hàng</span>
                </h1>

                <div className="page-layout">
                    <FilterSidebar />
                    <div className="product-grid">
                        {bestSellers.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

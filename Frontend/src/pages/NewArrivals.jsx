import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import FilterSidebar from '../components/FilterSidebar';
import { newArrivals } from '../data/products';
import '../App.css';

export default function NewArrivals() {
    return (
        <div className="page-container">
            <div className="container">
                <div className="breadcrumb">
                    <Link to="/">Trang chủ</Link> &gt; <span className="active">Hàng Mới Về</span>
                </div>

                <h1 className="page-title page-title--left">
                    Hàng Mới Về <span className="product-count">{newArrivals.length} mặt hàng</span>
                </h1>

                <div className="page-layout">
                    <FilterSidebar />
                    <div className="product-grid">
                        {newArrivals.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

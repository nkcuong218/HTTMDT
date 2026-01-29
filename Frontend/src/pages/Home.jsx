import Hero from '../components/Hero';
import FeaturedCategories from '../components/FeaturedCategories';
import ProductSection from '../components/ProductSection';
import { newArrivals, bestSellers } from '../data/products';

export default function Home() {
    return (
        <main>
            <Hero />
            <FeaturedCategories />

            <ProductSection
                title="Sản Phẩm Mới Về"
                products={newArrivals}
                viewMoreHref="#"
            />

            <section className="promo-banner">
                <div className="container">
                    <p className="promo-banner__text">
                        Đón chào mùa mới theo phong cách riêng với bộ sưu tập áo, quần, và nhiều sản phẩm khác dành đến từ MUJI.
                    </p>
                    <a href="#" className="promo-banner__cta">Khám phá thêm tại đây!</a>
                </div>
            </section>

            <ProductSection
                title="Sản phẩm bán chạy"
                products={bestSellers}
                viewMoreHref="#"
            />
        </main>
    );
}

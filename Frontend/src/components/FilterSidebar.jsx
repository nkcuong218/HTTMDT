import { useState, useEffect, useRef } from 'react';

export default function FilterSidebar() {
    const minLimit = 28000;
    const maxLimit = 12990000;

    const [priceRange, setPriceRange] = useState({ min: minLimit, max: maxLimit });
    const [isDragging, setIsDragging] = useState(null); // 'min' or 'max'
    const sliderRef = useRef(null);

    const handleInputChange = (e, type) => {
        const value = parseInt(e.target.value.replace(/\./g, '')) || 0;
        if (type === 'min') {
            setPriceRange(prev => ({ ...prev, min: Math.min(value, prev.max) }));
        } else {
            setPriceRange(prev => ({ ...prev, max: Math.max(value, prev.min) }));
        }
    };

    const getPercent = (value) => Math.round(((value - minLimit) / (maxLimit - minLimit)) * 100);

    // Draggable Slider Logic
    useEffect(() => {
        if (!isDragging) return;

        const handleMouseMove = (e) => {
            if (!sliderRef.current) return;
            const rect = sliderRef.current.getBoundingClientRect();
            const percent = Math.min(Math.max(0, e.clientX - rect.left), rect.width) / rect.width;
            const rawValue = Math.round(percent * (maxLimit - minLimit) + minLimit);

            if (isDragging === 'min') {
                const newValue = Math.min(rawValue, priceRange.max - 50000); // Keep gap
                setPriceRange(prev => ({ ...prev, min: Math.max(minLimit, newValue) }));
            } else {
                const newValue = Math.max(rawValue, priceRange.min + 50000); // Keep gap
                setPriceRange(prev => ({ ...prev, max: Math.min(maxLimit, newValue) }));
            }
        };

        const handleMouseUp = () => {
            setIsDragging(null);
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', handleMouseUp);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isDragging, priceRange.min, priceRange.max]);

    // Mock data to match the image
    const clothingCategories = [
        {
            id: 'c_women',
            label: 'Trang Phục Nữ',
            count: 192,
            children: [
                { id: 'c_w_tshirt', label: 'Áo Thun', count: 26 },
                { id: 'c_w_shirt', label: 'Áo Sơ Mi & Áo Kiểu', count: 29 },
                { id: 'c_w_jacket', label: 'Áo Khoác', count: 14 },
                { id: 'c_w_skirt', label: 'Váy', count: 24 },
                { id: 'c_w_dress', label: 'Đầm', count: 26 },
                { id: 'c_w_pants', label: 'Quần Dài', count: 23 },
                { id: 'c_w_shorts', label: 'Quần Ngắn', count: 5 },
                { id: 'c_w_underwear', label: 'Đồ Lót', count: 42 },
                { id: 'c_w_home', label: 'Đồ Mặc Nhà & Pyjama', count: 5 },
            ]
        },
        {
            id: 'c_men',
            label: 'Trang Phục Nam',
            count: 170,
            children: [
                { id: 'c_m_tshirt', label: 'Áo Thun', count: 40 },
                { id: 'c_m_shirt', label: 'Áo Sơ Mi', count: 35 },
                { id: 'c_m_jacket', label: 'Áo Khoác', count: 25 },
                { id: 'c_m_pants', label: 'Quần', count: 60 },
                { id: 'c_m_underwear', label: 'Đồ Lót', count: 30 },
                { id: 'c_m_home', label: 'Đồ Mặc Nhà & Pyjama', count: 15 },
                { id: 'c_m_sale', label: 'GIÁ MỚI HẤP DẪN', count: 50 },
            ]
        },
        {
            id: 'c_kids',
            label: 'Trang Phục Trẻ Em',
            count: 90,
            children: [
                { id: 'c_k_kid', label: 'Trẻ Em', count: 40 },
                { id: 'c_k_baby', label: 'Em Bé', count: 30 },
                { id: 'c_k_home', label: 'Đồ Mặc Nhà & Pyjama', count: 10 },
                { id: 'c_k_underwear', label: 'Đồ Lót', count: 10 },
                { id: 'c_k_shoes', label: 'Giày', count: 5 },
                { id: 'c_k_socks', label: 'Tất', count: 5 },
            ]
        },
        {
            id: 'c_bags',
            label: 'Túi',
            count: 60,
            children: [
                { id: 'c_b_wallet', label: 'Ví', count: 15 },
                { id: 'c_b_handbag', label: 'Túi xách', count: 20 },
                { id: 'c_b_backpack', label: 'Ba Lô', count: 15 },
                { id: 'c_b_luggage', label: 'Vali', count: 10 },
            ]
        },
        {
            id: 'c_shoes',
            label: 'Giày & Dép',
            count: 85,
            children: [
                { id: 'c_s_sandals', label: 'Giày Sandals', count: 20 },
                { id: 'c_s_woven', label: 'Giày Dệt', count: 15 },
                { id: 'c_s_sneaker', label: 'Giày Sneaker', count: 30 },
                { id: 'c_s_slippers', label: 'Dép', count: 20 },
            ]
        },
        {
            id: 'c_accessories',
            label: 'Phụ Kiện',
            count: 120,
            children: [
                { id: 'c_a_umbrella', label: 'Dù & Áo Mưa', count: 10 },
                { id: 'c_a_hat', label: 'Nón & Mũ', count: 20 },
                { id: 'c_a_helmet', label: 'Mũ Bảo Hiểm', count: 5 },
                { id: 'c_a_gloves', label: 'Găng Tay', count: 15 },
                { id: 'c_a_scarf', label: 'Khăn Choàng', count: 20 },
                { id: 'c_a_fashion', label: 'Phụ Kiện Thời Trang', count: 30 },
                { id: 'c_a_belt', label: 'Thắt Lưng', count: 10 },
                { id: 'c_a_socks', label: 'Tất', count: 10 },
            ]
        }
    ];

    const categories = [
        { id: 'c1', label: '100', count: 1 },
        { id: 'c2', label: '110', count: 3 },
        { id: 'c3', label: '120', count: 3 },
        { id: 'c4', label: '120*200*18-28 cm', count: 1 },
        { id: 'c5', label: '130', count: 3 },
        { id: 'c6', label: '140', count: 3 },
    ];

    const materials = [
        { id: 'm1', label: 'Cotton', count: 10 },
        { id: 'm2', label: 'Polyester', count: 6 },
        { id: 'm3', label: 'Wool', count: 2 },
        { id: 'm4', label: 'Interlock', count: 1 },
        { id: 'm5', label: 'Kapok', count: 2 },
    ];

    return (
        <aside className="filter-sidebar">
            <div className="filter-header">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6" />
                </svg>
                <span>Bộ Lọc</span>
            </div>


            <div className="filter-group">
                <div className="filter-group__header">
                    <span>Danh Mục</span>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 15l-6-6-6 6" />
                    </svg>
                </div>
                <div className="filter-list">
                    {clothingCategories.map((cat) => (
                        <div key={cat.id}>
                            <label className="filter-checkbox">
                                <input type="checkbox" />
                                <span className="checkmark"></span>
                                <span className="label-text">{cat.label}</span>
                                <span className="count">({cat.count})</span>
                            </label>
                            {cat.children && (
                                <div className="filter-sublist" style={{ paddingLeft: '24px', display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '12px' }}>
                                    {cat.children.map((child) => (
                                        <label key={child.id} className="filter-checkbox">
                                            <input type="checkbox" />
                                            <span className="checkmark"></span>
                                            <span className="label-text">{child.label}</span>
                                            <span className="count">({child.count})</span>
                                        </label>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            <div className="filter-group">
                <div className="filter-group__header">
                    <span>Giá (VND)</span>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 15l-6-6-6 6" />
                    </svg>
                </div>
                <div className="filter-price">
                    <div className="filter-price__inputs">
                        <input
                            type="text"
                            value={new Intl.NumberFormat('vi-VN').format(priceRange.min)}
                            onChange={(e) => handleInputChange(e, 'min')}
                        />
                        <span>-</span>
                        <input
                            type="text"
                            value={new Intl.NumberFormat('vi-VN').format(priceRange.max)}
                            onChange={(e) => handleInputChange(e, 'max')}
                        />
                    </div>
                    <div className="filter-price__slider" ref={sliderRef}>
                        <div className="slider-track"></div>
                        <div
                            className="slider-range"
                            style={{
                                left: `${getPercent(priceRange.min)}%`,
                                right: `${100 - getPercent(priceRange.max)}%`,
                                width: 'auto'
                            }}
                        ></div>
                        <div
                            className="slider-thumb slider-thumb--min"
                            style={{ left: `${getPercent(priceRange.min)}%` }}
                            onMouseDown={() => setIsDragging('min')}
                        ></div>
                        <div
                            className="slider-thumb slider-thumb--max"
                            style={{ left: `${getPercent(priceRange.max)}%` }}
                            onMouseDown={() => setIsDragging('max')}
                        ></div>
                    </div>
                    <div className="filter-price__labels">
                        <span>{new Intl.NumberFormat('vi-VN').format(minLimit)}</span>
                        <span>{new Intl.NumberFormat('vi-VN').format(maxLimit)}</span>
                    </div>
                </div>
            </div>

            <div className="filter-group">
                <div className="filter-group__header">
                    <span>Phân loại</span>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 15l-6-6-6 6" />
                    </svg>
                </div>
                <div className="filter-list">
                    {categories.map((cat) => (
                        <label key={cat.id} className="filter-checkbox">
                            <input type="checkbox" />
                            <span className="checkmark"></span>
                            <span className="label-text">{cat.label}</span>
                            <span className="count">({cat.count})</span>
                        </label>
                    ))}
                </div>
            </div>

            <div className="filter-group">
                <div className="filter-group__header">
                    <span>Màu Sắc</span>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M6 9l6 6 6-6" />
                    </svg>
                </div>
            </div>

            <div className="filter-group">
                <div className="filter-group__header">
                    <span>Chất Liệu</span>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 15l-6-6-6 6" />
                    </svg>
                </div>
                <div className="filter-list">
                    {materials.map((mat) => (
                        <label key={mat.id} className="filter-checkbox">
                            <input type="checkbox" />
                            <span className="checkmark"></span>
                            <span className="label-text">{mat.label}</span>
                            <span className="count">({mat.count})</span>
                        </label>
                    ))}
                </div>
            </div>
        </aside>
    );
}

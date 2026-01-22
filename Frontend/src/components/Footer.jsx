const FOOTER_LINKS = [
  {
    title: 'Về MUJI',
    items: ['MUJI là gì?', 'Thông báo', 'Cơ hội nghề nghiệp', 'Câu hỏi thường gặp', 'MUJI Catalog Hàng Gia Dụng'],
  },
  {
    title: 'Cửa hàng Bán lẻ',
    items: ['Chính sách Đổi, trả, Hoàn tiền', 'Danh sách cửa hàng'],
  },
  {
    title: 'Cửa hàng Trực tuyến',
    items: [
      'Chính sách Bán hàng',
      'Chính sách Giao hàng',
      'Chính sách Trả hàng, Hoàn tiền',
      'Chính sách Đổi hàng',
      'Chính sách Bảo hành',
      'Chính sách Bảo mật',
    ],
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__main">
        <div className="container footer__main-inner">
          {/* Logo & Badge */}
          <div className="footer__logo-section">
            <img 
              src="https://api.muji.com.vn/media/.renditions/wysiwyg/home_block/MUJI-logo-black-105x68.png" 
              alt="MUJI" 
              className="footer__logo-img"
            />
            <img 
              src="https://api.muji.com.vn/media/wysiwyg/home_block/logoSaleNoti.png" 
              alt="Đã thông báo bộ công thương" 
              className="footer__badge-img"
            />
          </div>

          {/* Links Columns */}
          <div className="footer__links-section">
            {FOOTER_LINKS.map((col) => (
              <div key={col.title} className="footer__col">
                <h4 className="footer__col-title">{col.title}</h4>
                <ul className="footer__col-list">
                  {col.items.map((item) => (
                    <li key={item}>
                      <a href="#">{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter */}
          <div className="footer__newsletter-section">
            <h3 className="footer__newsletter-title">Đăng ký nhận bản tin từ MUJI</h3>
            <form className="footer__newsletter-form">
              <input type="email" placeholder="Nhập địa chỉ email" className="footer__newsletter-input" />
              <button type="submit" className="footer__newsletter-btn">Đăng ký</button>
            </form>
            <div className="footer__social-icons">
              <a href="#" className="footer__social-icon" aria-label="Zalo">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8m3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z"/>
                </svg>
              </a>
              <a href="#" className="footer__social-icon" aria-label="Facebook">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" className="footer__social-icon" aria-label="Instagram">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1 1 12.324 0 6.162 6.162 0 0 1-12.324 0zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm4.965-10.322a1.44 1.44 0 1 1 2.881.001 1.44 1.44 0 0 1-2.881-.001z"/>
                </svg>
              </a>
              <a href="#" className="footer__social-icon" aria-label="TikTok">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 1 1-5.92-1.04A2.89 2.89 0 0 1 9.4 13.25V9.58a6.26 6.26 0 0 0-1.025.1A4.09 4.09 0 0 0 5 13.61a4.1 4.1 0 0 0 4.1 4.1 4.1 4.1 0 0 0 4.1-4.1V8.04a6.26 6.26 0 0 0 3.39 1.005c.486.01.97-.04 1.45-.11v-3.19a2.59 2.59 0 0 1-.34.03z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__copy">
            Bản quyền thuộc © Ryohin Keikaku Co., Ltd.
          </p>
          <p className="footer__company">
            <strong>CÔNG TY TNHH MUJI RETAIL (VIỆT NAM)</strong><br />
            ĐKKD SỐ 0315855270 do sở KH & ĐT TP.HCM cấp ngày: 20/08/2019<br />
            Trụ sở chính: Phòng số 09-00, Tầng 9, Tòa nhà số 9-11, đường Tôn Đức Thắng, Phường Sài Gòn, TP.HCM<br />
            Liên hệ trực sở: 028 7108 8388<br />
            Thời gian làm việc: Thứ 2 - Thứ 6, từ 08:00 sáng - 05:00 chiều<br />
            Chăm sóc khách hàng bán lẻ và các cửa hàng: <a href="https://www.muji.com.vn/vn/page/store-location" target="_blank" rel="noopener noreferrer">https://www.muji.com.vn/vn/page/store-location</a><br />
            Chăm sóc khách hàng thương mại điện tử: 1900 2555 79; Email: <a href="mailto:ec-sale@muji.vn">ec-sale@muji.vn</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

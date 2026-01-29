import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function TopBar() {
  const { user, logout } = useAuth();

  return (
    <div className="topbar">
      <div className="topbar__inner">
        <div className="topbar__left">
          <span className="topbar__shipping">
            Miễn phí vận chuyển cho mọi đơn hàng từ 499.000 VNĐ
          </span>
          <span className="topbar__separator">---</span>
          <a href="tel:1900255579" className="topbar__hotline">Hotline 1900 255 579</a>
        </div>

        <div className="topbar__right">
          {user ? (
            <div className="topbar__user-info">
              <span className="topbar__welcome">Xin chào, {user.name}</span>
              <span className="topbar__separator">|</span>
              <button onClick={logout} className="topbar__logout">Đăng xuất</button>
            </div>
          ) : (
            <>
              <Link to="/login" className="topbar__auth-link">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="topbar__auth-icon">
                  <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                <span>Đăng nhập</span>
              </Link>
              <span className="topbar__separator">|</span>
              <Link to="/register" className="topbar__auth-link">Đăng ký</Link>
            </>
          )}
        </div>

      </div >
    </div >
  );
}

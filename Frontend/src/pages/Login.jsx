import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../App.css';

export default function Login() {
    const [formData, setFormData] = useState({
        username: '',
        password: '',
    });
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate login (in a real app, validate with backend here)
        // For now, we trust the input and treat it as a successful login
        const user = { name: formData.username || 'User' };
        login(user);
        navigate('/');
    };

    return (
        <div className="auth-page">
            <div className="auth-container">
                <h1 className="auth-title">Đăng Nhập</h1>
                <p className="auth-subtitle">Chào mừng bạn trở lại với MUJI</p>

                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="username">Tên đăng nhập</label>
                        <input
                            type="text"
                            id="username"
                            value={formData.username}
                            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                            placeholder="Nhập tên đăng nhập"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Mật khẩu</label>
                        <input
                            type="password"
                            id="password"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            placeholder="Nhập mật khẩu"
                            required
                        />
                    </div>

                    <div className="form-actions">
                        <label className="checkbox-container">
                            <input type="checkbox" />
                            <span>Ghi nhớ đăng nhập</span>
                        </label>
                        <a href="#" className="forgot-password">Quên mật khẩu?</a>
                    </div>

                    <button type="submit" className="btn-primary btn-block">Đăng Nhập</button>
                </form>

                <div className="auth-footer">
                    Chưa có tài khoản? <Link to="/register">Đăng ký ngay</Link>
                </div>
            </div>
        </div>
    );
}

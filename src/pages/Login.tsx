import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShoppingCart, Store, User, Lock, Eye, EyeOff } from "lucide-react";

type UserRole = "cashier" | "manager";

export default function Login() {
  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
    role: "" as UserRole | "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (credentials.username && credentials.password && credentials.role) {
      localStorage.setItem(
        "user",
        JSON.stringify({
          username: credentials.username,
          role: credentials.role,
        })
      );
      navigate("/dashboard");
    }
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center p-4"
      style={{
        background:
          "linear-gradient(135deg, rgba(13,110,253,0.15), rgba(111,66,193,0.15))",
      }}
    >
      <div className="w-100" style={{ maxWidth: "500px" }}>
        {/* Logo */}
        <div className="text-center mb-4">
          <div
            className="d-inline-flex align-items-center justify-content-center rounded-circle shadow"
            style={{
              width: "80px",
              height: "80px",
              background:
                "linear-gradient(135deg, rgba(13,110,253,1), rgba(111,66,193,1))",
            }}
          >
            <Store className="text-white" size={40} />
          </div>
          <h1 className="fw-bold mt-3 text-primary">QuickMart POS</h1>
          <p className="text-muted">Hệ thống quản lý cửa hàng tiện lợi</p>
        </div>

        {/* Card */}
        <div className="card border-0 shadow-lg rounded-4">
          <div className="card-header text-center bg-white border-0">
            <h4 className="mb-1 fw-semibold text-dark">Đăng nhập hệ thống</h4>
            <p className="text-muted small mb-0">
              Vui lòng nhập thông tin đăng nhập để tiếp tục
            </p>
          </div>
          <div className="card-body p-4">
            <form onSubmit={handleLogin}>
              {/* Username */}
              <div className="mb-3">
                <label htmlFor="username" className="form-label fw-medium">
                  Tên đăng nhập
                </label>
                <div className="input-group">
                  <span className="input-group-text bg-primary text-white">
                    <User size={16} />
                  </span>
                  <input
                    type="text"
                    className="form-control"
                    id="username"
                    placeholder="Nhập tên đăng nhập"
                    value={credentials.username}
                    onChange={(e) =>
                      setCredentials((prev) => ({
                        ...prev,
                        username: e.target.value,
                      }))
                    }
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div className="mb-3">
                <label htmlFor="password" className="form-label fw-medium">
                  Mật khẩu
                </label>
                <div className="input-group">
                  <span className="input-group-text bg-primary text-white">
                    <Lock size={16} />
                  </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    className="form-control"
                    id="password"
                    placeholder="Nhập mật khẩu"
                    value={credentials.password}
                    onChange={(e) =>
                      setCredentials((prev) => ({
                        ...prev,
                        password: e.target.value,
                      }))
                    }
                    required
                  />
                  <span
                    className="input-group-text"
                    style={{ cursor: "pointer" }}
                    onClick={() => setShowPassword((prev) => !prev)}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </span>
                </div>
              </div>

              {/* Role */}
              <div className="mb-4">
                <label htmlFor="role" className="form-label fw-medium">
                  Vai trò
                </label>
                <select
                  id="role"
                  className="form-select"
                  value={credentials.role}
                  onChange={(e) =>
                    setCredentials((prev) => ({
                      ...prev,
                      role: e.target.value as UserRole,
                    }))
                  }
                  required
                >
                  <option value="">Chọn vai trò của bạn</option>
                  <option value="cashier">🛒 Nhân viên bán hàng</option>
                  <option value="manager">🏬 Quản lý cửa hàng</option>
                </select>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="btn w-100 text-white"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(13,110,253,1), rgba(111,66,193,1))",
                }}
              >
                Đăng nhập
              </button>
            </form>

            {/* Demo accounts */}
            <div className="mt-4 p-3 bg-light rounded-3 border">
              <p className="small text-muted mb-1 fw-bold">Demo tài khoản:</p>
              <p className="small text-muted mb-0">
                <strong>Nhân viên:</strong> cashier / password123
              </p>
              <p className="small text-muted mb-0">
                <strong>Quản lý:</strong> manager / admin123
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-3">
          <small className="text-muted">
            © 2024 QuickMart POS. Hệ thống quản lý cửa hàng tiện lợi.
          </small>
        </div>
      </div>
    </div>
  );
}

import { Store } from "lucide-react";
import { Badge, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

interface HeaderProps {
  username: string;
  role: string;
}

export default function Header({ username, role }: HeaderProps) {
  const navigate = useNavigate();

  return (
    <div className="bg-light border-bottom py-3 px-4 d-flex justify-content-between align-items-center">
      <div className="d-flex align-items-center">
        <div className="bg-primary text-white rounded p-2 me-2">
          <Store size={28} />
        </div>
        <div>
          <h5 className="mb-0">Khanh-Mart POS</h5>
          <small className="text-muted">Hệ thống quản lý cửa hàng tiện lợi</small>
        </div>
      </div>
      <div className="d-flex align-items-center gap-3">
        <div className="text-end">
          <div>Xin chào, {username}</div>
          <Badge bg={role === "manager" ? "primary" : "secondary"}>
            {role === "manager" ? "Quản lý cửa hàng" : "Nhân viên bán hàng"}
          </Badge>
        </div>
        <Button variant="outline-danger" onClick={() => {
          localStorage.removeItem("user");
          navigate("/login");
        }}>
          Đăng xuất
        </Button>
      </div>
    </div>
  );
}

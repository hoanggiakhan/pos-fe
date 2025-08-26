import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import StatsOverview from "./StatsOverview";
import QuickActions from "./QuickActions";
import SystemInfo from "./SystemInfo";
import { Card } from "react-bootstrap";

interface User {
  username: string;
  role: "cashier" | "manager";
}

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      navigate("/login");
      return;
    }
    setUser(JSON.parse(userData));
  }, [navigate]);

  if (!user) return null;

  const currentTime = new Date().toLocaleString("vi-VN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div>
      <Header username={user.username} role={user.role} />

      <div className="container py-4">
        <Card className="text-center mb-4">
          <Card.Body>
            <h3>Chào mừng đến với QuickMart POS</h3>
            <p className="text-muted">
              Hệ thống quản lý cửa hàng tiện lợi hiện đại.
            </p>
            <small className="text-muted">{currentTime}</small>
          </Card.Body>
        </Card>

        {user.role === "manager" && <StatsOverview />}
        <h4 className="mt-4">Chức năng chính</h4>
        <QuickActions role={user.role} />
        <SystemInfo />
      </div>
    </div>
  );
}

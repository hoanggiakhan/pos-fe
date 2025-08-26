// dashboardData.ts
import { DollarSign, ShoppingCart, Package, Users, BarChart3 } from "lucide-react";

export const stats = [
  { title: "Doanh thu hôm nay", value: "2,580,000đ", change: "+12%", icon: DollarSign, color: "text-success" },
  { title: "Đơn hàng", value: "127", change: "+8%", icon: ShoppingCart, color: "text-primary" },
  { title: "Sản phẩm", value: "1,250", change: "-3", icon: Package, color: "text-warning" },
  { title: "Nhân viên", value: "12", change: "+2", icon: Users, color: "text-info" },
];

export const quickActions = [
  { title: "Bán hàng", description: "Xử lý đơn hàng và thanh toán", icon: ShoppingCart, path: "/pos", color: "bg-primary", roles: ["cashier", "manager"] },
  { title: "Quản lý kho", description: "Quản lý tồn kho và nhập hàng", icon: Package, path: "/inventory", color: "bg-info", roles: ["manager"] },
  { title: "Nhân viên", description: "Quản lý thông tin nhân viên", icon: Users, path: "/employees", color: "bg-warning", roles: ["manager"] },
  { title: "Báo cáo", description: "Xem báo cáo doanh thu và thống kê", icon: BarChart3, path: "/reports", color: "bg-danger", roles: ["manager"] },
];

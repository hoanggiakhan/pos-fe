import { Card } from "react-bootstrap";
import { TrendingUp } from "lucide-react";

export default function SystemInfo() {
  return (
    <Card className="mt-4 border-primary">
      <Card.Header className="d-flex align-items-center gap-2">
        <TrendingUp size={20} className="text-primary" />
        <strong>Thông tin hệ thống</strong>
      </Card.Header>
      <Card.Body>
        <div className="row">
          <div className="col-md-4">
            <h6>Tính năng nổi bật</h6>
            <ul className="small text-muted">
              <li>Giao diện thân thiện</li>
              <li>Quản lý bán hàng nhanh</li>
              <li>Theo dõi tồn kho real-time</li>
              <li>Báo cáo doanh thu chi tiết</li>
            </ul>
          </div>
          <div className="col-md-4">
            <h6>Hỗ trợ</h6>
            <ul className="small text-muted">
              <li>Hotline: 1900-xxxx</li>
              <li>Email: support@quickmart.com</li>
              <li>Hướng dẫn sử dụng</li>
              <li>Đào tạo nhân viên</li>
            </ul>
          </div>
          <div className="col-md-4">
            <h6>Phiên bản hiện tại</h6>
            <ul className="small text-muted">
              <li>Version 2.1.0</li>
              <li>Cập nhật: 15/12/2024</li>
              <li>Tính năng mới</li>
              <li>Cải thiện hiệu suất</li>
            </ul>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
}

import { Card } from "react-bootstrap";
import { stats } from "./dashboardData";

export default function StatsOverview() {
  return (
    <div className="row g-3">
      {stats.map((stat, index) => (
        <div className="col-md-3" key={index}>
          <Card className="shadow-sm">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <small className="text-muted">{stat.title}</small>
                  <h5 className="fw-bold">{stat.value}</h5>
                  <div className={stat.color}>{stat.change}</div>
                </div>
                <div className="bg-light rounded-circle p-2">
                  <stat.icon size={28} />
                </div>
              </div>
            </Card.Body>
          </Card>
        </div>
      ))}
    </div>
  );
}

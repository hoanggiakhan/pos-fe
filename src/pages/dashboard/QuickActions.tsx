import { Card } from "react-bootstrap";
import { quickActions } from "./dashboardData";
import { useNavigate } from "react-router-dom";

interface QuickActionsProps {
  role: string;
}

export default function QuickActions({ role }: QuickActionsProps) {
  const navigate = useNavigate();
  const filteredActions = quickActions.filter(a => a.roles.includes(role));

  return (
    <div className="row g-3">
      {filteredActions.map((action, i) => (
        <div className="col-md-3" key={i}>
          <Card
            className="shadow-sm text-center p-3 h-100 cursor-pointer"
            onClick={() => navigate(action.path)}
            style={{ cursor: "pointer" }}
          >
            <div className={`${action.color} text-white rounded mb-3 p-3 d-inline-block`}>
              <action.icon size={28} />
            </div>
            <h6>{action.title}</h6>
            <small className="text-muted">{action.description}</small>
          </Card>
        </div>
      ))}
    </div>
  );
}

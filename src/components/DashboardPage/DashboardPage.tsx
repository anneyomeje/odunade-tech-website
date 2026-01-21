import DashboardHome from "../Dashboard/DashboardHome";
import RightRail from "../RightRail/RightRail";
import "./DashboardPage.css";

const DashboardPage = () => {
  return (
    <div className="dashboard-page">
      <DashboardHome />
      <RightRail />
    </div>
  );
};

export default DashboardPage;

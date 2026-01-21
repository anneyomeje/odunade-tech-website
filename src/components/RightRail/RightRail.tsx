import { useState } from "react";
import DashboardActions from "../DashboardActions/DashboardActions";
import TopEarners from "../TopEarners/TopEarners";
import "./RightRail.css";

const RightRail = () => {
  const [activeTab, setActiveTab] = useState<"actions" | "earners">("actions");

  return (
    <aside className="right-rail">
      <div className="rail-tabs">
        <button
          className={activeTab === "actions" ? "active" : ""}
          onClick={() => setActiveTab("actions")}
        >
          Actions
        </button>

        <button
          className={activeTab === "earners" ? "active" : ""}
          onClick={() => setActiveTab("earners")}
        >
          Top Earners
        </button>
      </div>

      <div className="rail-content">
        {activeTab === "actions" ? <DashboardActions /> : <TopEarners />}
      </div>
    </aside>
  );
};

export default RightRail;

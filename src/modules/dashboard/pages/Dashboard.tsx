import { Outlet } from "react-router-dom";

import { PersistentDrawerLeft } from "../../../shared";

const Dashboard = () => {
  return (
    <PersistentDrawerLeft>
      <Outlet />
    </PersistentDrawerLeft>
  );
};
export default Dashboard;

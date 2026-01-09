import { BrowserRouter } from "react-router";

import { Loading } from "../components/Loading";

import { AuthRoutes } from "./Auth.routes";
// import { EmployeeRoutes } from "./Employee.routes";
// import { ManagerRoutes } from "./Manager.routes";

const isLoading = false;

export function Routes() {

  if (isLoading) {
    return <Loading />;
  }

  return (
    <BrowserRouter>
      <AuthRoutes />
    </BrowserRouter>
  );
}

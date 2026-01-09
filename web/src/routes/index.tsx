import { BrowserRouter } from "react-router";

// import { AuthRoutes } from "./auth.routes";
// import { EmployeeRoutes } from "./Employee.routes";
import { ManagerRoutes } from "./Manager.routes";

export function Routes() {
    return (
        <BrowserRouter>
            <ManagerRoutes />
        </BrowserRouter>
    );
}
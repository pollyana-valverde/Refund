import { Route, Routes } from "react-router";

import { AppLayout } from "../layout/App.layout";
import { Refund } from "../pages/Refund";
import { NotFound } from "../pages/NotFound";

export function EmployeeRoutes() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route path="/" element={<Refund />} />
      </Route>
      
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

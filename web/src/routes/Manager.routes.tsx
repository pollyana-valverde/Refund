import { Route, Routes } from "react-router";

import { AppLayout } from "../layout/App.layout";

import { Dashboard } from "../pages/Dashboard";
import { Refund } from "../pages/Refund";
import { NotFound } from "../pages/NotFound";

export function ManagerRoutes() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="/refund/:id" element={<Refund />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
import Index from "./pages/list";
import Detail from "./pages/detail";

const routes = [
  {
    path: "/",
    exact: true,
    component: Index,
  },
  {
    path: "/detail",
    exact: true,
    component: Detail,
  },
];

export default routes;

import Index from "./pages/list";
import Detail from "./pages/detail";

const routes = [
  {
    path: "/",
    element: <Index />,
  },
  {
    path: "/detail",
    element: <Detail />,
  },
];

export default routes;

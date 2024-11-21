import { runApp } from "@music163/tango-boot";
import routes from "./routes";
// import './services';
import "./stores";
import "./index.less";

runApp({
  boot: {
    mountElement: document.querySelector("#root"),
    qiankun: false,
  },

  router: {
    type: "browser",
    config: routes,
  },
});

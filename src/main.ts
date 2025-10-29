import { ClickModel } from "./model";
import { ClickView } from "./view";
import { ClickController } from "./controller";

document.addEventListener("DOMContentLoaded", () => {
  const model = new ClickModel(0);
  const view  = new ClickView("app");
  new ClickController(model, view);
});

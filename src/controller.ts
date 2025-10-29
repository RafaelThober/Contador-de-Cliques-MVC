import { ClickModel } from "./model";
import { ClickView } from "./view";

export class ClickController {
  private model: ClickModel;
  private view: ClickView;

  constructor(model: ClickModel, view: ClickView) {
    this.model = model;
    this.view = view;

    this.view.bindHandlers({
      onClick: () => {
        this.model.increment();
        this.view.render(this.model.getCount());
      },
      onReset: () => {
        this.model.reset();
        this.view.render(this.model.getCount());
      },
    });
    this.view.render(this.model.getCount());
  }
}

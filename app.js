class ClickModel {
  #count;
  constructor(initialCount = 0) {
    this.#count = initialCount;
  }
  getCount() {
    return this.#count;
  }
  increment() {
    this.#count += 1;
  }
  reset() {
    this.#count = 0;
  }
}

class ClickView {
  constructor(rootId) {
    const root = document.getElementById(rootId);
    if (!root) throw new Error(`Elemento #${rootId} não encontrado`);
    this.root = root;
    this.root.innerHTML = `
      <style>
        :root { font-family: system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, "Helvetica Neue", Arial; }
        .mvc-shell { max-width: 420px; margin: 40px auto; padding: 24px; border: 1px solid #e5e5e5; border-radius: 14px; }
        h1 { margin: 0 0 16px; font-size: 20px; }
        .counter { display: flex; justify-content: center; align-items: center; margin: 18px 0 24px; }
        .count { font-weight: 700; font-size: 64px; line-height: 1; }
        .actions { display: flex; gap: 12px; }
        .btn { padding: 10px 14px; border-radius: 10px; border: 1px solid #111; background: #111; color: #fff; cursor: pointer; }
        .btn:active { transform: translateY(1px); }
        .btn-secondary { background: #fff; color: #111; }
      </style>

      <div class="mvc-shell">
        <h1>Contador de Cliques</h1>
        <div class="counter">
          <span id="count" class="count">0</span>
        </div>
        <div class="actions">
          <button id="btnClick" class="btn">Clique</button>
          <button id="btnReset" class="btn btn-secondary">Resetar</button>
        </div>
      </div>
    `;
    this.countEl  = this.root.querySelector("#count");
    this.clickBtn = this.root.querySelector("#btnClick");
    this.resetBtn = this.root.querySelector("#btnReset");
  }

  bindHandlers(handlers) {
    this.clickBtn.addEventListener("click", () => handlers.onClick());
    this.resetBtn.addEventListener("click", () => handlers.onReset());
  }

  render(count) {
    this.countEl.textContent = String(count);
  }
}
class ClickController {
  constructor(model, view) {
    this.model = model;
    this.view  = view;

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

    // Render inicial
    this.view.render(this.model.getCount());
  }
}
document.addEventListener("DOMContentLoaded", () => {
  const model = new ClickModel(0);
  const view  = new ClickView("app");
  new ClickController(model, view);
});

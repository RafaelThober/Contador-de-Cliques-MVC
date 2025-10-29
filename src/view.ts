export type ViewHandlers = {
  onClick: () => void;
  onReset: () => void;
};

export class ClickView {
  private root: HTMLElement;
  private countEl: HTMLSpanElement;
  private clickBtn: HTMLButtonElement;
  private resetBtn: HTMLButtonElement;

  constructor(rootId: string) {
    const root = document.getElementById(rootId);
    if (!root) throw new Error(`Elemento #${rootId} não encontrado`);
    this.root = root;

    // Monta a UI
    this.root.innerHTML = `
      <div class="mvc-shell">
        <h1>Contador de Cliques (MVC)</h1>
        <div class="counter">
          <span id="count" class="count">0</span>
        </div>
        <div class="actions">
          <button id="btnClick" class="btn">Clique</button>
          <button id="btnReset" class="btn btn-secondary">Resetar</button>
        </div>
      </div>
    `;

    this.countEl  = this.root.querySelector<HTMLSpanElement>("#count")!;
    this.clickBtn = this.root.querySelector<HTMLButtonElement>("#btnClick")!;
    this.resetBtn = this.root.querySelector<HTMLButtonElement>("#btnReset")!;
  }

  public bindHandlers(handlers: ViewHandlers): void {
    this.clickBtn.addEventListener("click", () => handlers.onClick());
    this.resetBtn.addEventListener("click", () => handlers.onReset());
  }

  public render(count: number): void {
    this.countEl.textContent = String(count);
  }
}

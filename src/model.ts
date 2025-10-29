export class ClickModel {
  private count: number;

  constructor(initialCount: number = 0) {
    this.count = initialCount;
  }

  public getCount(): number {
    return this.count;
  }

  public increment(): void {
    this.count += 1;
  }

  public reset(): void {
    this.count = 0;
  }
}

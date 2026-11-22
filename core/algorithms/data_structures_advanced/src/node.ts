export class Node {
  readonly #value: number;

  protected constructor(value: number) {
    this.#value = value;
  }

  get value(): number {
    return this.#value;
  }
}

// efficient_sort — Quick, Merge, Heap y árbol rojo-negro LLRB 2-3.
//
// Especificación: docs/core/algorithms/08_Efficient_Sort.md
// Guía por familias: docs/implementations/08_Efficient_Sort.md
//
// Contrato: las cuatro funciones reciben `number[] | null` (con negativos, cero
// y duplicados) y devuelven los valores en orden ascendente conservando todas
// las repeticiones, o `null` si la entrada es ausente. El array vacío `[]` es
// una salida presente, distinguible de `null`. No hay excepciones de validación
// y no se llama a `sort()` de la biblioteca estándar.
//
// Propiedad y mutación (V1 OO, familia F1):
//   `quickSort` y `heapSort` ordenan el array recibido in-place y devuelven ESE
//   mismo array (`===`);
//   `mergeSort` y `redBlackTreeSort` devuelven un array NUEVO y no tocan la
//   entrada, ni siquiera con 0 o 1 elemento.
//
// Superficie de prueba (Vía B): `heapBuild`, `siftDown`, `rbEmpty`, `rbInsert`,
// `rbToSequence` y `rbRoot` son la superficie mínima de paso e inspección de
// solo lectura; la comprobación de invariantes vive en `test/`.

class RedBlackNode {
  key: number;
  count: number;
  color: "red" | "black";
  left: RedBlackNode | null;
  right: RedBlackNode | null;

  constructor(key: number) {
    this.key = key;
    this.count = 1;
    this.color = "red";
    this.left = null;
    this.right = null;
  }
}

export type RedBlackNodeView = {
  readonly key: number;
  readonly count: number;
  readonly color: "red" | "black";
  readonly left: RedBlackNodeView | null;
  readonly right: RedBlackNodeView | null;
};

/** Árbol LLRB 2-3 que usa `redBlackTreeSort`: raíz propia y nada más. */
export class RedBlackTree {
  #root: RedBlackNode | null = null;

  /** Inserción completa: repara el camino y pinta la raíz de negro. */
  insert(value: number): void {
    const root = llrbInsert(this.#root, value);
    root.color = "black";
    this.#root = root;
  }

  /** Raíz del árbol, o `null` si está vacío. */
  get root(): RedBlackNode | null {
    return this.#root;
  }
}

/** Intercambio O(1) sobre el array mutable. */
const swap = (arr: number[], i: number, j: number): void => {
  const temp = arr[i];
  arr[i] = arr[j];
  arr[j] = temp;
};

// --- Quick Sort -------------------------------------------------------------

/**
 * Quick Sort in-place (Hoare, pivote en el índice central).
 *
 * `null` → `null`; en cualquier otro caso devuelve el mismo array ordenado.
 * Recurre solo sobre la partición menor e itera la mayor: la pila queda en
 * O(log n) aunque el tiempo sea O(n²) en el peor caso.
 */
export function quickSort(arr: number[] | null): number[] | null {
  if (arr === null) return null;
  if (arr.length > 1) {
    quickSortRange(arr, 0, arr.length - 1);
  }
  return arr;
}

const quickSortRange = (arr: number[], low: number, high: number): void => {
  let lo = low;
  let hi = high;
  while (lo < hi) {
    const p = partition(arr, lo, hi);
    if (p - lo < hi - p - 1) {
      quickSortRange(arr, lo, p);
      lo = p + 1;
    } else {
      quickSortRange(arr, p + 1, hi);
      hi = p;
    }
  }
};

/**
 * Hoare: devuelve una frontera `p` con `low <= p < high` (no la posición final
 * del pivote). El pivote está en el índice central y no cambia durante la
 * partición.
 */
const partition = (arr: number[], low: number, high: number): number => {
  const pivot = arr[low + Math.floor((high - low) / 2)];
  let i = low;
  let j = high;
  for (;;) {
    while (i < high && arr[i] < pivot) i++;
    while (j > low && arr[j] > pivot) j--;
    if (i >= j) return j;
    swap(arr, i, j);
    i++;
    j--;
  }
};

// --- Merge Sort -------------------------------------------------------------

/**
 * Merge Sort top-down y estable.
 *
 * `null` → `null`; en cualquier otro caso devuelve un array nuevo sin tocar la
 * entrada, también para 0 y 1 elemento. O(n log n) siempre y O(n) auxiliar.
 */
export function mergeSort(arr: number[] | null): number[] | null {
  if (arr === null) return null;
  return mergeSortSlice(arr);
}

const mergeSortSlice = (arr: number[]): number[] => {
  if (arr.length <= 1) return [...arr];
  const mid = Math.floor(arr.length / 2);
  const left = mergeSortSlice(arr.slice(0, mid));
  const right = mergeSortSlice(arr.slice(mid));
  return merge(left, right);
};

/** Fusión manual estable: en caso de empate gana la izquierda. */
const merge = (left: number[], right: number[]): number[] => {
  const result: number[] = [];
  let i = 0;
  let j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) {
      result.push(left[i]);
      i++;
    } else {
      result.push(right[j]);
      j++;
    }
  }
  while (i < left.length) {
    result.push(left[i]);
    i++;
  }
  while (j < right.length) {
    result.push(right[j]);
    j++;
  }
  return result;
};

// --- Heap Sort --------------------------------------------------------------

/**
 * Heap Sort con max-heap plano sobre el propio array.
 *
 * `null` → `null`; en cualquier otro caso devuelve el mismo array ordenado.
 * O(n log n) peor y O(1) de memoria auxiliar.
 */
export function heapSort(arr: number[] | null): number[] | null {
  if (arr === null) return null;
  const n = arr.length;
  if (n > 1) {
    heapBuild(arr);
    for (let last = n - 1; last > 0; last--) {
      swap(arr, 0, last);
      siftDown(arr, last, 0);
    }
  }
  return arr;
}

/** Construcción bottom-up del max-heap plano: O(n). */
export function heapBuild(arr: number[] | null): number[] | null {
  if (arr === null) return null;
  const n = arr.length;
  for (let i = Math.floor(n / 2); i > 0; i--) {
    siftDown(arr, n, i - 1);
  }
  return arr;
}

/**
 * Restaura el max-heap sobre el prefijo `arr[0, n)` descendiendo desde `root`.
 *
 * Precondición: `0 <= root < n <= arr.length`; si no se cumple devuelve `null`
 * sin mutar el array. Iterativo (sin pila) y O(log n).
 */
export function siftDown(
  arr: number[] | null,
  n: number,
  root: number,
): number[] | null {
  if (arr === null) return null;
  if (n > arr.length || root < 0 || root >= n) return null;
  const half = Math.floor(n / 2);
  let current = root;
  while (current < half) {
    let largest = current;
    const left = 2 * current + 1;
    const right = left + 1;
    if (arr[left] > arr[largest]) largest = left;
    if (right < n && arr[right] > arr[largest]) largest = right;
    if (largest === current) break;
    swap(arr, current, largest);
    current = largest;
  }
  return arr;
}

// --- Árbol rojo-negro LLRB (2-3) -------------------------------------------

/**
 * Ordena insertando cada valor en un LLRB 2-3 con contador y emitiendo las
 * claves in-order.
 *
 * `null` → `null`; en cualquier otro caso devuelve un array nuevo. Construir
 * cuesta O(n log(d + 1)) con `d` claves distintas y emitir, Θ(n).
 */
export function redBlackTreeSort(arr: number[] | null): number[] | null {
  if (arr === null) return null;
  const tree = new RedBlackTree();
  for (const value of arr) {
    tree.insert(value);
  }
  return rbToSequence(tree);
}

/** `isRed(null)` es `false` y nunca se leen campos de `null`. */
const isRed = (node: RedBlackNode | null): boolean =>
  node !== null && node.color === "red";

const opposite = (color: "red" | "black"): "red" | "black" =>
  color === "red" ? "black" : "red";

const recolor = (node: RedBlackNode | null): void => {
  if (node !== null) node.color = opposite(node.color);
};

/** Cambio de colores: el nodo pasa a rojo y sus dos hijos rojos a negros. */
const flipColors = (node: RedBlackNode): void => {
  node.color = opposite(node.color);
  recolor(node.left);
  recolor(node.right);
};

/** Rotación izquierda: el enlace rojo derecho sube y se hace izquierdo. */
const rotateLeft = (node: RedBlackNode): RedBlackNode => {
  const child = node.right;
  if (child === null) return node;
  node.right = child.left;
  child.left = node;
  child.color = node.color;
  node.color = "red";
  return child;
};

/** Rotación derecha: el enlace rojo izquierdo sube y se hace derecho. */
const rotateRight = (node: RedBlackNode): RedBlackNode => {
  const child = node.left;
  if (child === null) return node;
  node.left = child.right;
  child.right = node;
  child.color = node.color;
  node.color = "red";
  return child;
};

/**
 * Inserción LLRB 2-3 de referencia, sin enlaces al padre. Devuelve la raíz del
 * subárbol, que puede ser roja: ennegrecerla es tarea de `RedBlackTree.insert`.
 */
const llrbInsert = (
  node: RedBlackNode | null,
  value: number,
): RedBlackNode => {
  if (node === null) return new RedBlackNode(value);
  if (value < node.key) {
    node.left = llrbInsert(node.left, value);
  } else if (value > node.key) {
    node.right = llrbInsert(node.right, value);
  } else {
    node.count += 1;
  }
  let root = node;
  if (isRed(root.right) && !isRed(root.left)) {
    root = rotateLeft(root);
  }
  if (isRed(root.left) && isRed(root.left!.left)) {
    root = rotateRight(root);
  }
  if (isRed(root.left) && isRed(root.right)) {
    flipColors(root);
  }
  return root;
};

/** Emisión in-order: O(n), porque `push` es O(1) amortizado. */
const appendInOrder = (node: RedBlackNode | null, result: number[]): void => {
  if (node === null) return;
  appendInOrder(node.left, result);
  for (let i = 0; i < node.count; i++) {
    result.push(node.key);
  }
  appendInOrder(node.right, result);
};

/** Árbol vacío: punto de partida de la superficie de prueba. */
export function rbEmpty(): RedBlackTree {
  return new RedBlackTree();
}

/** Inserción completa en el árbol (repara y ennegrece la raíz). */
export function rbInsert(tree: RedBlackTree, value: number): void {
  tree.insert(value);
}

/** Recorrido in-order: emite cada clave tantas veces como se insertó. */
export function rbToSequence(tree: RedBlackTree): number[] | null {
  const result: number[] = [];
  appendInOrder(tree.root, result);
  return result;
}

/** Inspector de solo lectura: raíz del árbol, o `null` si está vacío. */
export function rbRoot(tree: RedBlackTree): RedBlackNodeView | null {
  return tree.root;
}

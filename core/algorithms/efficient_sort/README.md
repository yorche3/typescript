# Efficient Sort — TypeScript

Implementación de la especificación [08_Efficient_Sort](https://yorche3.github.io/programming_languages/core/algorithms/08_Efficient_Sort/) en **TypeScript**, usando **Jest** y **ts-jest** para las pruebas unitarias y `tsc --noEmit` como verificación estática.

**ES:** Cuatro ordenamientos construidos a mano —`quickSort`, `mergeSort`, `heapSort` y `redBlackTreeSort`— sobre arrays nativos de JavaScript. Los dos primeros mutables ordenan in-place y devuelven el mismo array; merge y rojo-negro devuelven un array nuevo sin tocar la entrada. La entrada ausente se representa con `null` y el árbol rojo-negro es un LLRB 2-3 propio con nodo propio y contador de duplicados.

**EN:** Four hand-built sorts —`quickSort`, `mergeSort`, `heapSort`, and `redBlackTreeSort`— over native JavaScript arrays. The two mutable ones sort in-place and return the same array; merge and red-black return a new array without touching the input. Absent input is represented by `null`, and the red-black tree is an own LLRB 2-3 with its own node and duplicate counter.

---

## 📂 Archivos y estructura / Files & Structure

| Archivo / Directory | Propósito / Purpose |
|---|---|
| [`package.json`](package.json) | Manifiesto npm con scripts (`test`, `build`) y devDependencies (TypeScript, Jest, ts-jest). / npm manifest with scripts (`test`, `build`) and devDependencies (TypeScript, Jest, ts-jest). |
| [`tsconfig.json`](tsconfig.json) | Compilación estricta (`ES2022`, `NodeNext`, `strict`) sobre `src/` y `test/`. / Strict compilation (`ES2022`, `NodeNext`, `strict`) over `src/` and `test/`. |
| [`jest.config.cjs`](jest.config.cjs) | Jest con preset `ts-jest`, raíz `test/` y mapeo de extensiones `.js` a fuentes `.ts`. / Jest with `ts-jest` preset, `test/` root, and `.js` extension mapping to `.ts` sources. |
| [`.gitignore`](.gitignore) | Ignora `node_modules/`, `dist/`, `coverage/` y `package-lock.json`. / Ignores `node_modules/`, `dist/`, `coverage/`, and `package-lock.json`. |
| [`src/index.ts`](src/index.ts) | Barrel que reexporta las cuatro operaciones del contrato. / Barrel re-exporting the four contract operations. |
| [`src/efficient-sort.ts`](src/efficient-sort.ts) | Las cuatro operaciones, el heap plano y el árbol LLRB con su nodo, superficie de prueba e inspectores. / The four operations, the flat heap, and the LLRB tree with its node, test surface, and inspectors. |
| [`test/sorting.test.ts`](test/sorting.test.ts) | Grupo de ordenamiento y propiedad: 10 casos de la especificación × 4 algoritmos + ausencia. / Sorting and ownership group: 10 specification cases × 4 algorithms + absence. |
| [`test/heap.test.ts`](test/heap.test.ts) | Grupo del heap: construcción, extracción sucesiva, `siftDown` puntual y llamadas inválidas. / Heap group: build, successive extraction, single `siftDown`, and invalid calls. |
| [`test/red-black.test.ts`](test/red-black.test.ts) | Grupo del árbol: invariantes tras cada inserción, árbol vacío y contadores. / Tree group: invariants after each insertion, empty tree, and counters. |
| [`test/expect-case.ts`](test/expect-case.ts) | Helper de aserción que adjunta el nombre del caso al fallo. / Assertion helper that attaches the case name to a failure. |

```text
efficient_sort/
├── .gitignore
├── jest.config.cjs
├── package.json
├── tsconfig.json
├── src/
│   ├── efficient-sort.ts   # quick, merge, heap y LLRB + superficie de prueba
│   └── index.ts            # barrel
├── test/
│   ├── expect-case.ts
│   ├── heap.test.ts
│   ├── red-black.test.ts
│   └── sorting.test.ts
└── README.md
```

**ES:** El layout real se desvía del propuesto en «Ubicación esperada» de la especificación: `src/efficient_sort.ext` pasa a `src/efficient-sort.ts` más un barrel, y `test/efficient_sort_test.ext` + `run_tests.ext` pasan a tres suites `.test.ts` ejecutadas por Jest. El motivo está en _Adaptaciones idiomáticas_.

**EN:** The real layout deviates from the specification's "Expected Location": `src/efficient_sort.ext` becomes `src/efficient-sort.ts` plus a barrel, and `test/efficient_sort_test.ext` + `run_tests.ext` become three `.test.ts` suites run by Jest. The reason is stated under _Idiomatic adaptations_.

---

## 🛠️ Enfoque y construcción / Approach & Build

**ES:** El paquete se creó manualmente como librería TypeScript siguiendo la convención de los módulos del repositorio: código en `src/`, pruebas en `test/`, TypeScript estricto y Jest con `ts-jest`. No hay punto de entrada ejecutable ni código de ejemplo; el barrel `src/index.ts` expone solo las cuatro operaciones del contrato, y el resto del archivo son helpers internos y la superficie de prueba declarada.

**EN:** The package was created manually as a TypeScript library following the repository's module convention: code under `src/`, tests under `test/`, strict TypeScript, and Jest with `ts-jest`. There is no executable entry point or example code; the `src/index.ts` barrel exposes only the four contract operations, and the rest of the file holds internal helpers and the declared test surface.

**ES:** El andamiaje toma de la base `data_structures_basics` la separación `src/`–`test/`, el manifiesto npm, `tsconfig.json` estricto con `NodeNext`, `jest.config.cjs` y el barrel; de la base `numbers` toma el estilo de suites declarativas con casos en tablas y la verificación estática `tsc --noEmit`. Ninguna base aporta el dominio de este módulo: `null` como ausencia, negativos, duplicados y la superficie de inspección vienen de la especificación 08.

**EN:** The scaffolding takes from the `data_structures_basics` base the `src/`–`test/` split, the npm manifest, strict `tsconfig.json` with `NodeNext`, `jest.config.cjs`, and the barrel; from the `numbers` base it takes the declarative case-table suites and the `tsc --noEmit` static check. Neither base supplies this module's domain: `null` as absence, negatives, duplicates, and the inspection surface come from specification 08.

### Inicialización / Initialization

```bash
mkdir -p typescript/core/algorithms/efficient_sort/{src,test}
cd typescript/core/algorithms/efficient_sort
npm init -y
npm install --save-dev jest ts-jest typescript @types/jest
```

---

## 📄 Configuración clave / Key Configuration

### `package.json`

```json
{
  "name": "typescript-efficient_sort",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "test": "jest --runInBand",
    "build": "tsc --noEmit"
  },
  "devDependencies": {
    "@types/jest": "^29.5.14",
    "jest": "^29.7.0",
    "ts-jest": "^29.2.5",
    "typescript": "^5.8.3"
  }
}
```

### `tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "isolatedModules": true,
    "types": ["jest"],
    "esModuleInterop": true,
    "skipLibCheck": true,
    "rootDir": ".",
    "outDir": "dist"
  },
  "include": ["src/**/*.ts", "test/**/*.ts"]
}
```

**ES:** `strict` activa `strictNullChecks`, que es lo que permite declarar el contrato como `number[] | null` y obliga a comprobar la ausencia antes de leer el tamaño. `types: ["jest"]` expone `describe`, `test` y `expect` durante el type-check, y `include` cubre módulo y suites.

**EN:** `strict` enables `strictNullChecks`, which is what allows declaring the contract as `number[] | null` and forces checking absence before reading a size. `types: ["jest"]` exposes `describe`, `test`, and `expect` during type checking, and `include` covers both module and suites.

### `jest.config.cjs`

```javascript
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/test'],
  testMatch: ['**/*.test.ts'],
  // Las rutas de `src/` llevan la extensión `.js` que exige `moduleResolution:
  // NodeNext` para el código emitido; sin este mapeo, jest busca `node.js` en el
  // disco en vez del `node.ts` fuente.
  moduleNameMapper: {
    '^(\\.{1,2}/.*)\\.js$': '$1'
  }
};
```

**ES:** Con `NodeNext`, los imports del código fuente terminan en `.js` aunque el archivo sea `.ts`; `moduleNameMapper` resuelve esa extensión hacia el fuente para que Jest no busque un archivo compilado inexistente.

**EN:** Under `NodeNext`, source imports end in `.js` even though the file is `.ts`; `moduleNameMapper` maps that extension back to the source so Jest does not look for a nonexistent compiled file.

---

## 🚀 Compilación y ejecución / Build & Run

### Requisitos / Requirements

- **Node.js** v22.22.1 y **npm** 11.11.1.
- **TypeScript** 5.9.3 instalado localmente (rango `^5.8.3` en el manifiesto).
- **Jest** 29.7.0 y **ts-jest** 29.2.5 como dependencias locales del paquete.

```bash
node --version
npm --version
npx tsc --version
```

### Verificación estática y pruebas / Static check & tests

```bash
npm install
npm run build
npm test
```

**Salida real / Actual output:**

```text
$ npm run build

> typescript-efficient_sort@1.0.0 build
> tsc --noEmit
```

```text
$ npm test

> typescript-efficient_sort@1.0.0 test
> jest --runInBand

PASS test/red-black.test.ts
PASS test/sorting.test.ts
PASS test/heap.test.ts

Test Suites: 3 passed, 3 total
Tests:       64 passed, 64 total
Snapshots:   0 total
Time:        0.33 s, estimated 1 s
Ran all test suites.
```

**ES:** `tsc --noEmit` no emite errores ni warnings y `npm test` ejecuta 64 tests en 3 suites. El runner oficial del sprint (`scripts/data/typescript_test.sh`) ejecuta el mismo Jest y verifica el informe JSON: `test_exit=0`, veredicto verde, registrado en el acta `docs/evidence/algorithms/efficient_sort/typescript.md`.

**EN:** `tsc --noEmit` emits no errors or warnings, and `npm test` runs 64 tests in 3 suites. The sprint's official runner (`scripts/data/typescript_test.sh`) runs the same Jest and validates the JSON report: `test_exit=0`, green verdict, recorded in `docs/evidence/algorithms/efficient_sort/typescript.md`.

---

## 🧠 Algoritmos y operaciones / Algorithms & Operations

| Operación / Operation | Entrada → salida / Input → output | Complejidad / Complexity | Notas / Notes |
|---|---|---|---|
| `quickSort(arr)` | `number[] \| null → number[] \| null` | $O(n \log n)$ promedio / average, $O(n^2)$ peor / worst; pila $O(\log n)$ | Hoare con pivote en el índice central; **in-place**, devuelve el mismo array (`===`). / Hoare with middle-index pivot; **in-place**, returns the same array (`===`). |
| `mergeSort(arr)` | `number[] \| null → number[] \| null` | $O(n \log n)$ en todos los casos; $O(n)$ auxiliar | Top-down y estable; devuelve un array **nuevo** y no toca la entrada, tampoco con 0 o 1 elemento. / Top-down and stable; returns a **new** array and leaves the input untouched, even with 0 or 1 element. |
| `heapSort(arr)` | `number[] \| null → number[] \| null` | $O(n \log n)$ peor; $O(1)$ auxiliar | Max-heap plano implícito en el array; **in-place**, devuelve el mismo array. / Flat max-heap implicit in the array; **in-place**, returns the same array. |
| `redBlackTreeSort(arr)` | `number[] \| null → number[] \| null` | $O(n \log(d+1))$ construir + $\Theta(n)$ emitir; $O(n)$ árbol y salida | LLRB 2-3 con contador; devuelve un array **nuevo** sin tocar la entrada. / Counted LLRB 2-3; returns a **new** array without touching the input. |
| `heapBuild(arr)` | `number[] \| null → number[] \| null` | $O(n)$ | Superficie de prueba: construcción bottom-up del max-heap sobre el array recibido. / Test surface: bottom-up max-heap build over the received array. |
| `siftDown(arr, n, root)` | `(number[] \| null, number, number) → number[] \| null` | $O(\log n)$ | Superficie de prueba: restaura el heap en `[0, n)`; `null` si `null` o límites inválidos, sin mutar. / Test surface: restores the heap over `[0, n)`; `null` for `null` or invalid bounds, without mutating. |
| `rbEmpty()`, `rbInsert(tree, v)`, `rbToSequence(tree)`, `rbRoot(tree)` | árbol LLRB → árbol, `void`, `number[] \| null`, `RedBlackNodeView \| null` | $O(1)$, $O(\log(d+1))$, $\Theta(n)$, $O(1)$ | Superficie de prueba e inspección de solo lectura del árbol. / Tree test and read-only inspection surface. |

### Quick Sort: separar antes de ordenar / Separate before sorting

**ES:** La idea es no colocar cada valor en su sitio, sino **separar** los menores de los mayores alrededor de un pivote y ordenar cada lado por separado. `partition` es Hoare: mantiene una región izquierda con valores `<= pivot`, una derecha con valores `>= pivot` y una región pendiente entre ambas; los dos índices avanzan incluso en igualdad, por eso los duplicados no bloquean el proceso. El pivote se toma del índice central (`arr[low + floor((high-low)/2)]`) y no cambia durante la partición; se elige de nuevo en cada subproblema. La **invariante** es que todo lo que queda a la izquierda de la frontera devuelta es `<=` todo lo de la derecha, y que los subproblemas son estrictamente menores que el actual. **Termina** porque cada llamada reduce el rango y los casos de cero o un elemento no hacen nada. La **frontera** `p` que devuelve Hoare no es la posición final del pivote: cumple `low <= p < high` y la recursión usa `[low, p]` y `[p+1, high]`. `quickSortRange` recurre solo sobre la partición menor e itera sobre la mayor, así la pila queda en $O(\log n)$ aunque el tiempo sea $O(n^2)$ en el peor caso; el pivote central determinista no garantiza la mediana, así que el promedio no es una cota universal.

**EN:** The idea is not to place every value, but to **separate** smaller from larger values around a pivot and sort each side separately. `partition` is Hoare: it keeps a left region with values `<= pivot`, a right region with values `>= pivot`, and a pending region between them; both indices advance even on equality, which is why duplicates cannot stall the process. The pivot comes from the middle index (`arr[low + floor((high-low)/2)]`) and does not change during a partition; it is chosen anew for each subproblem. The **invariant** is that everything left of the returned boundary is `<=` everything right of it, and that subproblems are strictly smaller than the current one. It **terminates** because every call shrinks the range and the zero/singleton cases do nothing. Hoare's **boundary** `p` is not the pivot's final position: it satisfies `low <= p < high`, and recursion uses `[low, p]` and `[p+1, high]`. `quickSortRange` recurses only on the smaller partition and iterates over the larger, so the stack stays $O(\log n)$ even when time is $O(n^2)$ in the worst case; a deterministic middle pivot does not guarantee the median, so the average is not a universal bound.

**ES — ejemplo razonado:** con `[2, 3, 1]`, el pivote es `3` (índice central `1`). El recorrido izquierdo se detiene en `3` (no es menor) y el derecho en `1` (no es mayor); se intercambian y el array queda `[2, 1, 3]`; los índices se cruzan y `partition` devuelve `p = 1`. La frontera deja `[2, 1 | 3]`, donde el `3` no es el pivote final sino el borde. Solo falta ordenar `[2, 1]`: pivote `2`, intercambio, `[1, 2]`. El resultado es `[1, 2, 3]`, sin fusión, porque todo lo izquierdo ya es `<=` todo lo derecho.

**EN — worked example:** for `[2, 3, 1]`, the pivot is `3` (middle index `1`). The left scan stops at `3` (not smaller) and the right scan at `1` (not larger); they swap and the array becomes `[2, 1, 3]`; the indices cross and `partition` returns `p = 1`. The boundary leaves `[2, 1 | 3]`, where `3` is the edge, not the pivot's final position. Only `[2, 1]` remains: pivot `2`, swap, `[1, 2]`. The result is `[1, 2, 3]` with no merge, because everything left is already `<=` everything right.

### Merge Sort: ordenar antes de unir / Sort before joining

**ES:** Merge no adivina un pivote: divide por tamaño hasta obtener piezas trivialmente ordenadas y resuelve el problema de **unir dos secuencias ya ordenadas**. Cada cabeza es el mínimo de su propia parte, así que la menor de las dos es el mínimo pendiente global. La **invariante** de `merge` es que la salida escrita está ordenada y contiene exactamente los elementos consumidos; tomar la menor cabeza y agotar ambas partes la conserva. La comparación usa `<=` a favor de la izquierda, lo que da **estabilidad**: dos apariciones iguales mantienen su orden relativo. **Termina** porque cada nivel reduce el tamaño a la mitad y las piezas de uno se fusionan en un número finito de pasos. Cada nivel consume $O(n)$ y hay $O(\log n)$ niveles, de ahí $O(n \log n)$ en todos los casos, a cambio de $O(n)$ de memoria viva en el pico. La copia del caso base (`[...arr]`) es la `copy_sequence` del pseudocódigo y es lo que hace que incluso `[]` y `[x]` devuelvan un contenedor distinto.

**EN:** Merge guesses no pivot: it divides by size until pieces are trivially sorted, then solves **joining two already sorted sequences**. Each head is the minimum of its own part, so the smaller of the two is the global pending minimum. The `merge` **invariant** is that the written output is ordered and contains exactly the consumed items; choosing the smaller head and exhausting both parts preserves it. The comparison uses `<=` in favour of the left side, which yields **stability**: equal occurrences keep their relative order. It **terminates** because each level halves the size and singleton pieces merge in a finite number of steps. Each level consumes $O(n)$ and there are $O(\log n)$ levels, hence $O(n \log n)$ in all cases at the cost of $O(n)$ peak live memory. The base-case copy (`[...arr]`) is the pseudocode's `copy_sequence` and is what makes even `[]` and `[x]` return a distinct container.

**ES — ejemplo razonado:** `[4, 1, 3, 2]` se divide en `[4, 1]` y `[3, 2]`, que se ordenan como `[1, 4]` y `[2, 3]`. La fusión compara cabezas: `1 <= 2` toma `1`, luego `2`, luego `3` y al agotarse la derecha copia el `4` restante. La entrada original queda intacta y la salida es un array nuevo.

**EN — worked example:** `[4, 1, 3, 2]` splits into `[4, 1]` and `[3, 2]`, sorted as `[1, 4]` and `[2, 3]`. The merge compares heads: `1 <= 2` takes `1`, then `2`, then `3`, and once the right side is exhausted it copies the remaining `4`. The original input stays untouched and the output is a new array.

### Heap Sort: conservar solo el orden necesario / Retain only the needed order

**ES:** Una cola de prioridad atiende por prioridad, no por llegada. El heap es su base: no ordena todos los valores entre sí, solo garantiza que cada padre de un max-heap sea `>=` sus hijos; por transitividad la raíz es el máximo global. El árbol es **completo** y por eso cabe implícito en el array, con hijos `2i + 1` y `2i + 2` y sin objetos `Node`. `heapBuild` construye de abajo arriba empezando por los últimos padres, de modo que sus hijos ya son heaps; esa construcción cuesta $O(n)$, no $n \log n$. `siftDown` recibe subárboles hijos que ya son heaps: si el padre es demasiado pequeño se intercambia con el **mayor** hijo (elegir el menor no arreglaría el nivel) y el posible defecto queda solo más abajo; cada paso desciende, así que **termina** en una hoja o en un padre suficientemente grande. La **invariante** de ordenación es «prefijo heap, sufijo ordenado, todo valor del prefijo `<=` todo valor del sufijo»: se intercambia la raíz máxima con el último activo, se reduce el heap y se repara con `siftDown`. Hay $O(n)$ extracciones de $O(\log n)$ y `siftDown` es iterativo, así que la memoria auxiliar es $O(1)$.

**EN:** A priority queue serves by priority, not arrival. The heap is its base: it does not order all values against one another, only ensures each max-heap parent is `>=` its children; by transitivity the root is the global maximum. The tree is **complete**, so it fits implicitly in the array at child indices `2i + 1` and `2i + 2`, with no `Node` objects. `heapBuild` builds bottom-up from the last parents, so their children are already heaps; that build costs $O(n)$, not $n \log n$. `siftDown` receives child subtrees that are already heaps: if the parent is too small it swaps with the **larger** child (the smaller one would not repair the level), leaving any defect only below; each step descends, so it **terminates** at a leaf or at a sufficiently large parent. The sorting **invariant** is "heap prefix, sorted suffix, every prefix value `<=` every suffix value": the maximum root is swapped with the last active item, the heap shrinks, and `siftDown` repairs it. There are $O(n)$ extractions of $O(\log n)$ each, and `siftDown` is iterative, so auxiliary memory is $O(1)$.

**ES — ejemplo razonado:** `heapBuild([2, 1, 3])` parte de `i = 1`; el hijo izquierdo `3` supera al padre `1` y se intercambian: `[3, 1, 2]`. La extracción intercambia la raíz con el último activo (`[2, 1 | 3]`) y `siftDown(arr, 2, 0)` deja el prefijo `[2, 1]`, que ya es heap porque `1 < 2`; la segunda extracción da `[1 | 2, 3]`. No se usa in-order: el heap `[3, 1, 2]` daría `1, 3, 2`, que no está ordenado.

**EN — worked example:** `heapBuild([2, 1, 3])` starts at `i = 1`; left child `3` beats parent `1` and they swap: `[3, 1, 2]`. Extraction swaps the root with the last active item (`[2, 1 | 3]`) and `siftDown(arr, 2, 0)` leaves the prefix `[2, 1]`, already a heap because `1 < 2`; the second extraction yields `[1 | 2, 3]`. In-order is not used: heap `[3, 1, 2]` would yield `1, 3, 2`, which is not sorted.

### Rojo-negro y LLRB: ordenar enlaces sin formar una cadena / Order links without forming a chain

**ES:** Un ABB impone orden entre subárboles, pero una secuencia creciente puede formar una cadena y costar $O(n^2)$. El rojo-negro acota la altura: los caminos tienen igual altura negra y no encadenan dos rojos, de modo que un camino tiene como máximo el doble de pasos que su altura negra. Con `d` claves distintas la altura es $O(\log(d+1))$. El módulo usa **LLRB 2-3**: un enlace rojo izquierdo representa la unión de dos nodos binarios en un nodo lógico de dos claves, y los enlaces negros separan esos nodos lógicos. El **nodo propio** (`RedBlackNode`) guarda `key`, `count`, `color` (`"red"`/`"black"`), `left` y `right`; no tiene puntero al padre, `next` ni vecinos. Insertar siempre rojo conserva la altura negra, aunque puede crear temporalmente un enlace derecho rojo o dos rojos seguidos; la inserción repara en orden con rotación izquierda, rotación derecha y cambio de colores, y al cerrar pinta la raíz de negro. Las rotaciones **preservan el orden** porque la secuencia in-order de claves no cambia, solo cambian los padres. Un duplicado no crea nodo: incrementa `count`. La emisión in-order recorre izquierda, repite la clave `count` veces y recorre derecha; por inducción sobre los subárboles la salida queda ordenada y conserva todas las apariciones. Construir cuesta $O(n \log(d+1))$ y emitir $\Theta(n)$ con `push` amortizado $O(1)$, **no** $O(\log n)$.

**EN:** A BST orders subtrees, but an increasing sequence can form a chain costing $O(n^2)$. Red-black bounds height: paths have equal black height and never chain two reds, so a path has at most twice its black height in steps. With `d` distinct keys, height is $O(\log(d+1))$. The module uses **LLRB 2-3**: a red left link joins two binary nodes into a logical two-key node, and black links separate those logical nodes. The **own node** (`RedBlackNode`) holds `key`, `count`, `color` (`"red"`/`"black"`), `left`, and `right`; it has no parent pointer, `next`, or neighbours. Inserting always red preserves black height, though it may temporarily create a red right link or consecutive reds; insertion repairs in order with left rotation, right rotation, and colour flipping, and blackens the root at the end. Rotations **preserve order** because the in-order key sequence does not change, only parents do. A duplicate creates no node: it increments `count`. In-order emission visits left, repeats the key `count` times, then visits right; by induction over subtrees the output is sorted and keeps every occurrence. Construction costs $O(n \log(d+1))$ and emission $\Theta(n)$ with amortized $O(1)$ `push`, **not** $O(\log n)$.

**ES — ejemplo razonado:** insertar `1`, `2`, `3` produce raíz `2` negra con hijos `1` y `3` negros. Con `1` la raíz es `1` negra; al insertar `2` aparece un enlace derecho rojo y la rotación izquierda deja `2` negra con `1` roja a la izquierda; al insertar `3` los dos hijos son rojos y el cambio de colores los ennegrece. Reinsertar `2` en `[2, 2, 1, 3, 2]` no crea nodo: la raíz `2` queda con `count = 3` y la emisión es `[1, 2, 2, 2, 3]`. La estructura real tras esas tres inserciones se puede inspeccionar con `rbRoot`, y esa es la superficie que usa la suite para comprobar las invariantes.

**EN — worked example:** inserting `1`, `2`, `3` yields black root `2` with black children `1` and `3`. With `1` the root is black `1`; inserting `2` creates a red right link and left rotation leaves black `2` with red `1` on the left; inserting `3` makes both children red and colour flipping blackens them. Reinserting `2` in `[2, 2, 1, 3, 2]` creates no node: root `2` ends with `count = 3` and emission is `[1, 2, 2, 2, 3]`. The real structure after those three insertions can be inspected with `rbRoot`, and that is the surface the suite uses to check the invariants.

---

## 🧩 Decisiones de diseño / Design decisions

| Decisión / Decision | Alternativa considerada / Alternative | Razón / Reason |
|---|---|---|
| `quickSort` y `heapSort` ordenan in-place y devuelven el mismo array | Copiar la entrada y devolver un array nuevo | La especificación pide la variante V1 para quick y heap; además evita $O(n)$ de memoria extra y hace observable la identidad (`===`) que la suite comprueba. / The specification asks for the V1 variant for quick and heap; it also avoids $O(n)$ extra memory and makes the `===` identity the suite checks observable. |
| `mergeSort` y `redBlackTreeSort` devuelven un array nuevo | Ordenar in-place también en estos dos | El contrato exige preservar la entrada incluso con 0 o 1 elemento; la copia del contenedor basta porque los valores son enteros. / The contract requires preserving the input even with 0 or 1 element; copying the container suffices because values are integers. |
| Ausencia con `null` (`number[] \| null`) | Envoltorio `Option`/`Maybe` o un centinela `-1` | `null` es la ausencia nativa de TypeScript para una referencia y se distingue de `[]`; no hace falta envoltorio y `-1` colisionaría con un entero válido. / `null` is TypeScript's native absence for a reference and is distinguishable from `[]`; no wrapper is needed, and `-1` would collide with a valid integer. |
| LLRB mutable sin punteros al padre | Okasaki persistente o rojo-negro convencional con `parent` | La especificación da LLRB como base; sin `parent` las reparaciones se resuelven devolviendo la nueva raíz del subárbol y no se mezclan reglas de otras variantes. / The specification takes LLRB as the baseline; without `parent`, repairs return the new subtree root and no other variant's rules are mixed. |
| Superficie de prueba Vía B exportada (`heapBuild`, `siftDown`, `rbEmpty`, `rbInsert`, `rbToSequence`, `rbRoot`) | Acceso directo a los privados desde `test/` | Las pruebas viven en un paquete separado y `#root` oculta la raíz; la especificación autoriza esta superficie mínima para verificar invariantes sin convertirlas en API de dominio. / Tests live in a separate package and `#root` hides the root; the specification authorizes this minimal surface to verify invariants without turning it into a domain API. |
| Tres suites (`sorting`, `heap`, `red-black`) | Una única suite agregada | Cada archivo corresponde a un contrato distinto (ordenamiento y propiedad, invariantes del heap, invariantes del árbol); Jest descubre las tres y propaga cualquier fallo. / Each file matches a different contract (sorting and ownership, heap invariants, tree invariants); Jest discovers all three and propagates any failure. |

---

## 🔀 Adaptaciones idiomáticas / Idiomatic adaptations

| Especificación / Specification | Adaptación / Adaptation | Justificación / Justification |
|---|---|---|
| `quick_sort`, `merge_sort`, `heap_sort`, `red_black_tree_sort` (snake_case) | `quickSort`, `mergeSort`, `heapSort`, `redBlackTreeSort` (camelCase) | `camelCase` es la convención de nombres de TypeScript/JavaScript registrada para el lenguaje. / `camelCase` is the TypeScript/JavaScript naming convention recorded for the language. |
| `absent` como ausencia conceptual | `null` dentro de `number[] \| null` | Representación nativa de ausencia de referencia; se compara con `=== null` antes de leer tamaño, distingue `absent` de `present([])` y no es un código numérico ni booleano. / Native absent-reference representation; compared with `=== null` before reading a size, it distinguishes `absent` from `present([])` and is neither a numeric nor a boolean code. |
| `copy_sequence(arr)` | `[...arr]` y `arr.slice(...)` | Copia superficial del contenedor; los elementos son enteros, no objetos que deban clonarse. / Shallow container copy; elements are integers, not objects requiring cloning. |
| `result = sequence(size(left) + size(right), 0)` en `merge` | `result: number[] = []` con `push` | `push` es $O(1)$ amortizado y evita rellenar con un valor ficticio; el coste total de la fusión sigue siendo $O(n)$. / `push` is amortized $O(1)$ and avoids filling with a dummy value; total merge cost stays $O(n)$. |
| `div(a, b)` | `Math.floor(a / b)` | División entera hacia abajo con la semántica del pseudocódigo. / Floor integer division with the pseudocode's semantics. |
| `RED` / `BLACK` | Unión literal `"red" \| "black"` | Unión de cadenas literal de TypeScript; el compilador rechaza cualquier otro color y no hace falta enumeración. / TypeScript string-literal union; the compiler rejects any other colour and no enumeration is needed. |
| Ubicación esperada: `src/efficient_sort.ext` | `src/efficient-sort.ts` + barrel `src/index.ts` | Nombres de archivo en `kebab-case`, como el resto de los módulos TypeScript del repositorio, y barrel que expone solo las cuatro operaciones. / `kebab-case` file names, as in the rest of the repository's TypeScript modules, plus a barrel exposing only the four operations. |
| Ubicación esperada: `test/efficient_sort_test.ext` y `test/run_tests.ext` | `test/sorting.test.ts`, `test/heap.test.ts`, `test/red-black.test.ts`, `test/expect-case.ts`; runner `npm test` (Jest) | Jest es el runner estándar del ecosistema y el que usa el script oficial del sprint; el patrón `**/*.test.ts` de `jest.config.cjs` descubre todas las suites y no hace falta un `run_tests` propio. / Jest is the ecosystem's standard runner and the one the official sprint script uses; the `**/*.test.ts` pattern in `jest.config.cjs` discovers every suite, so no separate `run_tests` is needed. |
| `sift_down` público con validación de límites | `siftDown(arr, n, root)` devuelve `null` sin mutar si `n > size`, `root < 0` o `root >= n` | La especificación exige validar antes de mutar y devolver `absent` en llamadas públicas inválidas; `null` es esa ausencia. / The specification requires validating before mutating and returning `absent` for invalid public calls; `null` is that absence. |
| Inspectores `rb_is_nil`, `rb_key`, `rb_count`, `rb_left`, `rb_right` | Un snapshot estructural `RedBlackNodeView` devuelto por `rbRoot` | La especificación acepta «snapshot estructural equivalente»; el tipo de solo lectura expone `key`, `count`, `color`, `left` y `right` y la suite comprueba las invariantes con esos campos. / The specification accepts an "equivalent structural snapshot"; the read-only type exposes `key`, `count`, `color`, `left`, and `right`, and the suite checks invariants from those fields. |
| `red_black_tree_sort` construye la raíz localmente | Clase `RedBlackTree` con `insert` y getter `root`, más las funciones de superficie de prueba | La clase encapsula la raíz en `#root` y la superficie libre replica `rb_*`; las cuatro operaciones del contrato siguen siendo las únicas de dominio. / The class encapsulates the root in `#root` and the free surface mirrors `rb_*`; the four contract operations remain the only domain API. |

---

## 🚨 Indicadores de fallo / Failure indicators

| Operación / Operation | Situación de fallo / Failure situation | Indicador / Indicator | Ejemplo / Example |
|---|---|---|---|
| `quickSort(arr)` | Entrada ausente / Absent input | `null` | `quickSort(null)` → `null` |
| `mergeSort(arr)` | Entrada ausente / Absent input | `null` | `mergeSort(null)` → `null` |
| `heapSort(arr)` | Entrada ausente / Absent input | `null` | `heapSort(null)` → `null` |
| `redBlackTreeSort(arr)` | Entrada ausente / Absent input | `null` | `redBlackTreeSort(null)` → `null` |
| `heapBuild(arr)` | Entrada ausente / Absent input | `null` | `heapBuild(null)` → `null` |
| `siftDown(arr, n, root)` | Entrada ausente, `root < 0`, `root >= n` o `n > size(arr)` / Absent input or invalid bounds | `null`, sin mutar el array / `null`, without mutating the array | `siftDown([1, 2, 3], 4, 0)` → `null` |
| `rbRoot(tree)` | Árbol vacío / Empty tree | `null` | `rbRoot(rbEmpty())` → `null` |
| Entrada ausente frente a vacía / Absent vs. empty input | Distinguir `absent` de `present([])` | `null` frente a `[]` | `quickSort(null)` → `null`; `quickSort([])` → `[]` |

**ES:** `[]`, `[0]` y `[-1]` son entradas y salidas **presentes** válidas y nunca se confunden con `null`. Ninguna operación lanza excepciones de validación y ningún fallo se señala con `-1`, `false` ni un código numérico.

**EN:** `[]`, `[0]`, and `[-1]` are valid **present** inputs and outputs and are never confused with `null`. No operation throws validation exceptions, and no failure is signalled with `-1`, `false`, or a numeric code.

---

## ✅ Cobertura de pruebas / Test coverage

**ES:** Trazabilidad `unidad/variante → casos aplicables → grupo lógico → archivo/suite → runner`. Las cuatro variantes de ordenamiento (`quickSort`, `mergeSort`, `heapSort`, `redBlackTreeSort`) comparten el contrato de ordenamiento y multiplicidad, así que los 10 casos de secuencia se ejecutan para las cuatro en `test/sorting.test.ts:33` mediante `describe.each`; las variantes de heap y árbol tienen contratos propios y no repiten esos casos. El runner es Jest (`npm test`), que descubre las tres suites y devuelve fallo al proceso si alguna falla. Un test de Jest con varias entradas y aserciones puede cubrir varios casos de la especificación; los contadores no tienen por qué coincidir.

**EN:** `unit/variant → applicable cases → logical group → file/suite → runner` traceability. The four sorting variants (`quickSort`, `mergeSort`, `heapSort`, `redBlackTreeSort`) share the sorting and multiplicity contract, so the 10 sequence cases run for all four in `test/sorting.test.ts:33` through `describe.each`; heap and tree variants have their own contracts and do not repeat those cases. The runner is Jest (`npm test`), which discovers all three suites and fails the process if any fails. One Jest test with several inputs and assertions may cover several specification cases; counts need not match.

| Caso de la especificación / Specification case | Cubierto / Covered | Prueba / Test | Notas / Notes |
|---|---|:--:|---|
| Secuencia desordenada / Unordered sequence | Sí / Yes | `test/sorting.test.ts:13`, `:33` | `[12, 11, 13, 5, 6, 7]` → `[5, 6, 7, 11, 12, 13]` para las cuatro variantes. / For all four variants. |
| Secuencia con duplicados / Sequence with duplicates | Sí / Yes | `test/sorting.test.ts:14`, `:33` | Comprueba multiplicidad con `[4, 10, 3, 5, 1, 4]`. / Checks multiplicity. |
| Todos iguales / All equal | Sí / Yes | `test/sorting.test.ts:15`, `:33` | `[5, 5, 5]`; cubre la igualdad en Hoare y la estabilidad de merge. / Covers Hoare equality and merge stability. |
| Ascendente / Ascending | Sí / Yes | `test/sorting.test.ts:16`, `:33` | Entrada ya ordenada; peor caso potencial de quick y heap. / Already sorted input; potential quick/heap worst case. |
| Secuencia ordenada inversamente / Reverse-ordered sequence | Sí / Yes | `test/sorting.test.ts:17`, `:33` | `[9, 8, 7, 6, 5, 4]`. |
| Secuencia de tamaño impar y par / Odd and even sized sequences | Sí / Yes | `test/sorting.test.ts:18`, `:33` | Dos entradas en el mismo caso: `[3, 1, 2]` y `[4, 2, 1, 3]`. / Two inputs in one case. |
| Secuencia con negativos / Sequence with negatives | Sí / Yes | `test/sorting.test.ts:19`, `:33` | `[0, -5, 7, -2, 3]` → `[-5, -2, 0, 3, 7]`. |
| Dos elementos / Two elements | Sí / Yes | `test/sorting.test.ts:20`, `:33` | `[2, 1]`, `[1, 2]` y `[1, 1]`. / and. |
| Negativos repetidos / Repeated negatives | Sí / Yes | `test/sorting.test.ts:21`, `:33` | `[-1, 0, -1]` → `[-1, -1, 0]`. |
| Un solo elemento y vacía / Single element and empty | Sí / Yes | `test/sorting.test.ts:22`, `:33` | `[1]` y `[]`; para merge y rojo-negro comprueba además que el contenedor devuelto es distinto. / Merge and red-black also check the returned container differs. |
| Entrada ausente, si es representable / Absent input, if representable | Sí / Yes | `test/sorting.test.ts:53`; `test/heap.test.ts:58`; `test/red-black.test.ts:43` | `null` → `null` distinto de `[]`, `[0]` y `[-1]`; también para los helpers y el árbol vacío. / `null` → `null`, distinct from `[]`, `[0]`, and `[-1]`; also for helpers and the empty tree. |
| Heap: propiedad tras construir y tras cada extracción / Heap: property after build and each extraction | Sí / Yes | `test/heap.test.ts:22`, `:30` | Cinco tamaños, incluidos par e impar; comprueba padre ≥ hijos, sufijo ordenado y prefijo ≤ sufijo. / Five sizes, even and odd included; checks parent ≥ children, sorted suffix, and prefix ≤ suffix. |
| Árbol: invariantes tras cada inserción / Tree: invariants after each insertion | Sí / Yes | `test/red-black.test.ts:50` | Orden ABB con límites, raíz negra, sin rojo-rojo, sin enlace rojo derecho, igual altura negra y suma de contadores. / BST order with bounds, black root, no red-red, no right red link, equal black height, and count sum. |

**ES:** Además, `test/heap.test.ts:51` aísla el intercambio con el hijo mayor en `siftDown` y `test/red-black.test.ts:66` verifica que los duplicados se agregan en un solo contador. Los casos de árbol de referencia (`[1, 2]`, `[3, 2, 1]`, `[3, 1, 2]`, `[1..7]`, su inversa y `[2, 2, 1, 3, 2]`) están en `test/red-black.test.ts:34-39` y se ejecutan en `:50`.

**EN:** In addition, `test/heap.test.ts:51` isolates the swap with the larger child in `siftDown` and `test/red-black.test.ts:66` verifies duplicates aggregate into a single counter. The reference tree cases (`[1, 2]`, `[3, 2, 1]`, `[3, 1, 2]`, `[1..7]`, its reverse, and `[2, 2, 1, 3, 2]`) live at `test/red-black.test.ts:34-39` and run at `:50`.

---

## ⚠️ Limitaciones conocidas / Known limitations

| Limitación / Limitation | Impacto / Impact | Alternativa o plan / Workaround or plan |
|---|---|---|
| Quick Sort con pivote central determinista admite $O(n^2)$ | Entradas construidas para ese pivote tardan más; el promedio no es una garantía por entrada / Inputs crafted for that pivot take longer; the average is not a per-input guarantee | Es la variante de referencia; mediana de tres o pivote aleatorio son alternativas del lector, no cotas de peor caso. / This is the reference variant; median-of-three or random pivot are reader alternatives, not worst-case bounds. |
| Los enteros son `number` de IEEE-754 (doble precisión) | Valores fuera de $\pm 2^{53}$ pierden exactitud / Values beyond $\pm 2^{53}$ lose exactness | Dominio del lenguaje: el contrato cubre los enteros representables por el tipo. / Language domain: the contract covers integers representable by the type. |
| Sin TCO garantizada en JavaScript | `mergeSort` y la inserción LLRB recursivas usan pila proporcional a su profundidad ($O(\log n)$ y $O(\log(d+1))$) / Recursive `mergeSort` and LLRB insertion use stack proportional to their depth | Las profundidades están acotadas por el contrato y `siftDown` es iterativo; no se depende de TCO. / Depths are bounded by the contract and `siftDown` is iterative; nothing relies on TCO. |
| `mergeSort` asigna slices en cada nivel | Memoria viva en el pico $O(n)$, asignación acumulada $O(n \log n)$ / Peak live memory $O(n)$, cumulative allocation $O(n \log n)$ | Es la traducción directa del pseudocódigo; una variante bottom-up con un solo buffer reduciría las asignaciones sin cambiar la cota viva. / It is the direct pseudocode translation; a bottom-up single-buffer variant would cut allocations without changing the live bound. |

---

## 📝 Notas de implementación / Implementation Notes

**ES:**

- **Sin delegación:** `src/efficient-sort.ts` no invoca `Array.prototype.sort` ni ninguna otra ayuda de ordenamiento o árbol balanceado. Los únicos usos de `slice` y del spread son las copias de contenedor que el contrato exige. Las suites usan `sort((a, b) => a - b)` solo para calcular valores esperados en las comprobaciones de invariantes.
- **Mutabilidad y propiedad:** `quickSort` y `heapSort` mutan el array recibido y devuelven esa misma referencia; la suite lo comprueba con `output === input` y con el contenido final del array de entrada. `mergeSort` y `redBlackTreeSort` devuelven un array distinto y dejan la entrada intacta, también para `[]` y `[x]`.
- **Heap plano:** el heap es implícito en el array, con hijos `2i + 1` y `2i + 2`; no hay objetos `Node` ni lista enlazada indexada. `swap` es $O(1)$ y `siftDown` es iterativo, por lo que la memoria auxiliar es $O(1)$.
- **Árbol y nodo propios:** `RedBlackNode` es la clase del módulo y `RedBlackTree` encapsula la raíz en `#root`; no se importa ningún nodo de 06/07. La inserción `llrbInsert` no usa punteros al padre: devuelve la nueva raíz del subárbol y `RedBlackTree.insert` la ennegrece. `isRed(null)` es `false` y nunca se leen campos de `null`.
- **Superficie de prueba (Vía B):** `heapBuild` y `siftDown` validan límites antes de mutar y devuelven `null` en llamadas inválidas; `rbEmpty`, `rbInsert`, `rbToSequence` y `rbRoot` son las ayudas de paso e inspección. `rbRoot` devuelve el tipo de solo lectura `RedBlackNodeView` (snapshot estructural). La lógica que comprueba las invariantes vive en `test/`, no en `src/`: no existe un `isValid()` opaco.
- **Recursión:** quick recurre sobre la partición menor e itera la mayor; merge es top-down con profundidad $O(\log n)$; la inserción LLRB es recursiva con profundidad $O(\log(d+1))$. Ninguna versión depende de TCO.
- **Memoria:** JavaScript libera por recolector de basura; las copias y nodos temporales de la fusión y de la construcción del árbol quedan sin referencias al terminar cada operación.
- **Pruebas:** tres suites separadas por contrato (`sorting`, `heap`, `red-black`) y un helper `expectCase` que adjunta el nombre del caso a cada aserción. Jest las descubre con `**/*.test.ts` y `jest --runInBand` propaga cualquier fallo al proceso; el script oficial del sprint añade la validación del informe JSON.

**EN:**

- **No delegation:** `src/efficient-sort.ts` never calls `Array.prototype.sort` or any other sorting or balanced-tree helper. The only `slice` and spread uses are the container copies the contract requires. The suites use `sort((a, b) => a - b)` only to compute expected values in invariant checks.
- **Mutability and ownership:** `quickSort` and `heapSort` mutate the received array and return that same reference; the suite checks `output === input` and the input array's final contents. `mergeSort` and `redBlackTreeSort` return a distinct array and leave the input untouched, even for `[]` and `[x]`.
- **Flat heap:** the heap is implicit in the array, with children `2i + 1` and `2i + 2`; there are no `Node` objects or traversal-indexed linked lists. `swap` is $O(1)$ and `siftDown` is iterative, so auxiliary memory is $O(1)$.
- **Own tree and node:** `RedBlackNode` is the module's class and `RedBlackTree` encapsulates the root in `#root`; no node is imported from 06/07. `llrbInsert` uses no parent pointers: it returns the new subtree root and `RedBlackTree.insert` blackens it. `isRed(null)` is `false` and no fields of `null` are read.
- **Test surface (Path B):** `heapBuild` and `siftDown` validate bounds before mutating and return `null` for invalid calls; `rbEmpty`, `rbInsert`, `rbToSequence`, and `rbRoot` are the step and inspection helpers. `rbRoot` returns the read-only `RedBlackNodeView` type (structural snapshot). The invariant-checking logic lives in `test/`, not `src/`: there is no opaque `isValid()`.
- **Recursion:** quick recurses on the smaller partition and iterates the larger; merge is top-down with $O(\log n)$ depth; LLRB insertion is recursive with $O(\log(d+1))$ depth. No version relies on TCO.
- **Memory:** JavaScript frees through the garbage collector; merge and tree-construction temporaries become unreferenced when each operation ends.
- **Tests:** three suites split by contract (`sorting`, `heap`, `red-black`) plus an `expectCase` helper that attaches the case name to each assertion. Jest discovers them with `**/*.test.ts` and `jest --runInBand` propagates any failure to the process; the official sprint script adds JSON-report validation.

**ES:** Este proyecto también está implementado en otros lenguajes. Explora el repositorio principal para consultar las demás versiones.

**EN:** This project is also implemented in other languages. Explore the main repository to see the other versions.

---

## 🔍 Checklist de validación / Validation checklist

- [x] **ES:** La suite nativa se ejecutó y su salida real está copiada en este README. / **EN:** The native suite ran and its real output is copied in this README.
- [x] **ES:** _Algoritmos y operaciones_ incluye explicación teórica (idea, invariantes, terminación, coste) y ejemplo razonado para cada algoritmo. / **EN:** _Algorithms & Operations_ includes theoretical explanation (idea, invariants, termination, cost) and a worked example for each algorithm.
- [x] **ES:** Cada caso de la especificación tiene su fila en _Cobertura de pruebas_ (o `Omitido` con razón). / **EN:** Every specification case has its row in _Test coverage_ (or `Omitted` with a reason).
- [x] **ES:** Cada desviación del pseudocódigo, de la representación o de la ubicación esperada está en _Adaptaciones idiomáticas_. / **EN:** Every deviation from pseudocode, representation, or expected location is in _Idiomatic adaptations_.
- [x] **ES:** Cada operación con fallo posible y su coste real/mutabilidad está en _Indicadores de fallo_ y _Algoritmos y operaciones_. / **EN:** Every fallible operation and its actual cost/mutability is in _Failure indicators_ and _Algorithms & Operations_.
- [x] **ES:** No hay rutas absolutas del autor, credenciales ni salidas inventadas. / **EN:** No author absolute paths, credentials, or invented outputs.
- [x] **ES:** Los enlaces relativos resuelven dentro del repositorio y el documento es bilingüe. / **EN:** Relative links resolve inside the repository and the document is bilingual.
- [x] **ES:** Ninguna sección repite en bloque lo que ya dice la especificación. / **EN:** No section copies the specification verbatim.

---

## 📚 Referencias / References

| Tipo / Kind | Referencia / Reference |
|---|---|
| Especificación / Specification | [`08_Efficient_Sort.md`](https://yorche3.github.io/programming_languages/core/algorithms/08_Efficient_Sort/) |
| Guía por familias / Family guide | [`implementations/08_Efficient_Sort.md`](https://yorche3.github.io/programming_languages/implementations/08_Efficient_Sort/) |
| Primera base del lenguaje / First language reference | [`data_structures_basics`](../data_structures_basics/) |
| Segunda base del lenguaje / Second language reference | [`numbers`](../../foundations/numbers/) |
| Guía de inicialización / Initialisation guide | [`core/00_Project_Initialization_Guide.md`](https://yorche3.github.io/programming_languages/core/00_Project_Initialization_Guide/) |
| Adaptaciones idiomáticas / Idiomatic adaptations | [`AGENT_Template.md`](https://yorche3.github.io/programming_languages/docs/AGENT_Template/) |
| Validación de la documentación / Documentation validation | [`WORKFLOW.md`](https://yorche3.github.io/programming_languages/docs/WORKFLOW/) |
| Documentación oficial del lenguaje / Language official docs | [TypeScript: Classes and Private Fields](https://www.typescriptlang.org/docs/handbook/2/classes.html) |

---

*[← Volver a Algoritmos Puros](../README.md)*

*🌐 [github.com/yorche3/programming_languages](https://github.com/yorche3/programming_languages) · [GitHub Pages](https://yorche3.github.io/programming_languages/)*

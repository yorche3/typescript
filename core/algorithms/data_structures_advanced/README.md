# Data Structures Advanced — TypeScript

Implementación de la especificación
[07_Data_Structures_Advanced](https://yorche3.github.io/programming_languages/core/algorithms/07_Data_Structures_Advanced/)
en **TypeScript**, con un paquete npm privado compilado por `tsc` y pruebas con
**Jest** sobre `ts-jest`.

**ES:** Un `Node` que solo guarda el valor, un `TreeNode` con los enlaces
`left`/`right`, un `BinaryTree` con raíz propia y contador de valores distintos,
y un `Graph` dirigido con un `GraphNode` interno que encadena el registro
canónico de vértices. La búsqueda por etiqueta, la detección de duplicados y la
inserción ordenada de vecinos se escriben a mano: no se usa `Map`, `Set`,
`sort`, `indexOf` ni `includes` en los pasos internos del algoritmo.

**EN:** A `Node` holding only the value, a `TreeNode` with `left`/`right` links,
a `BinaryTree` with its own root and a distinct-value counter, and a directed
`Graph` with an internal `GraphNode` that links the canonical vertex registry.
Label lookup, duplicate detection and ordered neighbour insertion are written by
hand: no `Map`, `Set`, `sort`, `indexOf` or `includes` is used in the
algorithm's internal steps.

---

## 📂 Archivos y estructura / Files & Structure

**ES:** El layout es el de un paquete npm con `tsc`: el código en `src/`, un
archivo por tipo más el barril de exportación, y la suite en `test/`, un archivo
por grupo del contrato. El contrato no pide un archivo aparte —TypeScript
declara la API pública con las clases exportadas desde `src/index.ts`—, así que
el módulo se publica por ese barril, como en la base `data_structures_basics`.

**EN:** The layout is that of an npm package built by `tsc`: code under `src/`,
one file per type plus the export barrel, and the suite under `test/`, one file
per contract group. The specification does not ask for a separate contract file
—TypeScript declares the public API with the classes exported from
`src/index.ts`— so the module is published through that barrel, as in the
`data_structures_basics` base.

| Archivo / Directory | Propósito / Purpose |
|---|---|
| `src/index.ts` | Barril del paquete: exporta `Node`, `TreeNode`, `BinaryTree` y `Graph`. / Package barrel: exports `Node`, `TreeNode`, `BinaryTree` and `Graph`. |
| `src/node.ts` | `Node`: solo el valor, constructor `protected` y sin enlaces. / `Node`: value only, `protected` constructor, no links. |
| `src/tree-node.ts` | `TreeNode`: extiende `Node` y añade `left`/`right` con *getter* y *setter*. / `TreeNode`: extends `Node` and adds `left`/`right` with getter and setter. |
| `src/binary-tree.ts` | `BinaryTree`: raíz, contador y descenso por la invariante del ABB. / `BinaryTree`: root, counter and descent by the BST invariant. |
| `src/graph.ts` | `Graph` y su `GraphNode` interno: registro enlazado, adyacencia ordenada y contadores. / `Graph` and its internal `GraphNode`: linked registry, sorted adjacency and counters. |
| `test/tree-node.test.ts` | Casos `TreeNode` (5). / `TreeNode` cases (5). |
| `test/binary-tree.test.ts` | Casos `BinaryTree` (7). / `BinaryTree` cases (7). |
| `test/graph.test.ts` | Casos `Graph` (11). / `Graph` cases (11). |
| `package.json` | Manifiesto npm: scripts `test` y `build`, y `typescript`, `jest` y `ts-jest` como dependencias de desarrollo. / npm manifest: `test` and `build` scripts, with `typescript`, `jest` and `ts-jest` as dev dependencies. |
| `tsconfig.json` | Configuración de `tsc`: `strict`, `module`/`moduleResolution` `NodeNext`, `isolatedModules`, `noUncheckedIndexedAccess`. / `tsc` setup: `strict`, `NodeNext` module resolution, `isolatedModules`, `noUncheckedIndexedAccess`. |
| `jest.config.cjs` | Runner de pruebas: `preset: ts-jest` y el mapeo de las extensiones `.js` de los imports a los `.ts` fuente. / Test runner: `ts-jest` preset and the mapping of the imports' `.js` extensions to the `.ts` sources. |
| `.gitignore` | Ignora `node_modules/`, `dist/`, `coverage/` y `package-lock.json`. / Ignores `node_modules/`, `dist/`, `coverage/` and `package-lock.json`. |

---

## 🛠️ Enfoque y construcción / Approach & Build

**ES:** El paquete se creó a mano sobre `npm init` y se ajustó a la convención
del repositorio: un archivo por tipo, barril de exportación, suite en `test/` y
dos scripts, `npm run build` (`tsc --noEmit`, compuerta de tipos) y `npm test`
(`jest --runInBand`). No hay dependencias de ejecución: todo el módulo usa el
lenguaje y la biblioteca estándar del runtime. `npm install` generó
`package-lock.json`, que el `.gitignore` deja fuera del control de versiones.

**EN:** The package was created by hand on top of `npm init` and shaped to the
repository convention: one file per type, an export barrel, the suite under
`test/` and two scripts, `npm run build` (`tsc --noEmit`, the type gate) and
`npm test` (`jest --runInBand`). There are no runtime dependencies: the whole
module uses the language and the runtime's standard library. `npm install`
produced `package-lock.json`, which the `.gitignore` keeps out of version
control.

---

## 📄 Configuración clave / Key Configuration

**ES:** `tsconfig.json` activa `strict`, `noUncheckedIndexedAccess`,
`exactOptionalPropertyTypes` e `isolatedModules`, y resuelve módulos con
`NodeNext`; por eso los imports llevan la extensión `.js` del archivo emitido y
`jest.config.cjs` mapea esa extensión al `.ts` fuente. `jest.config.cjs` fija
`testEnvironment: "node"` y descubre `**/*.test.ts` bajo `test/`. El paquete es
`private` y declara `typescript`, `jest`, `ts-jest` y `@types/jest` como
`devDependencies`.

**EN:** `tsconfig.json` enables `strict`, `noUncheckedIndexedAccess`,
`exactOptionalPropertyTypes` and `isolatedModules`, and resolves modules with
`NodeNext`; that is why imports carry the emitted file's `.js` extension and
`jest.config.cjs` maps it back to the `.ts` source. `jest.config.cjs` sets
`testEnvironment: "node"` and discovers `**/*.test.ts` under `test/`. The package
is `private` and declares `typescript`, `jest`, `ts-jest` and `@types/jest` as
`devDependencies`.

---

## 🚀 Compilación y ejecución / Build & Run

```bash
npm install          # dependencias de desarrollo / dev dependencies
npm run build        # tsc --noEmit, compuerta de tipos / type gate
npm test             # jest --runInBand, suite / tests
```

**Salida real / Actual output:**

```text
$ npm run build

> typescript-data_structures_advanced@1.0.0 build
> tsc --noEmit

$ npm test

> typescript-data_structures_advanced@1.0.0 test
> jest --runInBand --passWithNoTests

PASS test/graph.test.ts
PASS test/tree-node.test.ts
PASS test/binary-tree.test.ts

Test Suites: 3 passed, 3 total
Tests:       23 passed, 23 total
Snapshots:   0 total
Time:        0.327 s, estimated 1 s
Ran all test suites.
```

Acta del sprint / Sprint evidence record:
[`typescript.md`](../../../../docs/evidence/algorithms/data_structures_advanced/typescript.md).

---

## 🧠 Algoritmos y operaciones / Algorithms & Operations

**ES:** La complejidad usa `h` para la altura del árbol, `V` para los vértices
registrados y `d(u)` para los vecinos de un vértice.

**EN:** Complexity uses `h` for the tree height, `V` for registered vertices and
`d(u)` for a vertex's neighbours.

| Operación / Operation | Entrada → salida / Input → output | Complejidad / Complexity | Notas / Notes |
|---|---|---|---|
| `new TreeNode(value)` | `number → TreeNode` | `O(1)` | Ambos enlaces en `null`. / Both links `null`. |
| `treeNode.value` | `TreeNode → number` | `O(1)` | Heredado de `Node`. / Inherited from `Node`. |
| `treeNode.left`, `treeNode.right` | `TreeNode → TreeNode \| null` | `O(1)` | Enlace ausente = `null`. / Absent link = `null`. |
| `treeNode.left = node`, `treeNode.right = node` | `TreeNode \| null → void` | `O(1)` | Mutan el enlace en el sitio. / Mutate the link in place. |
| `new BinaryTree()` | `→ BinaryTree` | `O(1)` | Raíz `null` y contador 0. / `null` root, counter 0. |
| `tree.insert(value)` | `number → boolean` | `O(h)` | Éxito siempre; un duplicado no crece `size`. Desciendo con un bucle, sin recursión. / Always succeeds; a duplicate does not grow `size`. Iterative descent. |
| `tree.contains(value)` | `number → boolean` | `O(h)` | Descenso por la invariante del ABB. / Descent by the BST invariant. |
| `tree.isEmpty`, `tree.size` | `→ boolean` / `number` | `O(1)` | Contador propio. / Own counter. |
| `new Graph()` | `→ Graph` | `O(1)` | Registro `null` y ambos contadores en 0. / `null` registry, both counters at 0. |
| `graph.addVertex(label)` | `number → boolean` | `O(V)` | Duplicado: éxito sin mutar. / Duplicate: success with no mutation. |
| `graph.addEdge(u, v)` | `number, number → boolean` | `O(V + d(u))` | Falla sin mutar si falta un extremo; la repetida no cuenta. / Fails without mutation on a missing endpoint; a duplicate is not counted. |
| `graph.hasEdge(u, v)` | `number, number → boolean` | `O(V + d(u))` | Recorre la adyacencia del origen. / Walks the source's adjacency. |
| `graph.getNeighbors(u)` | `number → number[] \| null` | `O(V + d(u))` | Copia independiente; `[]` aislado, `null` inexistente. / Independent copy; `[]` isolated, `null` missing. |
| `graph.isEmpty`, `graph.vertexCount`, `graph.edgeCount` | `→ boolean` / `number` | `O(1)` | Contadores separados. / Separate counters. |

---

## 🧩 Decisiones de diseño / Design decisions

| Decisión / Decision | Alternativa considerada / Alternative | Razón / Reason |
|---|---|---|
| Campos `#private` con *getter*/*setter* públicos | Propiedades públicas o `readonly` | La representación queda oculta y los enlaces se validan en el propio nodo; el tipo público solo expone lo que el contrato nombra. / The representation stays hidden and each node validates its own links; the public type only exposes what the contract names. |
| `GraphNode` sin `export` | Exportarlo desde el barril | El contrato dice que es interno a `Graph`: se declara en `graph.ts` y no sale del módulo. / The contract says it is internal to `Graph`: it is declared in `graph.ts` and does not leave the module. |
| `get label()` en `GraphNode` sobre el `value` heredado | Leer `value` en `Graph` | El contrato habla de la etiqueta del vértice; el acceso con nombre propio deja claro qué campo del `Node` se usa y evita que `Graph` dependa del nombre genérico. / The contract talks about the vertex label; a named accessor makes clear which `Node` field is used and keeps `Graph` from depending on the generic name. |
| Adyacencia como `number[]` ordenado con inserción manual | `Set` o array ordenado con `sort` | Un `Set` y `sort` son biblioteca; el contrato exige escritura manual de la búsqueda, la detección de duplicados y la inserción ordenada. `splice` es la primitiva de inserción del array. / `Set` and `sort` are library calls; the contract requires the search, duplicate detection and ordered insertion to be hand-written. `splice` is the array's insertion primitive. |
| `getNeighbors` devuelve una copia (`[...]`) | Devolver el array interno | El contrato pide que el resultado no permita modificar el grafo ni cambie con altas posteriores; una copia cumple las dos condiciones. / The contract requires the result neither to modify the graph nor to change with later insertions; a copy satisfies both. |
| Un `test` por caso con una única comparación de objeto | Varias aserciones sueltas por caso | Cada caso del spec se lee de un vistazo como un solo estado esperado, y el recuento de tests coincide con el de casos. / Each spec case reads at a glance as one expected state, and the test count matches the case count. |

---

## 🔀 Adaptaciones idiomáticas / Idiomatic adaptations

| Especificación / Specification | Adaptación / Adaptation | Justificación / Justification |
|---|---|---|
| `init(value)`, `init()` | `new TreeNode(value)`, `new BinaryTree()`, `new Graph()` | En TypeScript el constructor es `new` sobre la clase; la base del lenguaje usa la misma forma. / In TypeScript the constructor is `new` on the class; the language base uses the same form. |
| `get_value`, `get_left`, `get_right` | `value`, `left`, `right` | Accesos idiomáticos de propiedad; el contrato del lenguaje en `canonical_names.tsv` fija `node.value`. / Idiomatic property accessors; the language's names table fixes `node.value`. |
| `set_left`, `set_right` | `treeNode.left = node`, `treeNode.right = node` | La mutación es en el sitio y el enlace ausente se expresa con `null`; no hay variante inmutable que devolver. / Mutation is in place and an absent link is expressed with `null`; there is no immutable variant to return. |
| Enlace ausente | `null` | TypeScript no tiene un tipo opcional obligatorio y el contrato admite la representación nativa de ausencia; `strict` obliga a comprobarlo antes de usarlo. / TypeScript has no mandatory optional type and the contract admits the language's native absence; `strict` forces checking it before use. |
| `get_neighbors(u)` | `graph.getNeighbors(u)` | Se conserva el nombre del contrato porque la operación es una consulta de grafo completa, no un acceso a propiedad. / The contract name is kept because the operation is a complete graph query, not a property access. |
| Caso «Adaptación inmutable (si aplica)» de `TreeNode` | **Omitido**: `left`/`right` tienen *setter* | El caso solo aplica a estructuras inmutables; aquí el nodo muta y devuelve `void`, así que no hay nodo nuevo que comparar con el original. Se declara en _Cobertura de pruebas_. / The case applies only to immutable structures; here the node mutates and returns `void`, so there is no new node to compare with the original. It is declared under _Test coverage_. |
| Ubicación esperada `src/{modulo}` | `src/{node,tree-node,binary-tree,graph,index}.ts` y suite en `test/` | Un archivo por tipo más el barril; `jest` descubre la suite por `testMatch`, no por una ruta fija. / One file per type plus the barrel; `jest` discovers the suite by `testMatch`, not by a fixed path. |

---

## 🚨 Indicadores de fallo / Failure indicators

| Operación / Operation | Situación de fallo / Failure situation | Indicador / Indicator | Ejemplo / Example |
|---|---|---|---|
| `treeNode.left`, `treeNode.right` | Enlace ausente / Absent link | `null` | `new TreeNode(10).left` → `null` |
| `tree.contains` | Valor ausente del árbol / Value absent from the tree | `false` | árbol con `50`, `contains(99)` → `false` |
| `tree.insert` | Sin fallo contractual; el duplicado también es éxito / No contractual failure; a duplicate also succeeds | `true` | `insert(30)` dos veces → `true`, `size` = 3 / twice → `true`, `size` = 3 |
| `graph.addVertex` | Sin fallo contractual; el duplicado también es éxito / No contractual failure; a duplicate also succeeds | `true` | `addVertex(10)` dos veces → `true`, `vertexCount` = 1 / twice → `true`, `vertexCount` = 1 |
| `graph.addEdge` | Extremo `u` o `v` no registrado / Endpoint `u` or `v` not registered | `false` | `addEdge(10, 99)` → `false`, sin mutación / no mutation |
| `graph.hasEdge` | Arista ausente o extremo no registrado / Absent edge or unregistered endpoint | `false` | `hasEdge(70, 10)` → `false` |
| `graph.getNeighbors` | Vértice no registrado / Vertex not registered | `null`, distinto de `[]` / distinct from `[]` | `getNeighbors(99)` → `null`; `getNeighbors(10)` aislado → `[]` |
| Entrada nula o inválida | Argumentos fuera del tipo `number` / Arguments outside the `number` type | No representable en tiempo de compilación: `strict` rechaza `null` y `undefined` en los parámetros / Not representable at compile time: `strict` rejects `null` and `undefined` in the parameters | La suite no ejerce ese caso / The suite does not exercise it |

---

## ✅ Cobertura de pruebas / Test coverage

**ES:** Unidad y variante: una sola variante del contrato, la mutable de
TypeScript (`left`/`right` con *setter*). Grupo lógico → archivo → runner:
`TreeNode`, `BinaryTree` y `Graph` en su propio `describe`, ejecutados por
`npm test` (`jest --runInBand`). Cada caso es un `test` con una única llamada a
`expect` que compara un objeto con el estado esperado completo: 23 tests y 23
aserciones, con varios campos comprobados en cada una.

**EN:** Unit and variant: a single contract variant, TypeScript's mutable one
(`left`/`right` with setters). Logical group → file → runner: `TreeNode`,
`BinaryTree` and `Graph` in their own `describe`, run by `npm test`
(`jest --runInBand`). Each case is one `test` with a single `expect` call
comparing an object against the full expected state: 23 tests and 23 assertions,
several fields checked in each.

| Caso de la especificación / Specification case | Cubierto / Covered | Prueba / Test | Notas / Notes |
|---|---|:--:|---|
| **TreeNode:** Crear un nodo de árbol / Create a tree node | Sí | `tree-node.test.ts:15` | `value` = 10. |
| **TreeNode:** Enlaces iniciales ausentes / Absent initial links | Sí | `tree-node.test.ts:19` | `left` y `right` en `null`. / `null`. |
| **TreeNode:** Enlazar dos hijos / Link two children | Sí | `tree-node.test.ts:24` | *Setters* `left` y `right`. / `left` and `right` setters. |
| **TreeNode:** Recorrer cada enlace / Traverse each link | Sí | `tree-node.test.ts:32` | Hijos y enlaces de los hijos. / Children and children's links. |
| **TreeNode:** Desenlazar hijos / Unlink children | Sí | `tree-node.test.ts:47` | Izquierdo y luego derecho. / Left, then right. |
| **TreeNode:** Adaptación inmutable / Immutable adaptation | Omitido / Omitted | — | No aplica: los *setter* mutan el nodo y devuelven `void`. / Not applicable: setters mutate the node and return `void`. |
| **BinaryTree:** Crear vacío / Create empty | Sí | `binary-tree.test.ts:11` | `isEmpty`, `size`, `contains`. |
| **BinaryTree:** Insertar la raíz / Insert the root | Sí | `binary-tree.test.ts:20` | Tamaño 1 y pertenencia. / Size 1 and membership. |
| **BinaryTree:** Insertar menor y mayor / Insert lower and higher | Sí | `binary-tree.test.ts:30` | `50`, `30`, `70`. |
| **BinaryTree:** Ramas de varios niveles / Multilevel branches | Sí | `binary-tree.test.ts:39` | `50`, `30`, `70`, `20`, `40`. |
| **BinaryTree:** Valor ausente en árbol no vacío / Missing value in nonempty tree | Sí | `binary-tree.test.ts:49` | `contains(99)` falla; tamaño 1. / `contains(99)` fails; size 1. |
| **BinaryTree:** Duplicado idempotente / Idempotent duplicate | Sí | `binary-tree.test.ts:58` | Cuatro éxitos y tamaño 3. / Four successes and size 3. |
| **BinaryTree:** Inserciones ordenadas / Ordered insertions | Sí | `binary-tree.test.ts:67` | `20`, `30`, `40`, `50`, `70`. |
| **Graph:** Crear vacío / Create empty | Sí | `graph.test.ts:11` | Contadores y consultas fallidas. / Counters and failed queries. |
| **Graph:** Vértice aislado / Isolated vertex | Sí | `graph.test.ts:21` | Vecinos `[]`. / Neighbours `[]`. |
| **Graph:** Etiquetas no consecutivas y arista dirigida / Nonconsecutive labels and directed edge | Sí | `graph.test.ts:33` | `hasEdge(70, 10)` falla. / Fails. |
| **Graph:** Vértice duplicado conserva adyacencia / Duplicate vertex preserves adjacency | Sí | `graph.test.ts:44` | Contadores intactos. / Counters intact. |
| **Graph:** Arista duplicada / Duplicate edge | Sí | `graph.test.ts:55` | Ambas en éxito; una sola arista. / Both succeed; a single edge. |
| **Graph:** Extremo inexistente sin mutación / Missing endpoint without mutation | Sí | `graph.test.ts:66` | Cuatro fallos; estado intacto. / Four failures; state intact. |
| **Graph:** Vecinos ordenados y contadores / Sorted neighbours and counts | Sí | `graph.test.ts:88` | `[30, 50, 70]` y 4 aristas. / `[30, 50, 70]` and 4 edges. |
| **Graph:** Consulta de arista ausente / Missing-edge query | Sí | `graph.test.ts:103` | 2 vértices, 0 aristas. / 2 vertices, 0 edges. |
| **Graph:** Vecinos de vértice inexistente / Neighbours of missing vertex | Sí | `graph.test.ts:113` | `null` frente a `[]`. / `null` versus `[]`. |
| **Graph:** Bucle y duplicado / Self-loop and duplicate | Sí | `graph.test.ts:123` | Vecinos `[10]`, 1 arista. / Neighbours `[10]`, 1 edge. |
| **Graph:** Aislamiento del resultado de vecinos / Neighbour-result isolation | Sí | `graph.test.ts:135` | Se muta la copia devuelta; el grafo y el resultado guardado no cambian. / The returned copy is mutated; the graph and the saved result do not change. |

**ES:** Totales: 23 casos ejecutados (24 del spec menos el condicional omitido)
en 3 archivos, con 23 aserciones. `npm test` informa `23 passed`.

**EN:** Totals: 23 executed cases (24 in the spec minus the omitted conditional
one) in 3 files, with 23 assertions. `npm test` reports `23 passed`.

---

## ⚠️ Limitaciones conocidas / Known limitations

| Limitación / Limitation | Impacto / Impact | Alternativa o plan / Workaround or plan |
|---|---|---|
| Registro de vértices lineal y sin índice | `O(V)` por `addVertex`, `hasEdge` y `getNeighbors` | Es lo que fija la especificación: el registro se recorre y no se delega en un `Map`. / This is what the specification fixes: the registry is traversed and not delegated to a `Map`. |
| Inserción de vecinos `O(d(u))` por arista | Coste lineal en la adyacencia al añadir una arista | La adyacencia ordenada permite comparar arrays completos en las pruebas. / Sorted adjacency lets tests compare whole arrays. |
| `insert` del ABB sin balanceo | Inserciones ordenadas degeneran en una lista y el coste pasa de `O(log n)` a `O(n)` | El contrato pide un ABB sin balanceo; un árbol equilibrado sería otro módulo. / The contract asks for an unballanced BST; a balanced tree would be another module. |
| Un objeto `GraphNode` por vértice del registro | Muchas asignaciones pequeñas frente a un array de nodos | El registro enlazado es la representación que exige el contrato para no usar índices de array. / The linked registry is the representation the contract requires so as not to use array indices. |

---

## 📝 Notas de implementación / Implementation Notes

- **Recursión e iteración:** `insert` y `contains` del ABB descienden con un
  bucle `while`, no con recursión, así que la profundidad de la pila no depende
  de la altura. `#findVertex` recorre la cadena de `nextVertex` con un `while`, y
  la búsqueda del hueco de inserción de vecinos es un bucle sobre el array.
- **Privacidad y tipos:** los campos son `#private` y solo se llega a ellos por
  *getter*/*setter*. Con `noUncheckedIndexedAccess`, el acceso `neighbors[i]`
  tiene tipo `number | undefined`; el bucle de inserción lo estrecha con el
  índice ya acotado por `length` y el `splice` recibe una posición válida.
- **Ausencia:** los enlaces usan `null` y `strict` obliga a comprobarlo antes de
  cada uso; `getNeighbors` devuelve `null` para un vértice inexistente y `[]`
  para uno aislado, y `[]` es un valor legítimo que el test distingue con
  `toEqual`.
- **Memoria:** sin `any`, sin `Map`/`Set` y sin conversiones forzadas; el array
  de vecinos se copia con `[...]` al devolverlo, de modo que mutar el resultado
  no toca el grafo.
- **Organización de pruebas:** un `describe` por unidad y un `test` por fila del
  spec, cada uno con una sola comparación `toEqual` sobre un objeto con el
  estado esperado. `jest --runInBand` ejecuta los tres archivos en serie y
  propaga cualquier fallo.
- **Compuertas:** `npm run build` (`tsc --noEmit`) y `npm test` se ejecutaron
  antes de documentar; ambos pasan sin errores.

**ES:** Este proyecto también está implementado en otros lenguajes. Explora el
repositorio principal para consultar las demás versiones.

**EN:** This project is also implemented in other languages. Explore the main
repository to see the other versions.

---

## 🔍 Checklist de validación / Validation checklist

- [x] La suite nativa se ejecutó y su salida real está copiada en este README.
- [x] Cada caso de la especificación tiene su fila en _Cobertura de pruebas_ (u `Omitido` con razón).
- [x] Cada desviación del pseudocódigo o de la ubicación esperada está en _Adaptaciones idiomáticas_.
- [x] Cada operación con fallo posible está en _Indicadores de fallo_.
- [x] No hay rutas absolutas del autor, credenciales ni salidas inventadas.
- [x] Los enlaces relativos resuelven dentro del repositorio y el documento es bilingüe.
- [x] Ninguna sección repite lo que ya dice la especificación.

---

## 📚 Referencias / References

| Tipo / Kind | Referencia / Reference |
|---|---|
| Especificación / Specification | [`07_Data_Structures_Advanced.md`](../../../../docs/core/algorithms/07_Data_Structures_Advanced.md) |
| Primera base del lenguaje / First language reference | `data_structures_basics` — [`README.md`](../data_structures_basics/README.md) |
| Segunda base del lenguaje / Second language reference | `numbers` — [`README.md`](../../foundations/numbers/README.md) |
| Plantilla de este README / This README's template | [`README_Template.md`](../../../../docs/README_Template.md) |
| Adaptaciones idiomáticas / Idiomatic adaptations | [`AGENT_Template.md`](../../../../docs/AGENT_Template.md) |
| Validación de la documentación / Documentation validation | [`WORKFLOW.md`](../../../../docs/WORKFLOW.md) |
| Documentación oficial del lenguaje / Language official docs | [TypeScript Documentation](https://www.typescriptlang.org/docs/) |

---

*🌐 [github.com/yorche3/programming_languages](https://github.com/yorche3/programming_languages) · [GitHub Pages](https://yorche3.github.io/programming_languages/)*

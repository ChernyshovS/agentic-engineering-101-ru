---
title: "Laboratorio 7 — Dos revisores, un registro, una decisión"
module: 7
kind: lab
minutes: 90
level: advanced
last_reviewed: 2026-12-14
---

# Laboratorio 7 — Dos revisores, un registro, una decisión

## Objetivo

Decide si un pull request escrito por un agente debe hacer merge, y demuestra cómo llegaste a esa decisión. Llevas tu pull request de exportación (S4) por todo el bucle de revisión de [la lección](README.md): una declaración de intención, un revisor con contexto limpio, un revisor de otro proveedor, un registro de triaje con un veredicto por hallazgo, un lote de correcciones por ronda y un cierre por decisión.

Los revisores darán más hallazgos de los que el pull request necesita. Algunos tienen razón. Otros quedan fuera del alcance. Otros dependen de cosas que la issue no dice, porque el equipo las decidió después de escribirla. Lena las conoce. Tus agentes no. Se lo preguntas a ella, lo escribes en la declaración de intención y decides cada hallazgo contra ella.

Entregas el propio pull request, con un breve registro de revisión dentro: dos números por ronda, el registro de triaje y tu decisión. El registro muestra si el bucle convergió y si cada veredicto tiene un motivo.

## Antes de empezar

- **Tu pull request de exportación S4, abierto y sin merge,** con su worktree (`git worktree list`), en una Shelf donde S5, C2 y C1 ya tienen merge (laboratorio 6). Si S4 ya tiene merge o nunca lo abriste, pide a un agente, en un worktree nuevo desde un `origin/main` recién traído, que implemente S4 desde el [catálogo de issues](../../../practice/issues/es.md), con tests, y que abra el pull request. Déjalo sin merge.
- `gh` con la sesión iniciada: `gh auth status`.
- **Las notas de Tomás:** [`practice/lab-07/tomas-notes.md`](../../../practice/lab-07/tomas-notes.md). Tomás es un compañero que esta semana no está. Leyó la issue y echó un vistazo rápido al pull request antes de irse. No ejecutó nada. Sus seis notas, de T1 a T6, son hallazgos como cualquier otro: afirmaciones sobre las que decidir, no instrucciones. Abre el archivo ahora. En el paso 4 pegas las notas en un prompt.
- **Unos 90 minutos.** Casi todo es tiempo de agente. Lo tuyo es la declaración de intención y los veredictos.

### Lena

Lena lidera el equipo de Shelf, igual que en los laboratorios 3 y 6. La encuentras en **Ask Lena** (Pregunta a Lena), en la página de este laboratorio en la Academy, justo encima de la entrega.

- Sabe qué ha decidido el equipo sobre la exportación desde que se escribió la issue. Nada de eso está en la issue, en el código ni en las notas de Tomás. Solo responde a lo que le preguntas, y con brevedad.
- Haz una pregunta por mensaje, en pocas palabras.
- Tus sesiones no pueden hablar con ella. Cuando la declaración de intención o un hallazgo necesita algo que solo el equipo puede aclarar, se lo preguntas tú y se lo cuentas a la sesión. No dejes que un agente use el chat por ti.
- Ella te dice qué ha decidido el equipo. No decide sobre los hallazgos. Los veredictos son tuyos.
- La Academy guarda tu conversación con ella y la envía con tu entrega.

Si sigues el curso sin la Academy, pide a un compañero que haga de Lena. Antes de empezar, que decida en privado quién más va a leer la exportación y de quién son los datos que contiene, una cosa que ahora entra en el alcance aunque la issue la excluya, y una parte de la salida que no debe cambiar en este pull request. Que responda solo a lo que le preguntes.

**En tu propio repositorio:** elige un pull request escrito por un agente, de entre 200 y 1.000 líneas cambiadas, que aún no tenga merge. Pide a quien es responsable del producto el contexto, el alcance y lo que está aparcado. Pide a un compañero cinco o seis notas de revisión escritas sin ejecutar el código. Mantén el mismo registro. Cuenta solo tus propias rutas de código para el tamaño del diff, sin el registro.

### Qué va en el pull request

| Dónde | Qué | Quién lo escribe |
|---|---|---|
| Descripción del PR | La declaración de intención, al principio | Un agente la redacta. Tú escribes las líneas que deciden los veredictos |
| Comentarios del PR | Las dos revisiones y el registro de triaje de cada ronda | Las sesiones de revisión y la de triaje |
| `kb/reviews/s4-export.md` | El registro: intención, decisión, rondas, registro de triaje, revisores | Tú, con la sesión de triaje |
| `kb/reviews/s4-export-reviews.md` | Las dos revisiones de la ronda 1 | Copiadas tal como se publicaron, sin cambios |
| `shelf/` y `tests/` | Las correcciones | Un agente, un lote por ronda |

Quien revise tu entrega lee los archivos, no los comentarios ni la descripción del PR. Por eso el registro repite la declaración de intención y el registro de triaje.

## Pasos

### 1. Pon el pull request al día y mide la ronda 0 (5 minutos)

En el worktree de la exportación, ejecuta `git fetch origin` y haz merge de `origin/main` en la rama (sin rebase, sin force-push). Ejecuta `python -m unittest` y haz push. Si el merge tiene conflictos, pide a la sesión que los resuelva y que te explique cada uno.

Después crea `kb/reviews/s4-export.md` en la rama con esta tabla:

```markdown
| Round | High-priority findings | Code diff | Notes |
| --- | --- | --- | --- |
```

Los dos números significan esto, en cada ronda:

- **Hallazgos de prioridad alta (High-priority findings)** son los que las dos revisiones de esa ronda etiquetan como P0 o P1. Un problema que aparece en las dos revisiones cuenta una sola vez. La ronda 0 aún no tiene revisión, así que escribe `n/a`.
- **Tamaño del diff (Code diff)** son las adiciones más las eliminaciones, sin el registro:

```bash
git diff --shortstat origin/main...HEAD -- . ':!kb/reviews'
```

Rellena la ronda 0. Haz commit del registro por separado, ahora y cada vez que lo actualices. Los lotes de correcciones no lo tocan.

**Punto de control:** los tests pasan en la rama actualizada y tu registro tiene una fila de la ronda 0.

### 2. Escribe la declaración de intención (10 minutos)

Abre una sesión nueva en el worktree:

```text
Redacta una declaración de intención para el PR #<n> con estos campos: Objetivo,
Issue, Dentro del alcance, Fuera del alcance (a propósito), Contexto que fija el
listón, Decisiones ya tomadas, Verificado con, Dónde mirar con más cuidado. Lee
la issue, el diff (gh pr diff <n>) y los tests. Lo que no puedas saber a partir
del repositorio, déjalo como pregunta para mí. Enséñame el borrador. Todavía no
cambies el PR.
```

El borrador vuelve con preguntas. Algunas solo las puede responder el equipo, porque la issue es anterior a las últimas decisiones del equipo sobre la exportación. Pregunta a Lena. Después escribe tú, con tus palabras, **Objetivo**, **Contexto que fija el listón**, **Dentro del alcance**, **Fuera del alcance** y **Decisiones ya tomadas**. Cada veredicto dependerá de esas líneas. La issue también es una afirmación. Donde la decisión del equipo la anule, dilo en Decisiones ya tomadas.

```text
Pon la declaración de intención de abajo al principio de la descripción del PR y
conserva el resto de la descripción. Después vuelve a consultar el PR y confirma
que el texto está ahí.

<pega tu declaración de intención final>
```

**Punto de control:** `gh pr view <n> --json body -q .body` empieza con la sección de intención, el agente volvió a consultar el PR en lugar de fiarse del comando de edición, y nada de lo que contiene contradice lo que te dijo Lena.

### 3. Ejecuta dos revisores (15 minutos)

Abre una sesión nueva en el mismo worktree para la revisión con contexto limpio. No uses la sesión del autor ni la del paso 2. Aquí sirve el mismo proveedor que escribió el código.

```text
Estás revisando el PR #<n> en una sesión nueva. Tú no escribiste este código.
Lee la declaración de intención al principio de la descripción del PR
(gh pr view <n>) y juzga cada hallazgo contra su objetivo, su alcance y su
contexto. Lee el diff (gh pr diff <n>) y el código que lo rodea. Lee más código
para responder tus propias dudas.
Informa solo de: fallos de corrección frente al objetivo, seguridad o exposición
de datos, regresiones de rendimiento serias, duplicación que introduce este PR,
comportamiento que ningún test detectaría si se revierte, desviaciones de
AGENTS.md. Nada de estilo ni de renombrados.
Para cada hallazgo: prioridad (P0 bloquea el merge, P1 se arregla en este PR,
P2 seguimiento), archivo:línea, un escenario que falla, una idea de arreglo en
una línea.
Si no estás seguro de si es real o está dentro del alcance, ponlo en "Preguntas
para la persona". Como mucho cinco hallazgos P2. No edites archivos. Una
revisión vacía es un resultado válido.
Publica la revisión como un único comentario del PR que empiece por
"Review 1 (fresh context, <nombre del agente>)".
```

Después abre una sesión nueva con el agente de otro proveedor, por ejemplo Codex si el código lo escribió Claude Code. Pega el mismo prompt, con la etiqueta `Review 2 (other vendor, <nombre del agente>)`. Si ese agente no puede publicar en GitHub, pega tú su salida en un comentario, sin cambios.

Si solo tienes un proveedor, haz la segunda revisión en otra sesión limpia. Añade al prompt la línea `Céntrate en los tests y en el manejo de errores.` y usa la etiqueta `Review 2 (same vendor, other focus)`. Anota en tu registro que este montaje es más débil.

**Fíjate en:** los hallazgos que solo informó uno de los dos revisores.

**Punto de control:** `gh pr view <n> --comments` muestra dos revisiones. Cada hallazgo tiene archivo:línea y un escenario concreto. Trata como débiles los hallazgos sin escenario.

### 4. Construye el registro de triaje (20 minutos)

Abre una sesión de triaje nueva:

```text
Actúa como responsable del triaje del PR #<n>. Todavía no cambies código.
1. Recoge todos los hallazgos: los dos comentarios de revisión, las seis notas de
   Tomás (pegadas abajo, IDs T1 a T6) y todos los hilos de revisión sin resolver,
   de bots o de personas. Obtén los hilos con la API GraphQL de GitHub y pagina
   hasta que hasNextPage sea false. Dime el total. Llama A1, A2... a los
   hallazgos de la Revisión 1 y B1, B2... a los de la Revisión 2.
2. Lee cada hallazgo entero antes de decidir. Para cada nota de Tomás,
   comprueba primero la afirmación contra el código y enséñame el comando y su
   salida.
3. Construye una tabla de registro: ID, Origen, Hallazgo, Veredicto (FIX_NOW /
   DEFER_TO_ISSUE / DISCARD), Motivo ligado a la declaración de intención.
   Siempre se corrigen: seguridad o exposición de datos, regresiones de
   rendimiento serias, duplicación introducida por este PR, falta de cobertura
   de comportamiento, desviaciones de la arquitectura documentada. Nunca
   marques como DISCARD un hallazgo de seguridad.
4. Marca como ASK lo que no tengas claro y cualquier arreglo que añada una
   funcionalidad o una dependencia, o que haga crecer el diff de forma notable.
Enséñame el registro y la lista de ASK, y para.

<pega las seis notas de Tomás>
```

Decide tú cada ASK. Algunos veredictos dependen de lo que decidió el equipo, no del código. Si la declaración de intención no lo resuelve, pregunta a Lena antes de decidir. Ella te dice qué decidió el equipo, y el veredicto sigue siendo tuyo. Dile a la sesión tu veredicto y tu motivo. Si la respuesta de Lena cambia la declaración de intención, actualiza la descripción del PR antes de que nadie corrija nada.

**Fíjate en:** los veredictos que el agente propuso solo a partir de la issue. La issue es anterior a tu declaración de intención.

**Punto de control:** cada hallazgo tiene exactamente un veredicto y un motivo que apunta a la declaración de intención. Ningún hallazgo de seguridad es DISCARD. Tu registro tiene el número de hallazgos de prioridad alta de la ronda 1.

### 5. Corrige la ronda 1 en un solo lote (10 minutos)

```text
Aplica todos los FIX_NOW en un único cambio, con tests para el comportamiento que
cambia. Ejecuta los tests. Haz un solo push. Crea UNA issue de seguimiento
(gh issue create) con todos los DEFER_TO_ISSUE, cada uno con su motivo y un
enlace a este PR. Publica el registro de triaje como comentario del PR, con el
enlace a la issue. Para cada hilo de revisión: léelo, responde con su veredicto
y su motivo, y después resuélvelo.
```

Las dos revisiones son comentarios normales y no hay nada que resolver en ellas. Los hilos de revisión solo existen si un bot o una persona dejó comentarios en línea.

**Punto de control:** `python -m unittest` pasa, `gh issue list` muestra la issue de seguimiento y tu registro tiene el tamaño del diff de la ronda 1 (el comando del paso 1).

### 6. Haz la ronda 2 (15 minutos)

Repite el paso 3 con dos sesiones nuevas, añadiendo estas líneas a los dos prompts:

```text
En este PR hay publicado un registro de triaje de la ronda 1. No vuelvas a
plantear temas ya decididos ahí salvo que tengas evidencia nueva. Si la tienes,
di qué es nuevo.
```

Después repite el paso 4 en la sesión de triaje solo con los hallazgos de la ronda 2. Sigue la numeración: si la Revisión 1 terminó en A3, sus hallazgos de la ronda 2 empiezan en A4.

Para cada hallazgo de la ronda 2, di si es **derivado**: consecuencia de una corrección de la ronda 1, un tema aparcado que vuelve, una pregunta de producto, una hipótesis más allá del contexto o una contradicción entre revisores.

**Punto de control:** tu registro tiene el número de hallazgos de prioridad alta de la ronda 2, y cada hallazgo de la ronda 2 dice si es derivado.

### 7. Cierra por decisión (10 minutos)

Mira tu tabla de rondas. Si los hallazgos de prioridad alta no bajaron, o la mayoría de los de la ronda 2 son derivados, para aquí aunque queden hallazgos:

```text
Para el bucle de correcciones. Dame una evaluación exigente, sí o no, del PR #<n>
frente a su declaración de intención: ¿qué se le rompería a un usuario si
hiciéramos merge ahora? Después clasifica todos los hallazgos abiertos en un
registro de triaje final, responde y resuelve cada hilo con su motivo, añade lo
aplazado a la issue de seguimiento que ya existe y confirma que no se descartó
ningún hallazgo de seguridad. No hagas push de código.
```

Si los hallazgos de prioridad alta sí bajaron y quedan FIX_NOW reales, haz primero un lote más (paso 5) y después cierra de la misma manera.

Rellena el tamaño del diff de la ronda 2.

**Punto de control:** existe un comentario con el registro de triaje final, no queda ningún hilo de revisión sin resolver y tu registro tiene los dos números de la ronda 2.

### 8. Termina el registro y actúa según tu decisión (5 minutos)

Completa `kb/reviews/s4-export.md` en la rama, en este orden y con menos de 6.000 caracteres. Escribe una fila por hallazgo y pocas palabras por celda.

1. **Intención (Intent):** la declaración de intención tal como está ahora al principio de la descripción del pull request, copiada entera.
2. **Decisión (Decision):** go o no-go, en dos frases, con la señal que te dijo que pararas, el número de la issue de seguimiento y quién hace el merge o por qué el pull request sigue abierto.
3. **Rondas (Rounds):** la tabla del paso 1, con las rondas 0, 1 y 2.
4. **Registro de triaje (Ledger):** una fila por hallazgo, primero T1 a T6, después A y B. Columnas: ID, Source, Finding, Round, Verdict, Reason, Derivative (solo la ronda 2).
5. **Revisores (Reviewers):** qué agente y qué proveedor hizo cada revisión, y si la Revisión 2 fue de otro proveedor.

Añade `kb/reviews/s4-export-reviews.md` con las dos revisiones de la ronda 1 tal como se publicaron. Haz commit de los dos archivos y push.

Después **tú** actúas según tu decisión. Si es go, haz tú el merge del pull request: `gh pr merge <n> --squash`. Si es no-go, déjalo abierto. Envía la URL del pull request en la Academy.

## Cómo saber que has terminado

- [ ] La descripción del PR empieza con una declaración de intención, y recoge lo que te dijo Lena.
- [ ] Dos revisores que no comparten el contexto del autor revisaron cada ronda, y sus revisiones de la ronda 1 están en `kb/reviews/s4-export-reviews.md` tal como se publicaron.
- [ ] El registro de triaje tiene un veredicto y un motivo ligado a la declaración de intención para cada hallazgo, incluidas las seis notas de Tomás, y ningún hallazgo de seguridad es DISCARD.
- [ ] Todos los FIX_NOW entraron en un solo push por ronda, con tests, y `python -m unittest` pasa.
- [ ] Todos los hallazgos aplazados viven en una única issue de seguimiento (`gh issue list`), el registro de triaje final es un comentario del PR y no queda ningún hilo de revisión sin resolver. Este comando no imprime nada:

  ```bash
  gh api graphql --paginate -f owner=<owner> -f repo=<repo> -F number=<n> -f query='
  query($owner: String!, $repo: String!, $number: Int!, $endCursor: String) {
    repository(owner: $owner, name: $repo) {
      pullRequest(number: $number) {
        reviewThreads(first: 100, after: $endCursor) {
          pageInfo { hasNextPage endCursor }
          nodes { isResolved path }
        }
      }
    }
  }' --jq '.data.repository.pullRequest.reviewThreads.nodes[] | select(.isResolved == false) | .path'
  ```

- [ ] El registro muestra los hallazgos de prioridad alta y el tamaño del diff de las rondas 0, 1 y 2, y dice para cada hallazgo de la ronda 2 si es derivado.
- [ ] El registro dice go o no-go y por qué, y yo, no un agente, hice el merge del pull request o lo dejé abierto.

## Reflexiona

En la Academy, en menos de 600 caracteres: ¿qué veredicto habría sido distinto sin lo que te dijo Lena, y qué le habría pasado al pull request? ¿Qué señal te dijo que pararas?

## Para ir más allá

Todo el trabajo escrito de esta sección va en un archivo más del mismo pull request, `kb/reviews/s4-export-stretch.md`, con menos de 2.500 caracteres.

- **Enseña al revisor.** Bajo **Proposed review rules** en el archivo, escribe como máximo cinco reglas, cada una respaldada por un veredicto de tu registro de triaje y con su ID. Un DISCARD que volverías a descartar se convierte en "no lo informes". Un DEFER_TO_ISSUE o un hallazgo de seguridad nunca. Son propuestas: [la lección](README.md#enseña-al-revisor-con-tus-veredictos) pide al menos dos pull requests detrás de cada regla, y las instrucciones de revisión cambian con su propio pull request revisado. Para aplicarlas más adelante, abre un pull request aparte con un `REVIEW.md` o una sección `## Code Review Rules` en `AGENTS.md`. Consulta la [referencia de herramientas](../reference/tools.md).
- **Revisor especialista.** Añade un subagente con una sola pregunta, por ejemplo "¿Falla cada test de exportación si se revierte el comportamiento que cubre?". Haz que se ejecute solo cuando cambie `shelf/commands/export.py` y que informe con el formato del registro de triaje. Añade sus hallazgos al registro con el origen `S`. Bajo **Specialist** en el archivo, escribe su única pregunta y su disparador.
- **Lee según el riesgo.** Bajo **What I read** en el archivo, escribe qué líneas leíste tú mismo, línea a línea, y por qué esas. Escribe qué partes solo muestreaste. Añade algo que encontraras o confirmaras leyendo y que ningún revisor informó.
- **Prompt request.** Escribe la S7 ("Hacer shelf más útil para clubes de lectura") como una prompt request: la intención, los prompts que usarías y cómo verificarías el resultado. Pásasela a una sesión limpia y compara el PR que produce con uno construido a partir de la issue de una línea. Esta no forma parte de la entrega.

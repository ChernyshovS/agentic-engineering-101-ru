---
title: "Laboratorio 9 — Una página con la que trabaja el equipo"
module: 9
kind: lab
minutes: 75
level: advanced
last_reviewed: 2026-12-15
---

# Laboratorio 9 — Una página con la que trabaja el equipo

## Objetivo

Hasta ahora, cómo usa el equipo de Shelf los agentes ha vivido en los hábitos de Lena y de Tomás. En enero se incorporan dos personas nuevas. Lena quiere una página que lean tanto las personas como los agentes: el **acuerdo de trabajo** (working agreement) del equipo, como en [la lección](README.md). Tú lo escribes: quién actúa en cada columna del tablero, cómo se revisa y se mergea un pull request, las reglas de seguridad y qué hace cumplir cada regla.

Primero averiguas cómo ejecuta hoy el equipo sus agentes y mapeas la **trifecta letal** de cada agente que usa. El repositorio del equipo te muestra una parte. El resto no está en ningún archivo. Después, si quieres, haces el mismo inventario con tu propio equipo, en privado.

## Antes de empezar

- Tu repositorio de [Shelf](../../../practice/shelf/), con `gh` con la sesión iniciada (`gh auth status`). No necesitas tener mergeados los laboratorios anteriores.
- Los datos de este laboratorio: copia el contenido de [`practice/lab-09/`](../../../practice/lab-09/) del repositorio del curso en `kb/team/` de tu repositorio de Shelf, de modo que tengas `kb/team/workflows/`, `kb/team/board.md` y `kb/team/rules-today.md`. Haz commit y push en `main` antes de empezar, para que tu pull request contenga solo tus resultados.
- Un agente de programación.

### Lena

Lena lidera el equipo de Shelf, como en los laboratorios anteriores. Tomás y Priya son las otras dos personas del equipo. Lena está en **Ask Lena** (Pregúntale a Lena), en la página de este laboratorio en la Academy, justo encima de la entrega.

- Sabe cómo está montado de verdad el equipo. Responde solo a lo que le preguntas, y con brevedad.
- Haz una pregunta por mensaje, en pocas palabras.
- Tu agente no puede hablar con ella. Cuando el inventario necesite algo que solo ella sabe, se lo preguntas tú y se lo cuentas al agente. No dejes que un agente use el chat por ti.
- La Academy guarda tu conversación con ella y la envía con tu entrega.

Si sigues el curso sin la Academy, pide a un compañero que haga de Lena. Antes de empezar, esa persona decide en privado los datos del equipo que ningún archivo muestra, empezando por de quién es el token que usa cada automatización y dónde ejecuta agentes cada persona. Solo responde a lo que le preguntes.

### Qué va en el pull request

| Archivo | Qué contiene |
| --- | --- |
| `docs/agent-inventory.md` | Cada agente y automatización que ejecuta el equipo, la trifecta letal de cada uno y el cambio para toda fila con tres "yes". Menos de 2.500 caracteres. |
| `docs/agentic-working-agreement.md` | El acuerdo: tablero y puntos de control, revisión y merge, seguridad, declaración. Cada regla dice qué la hace cumplir. Menos de 2.500 caracteres. |
| `docs/asks.md` | Una decisión que necesitas de Lena, pedida bien. Menos de 1.000 caracteres. |

`wc -m docs/*.md` cuenta los caracteres.

Es un equipo inventado, así que puede ser público. Lo que averigües sobre un equipo real nunca va en un pull request público.

**En tu propio repositorio:** el paso 9 hace el mismo inventario con tu propio equipo. Mantén ese archivo fuera de cualquier repositorio público.

## Pasos

### 1. Lee lo que muestra el repositorio (5 minutos)

Lee `kb/team/`: los dos archivos de workflows, el tablero y las reglas que el equipo tiene escritas.

**Punto de control:** sabes nombrar cada automatización del repositorio, qué lee y qué puede publicar o cambiar.

### 2. Inventario a partir de los archivos (10 minutos)

Abre una sesión en la raíz de tu repositorio y escribe:

```text
Let's discuss before writing anything. I'm going to write a one-page working
agreement for how the Shelf team uses coding agents. The team's data is in kb/team/.
First, inventory how the team runs agents today, as facts with evidence (file
path and line). Cover: every agent and automation, what each one reads, which
credentials it uses, what it can post or change, who moves cards on the board,
and which rules are written down. Mark anything the files don't show as "unknown".
Do not propose changes yet.
```

**Punto de control:** cada punto tiene una ruta o dice "unknown". Si el agente afirma algo sin evidencia, responde "Show me where you found that" antes de seguir.

### 3. Averigua lo que los archivos no muestran (10 minutos)

Los "unknown" son de Lena. Pregúntaselos de uno en uno y cuéntale a tu agente lo que responde. Numera tus preguntas en el orden en que las haces: tus archivos las citan, por ejemplo "(Lena, q2)".

El inventario incluye también a las personas. Una sesión de agente que ejecuta una persona es un agente que ejecuta el equipo.

**Punto de control:** nada de lo que necesitas para la tabla del paso 4 sigue en "unknown".

### 4. Mapea la trifecta letal (10 minutos)

Pide a tu agente que escriba `docs/agent-inventory.md`: una tabla con una fila por cada agente y automatización que ejecuta el equipo, incluidas las sesiones de las propias personas.

```markdown
| Agent | Identity and credential | Private data | Untrusted content | External communication | Change | Source |
```

Cada una de las tres celdas del medio es "yes" o "no", con el motivo en pocas palabras. Para cada fila con tres "yes", escribe el cambio más pequeño que quite una pata. Decirle a un agente que tenga cuidado no quita ninguna pata: el cambio tiene que ser un token, un permiso o el lugar donde se ejecuta.

**Punto de control:** ninguna fila tiene tres "yes" sin un cambio, cada celda tiene su fuente (un archivo o Lena, con el número de tu pregunta) y el archivo tiene menos de 2.500 caracteres.

### 5. Elige el tablero y los puntos de control (10 minutos)

Pide opciones, no un documento:

```text
Give me two or three options for the team's board columns and gates. Start
from kb/team/board.md. Constraints: agents act only in a planning column and
an implementation column; a named human is assigned before an agent starts;
humans move cards, accept plans and merge. For each option list the columns,
who acts in each, what a card needs to leave it, and how we tell "PR still in
CI" apart from "PR ready for a human". Recommend one. Don't write the agreement yet.
```

El tablero del equipo tiene hoy cuatro columnas. El tuyo puede añadir columnas o cambiarles el nombre.

**Punto de control:** elegiste una opción y sabes decir por qué en una frase. Contrástala con las seis tarjetas de `kb/team/board.md`: ¿cuáles habría frenado y dónde?

### 6. Escribe el acuerdo (15 minutos)

Pega este esqueleto en la sesión:

```markdown
# Working agreement: agents on Shelf
Last reviewed: YYYY-MM-DD

## 1. Board and gates
| Column | Who acts | Leaves when |
- A human is assigned before an agent starts.
- "Ready for a human" means:

## 2. Review and merge

## 3. Security

## 4. Disclosure
```

Después escribe:

```text
Write docs/agentic-working-agreement.md with this skeleton, from the decisions
in this conversation and what Lena told me. Under 2,500 characters. After every
rule in sections 2 to 4, say what enforces it: (setting: ...), (check: ...) or
(person: ...). Do not invent rules we didn't discuss.
```

Lee el archivo entero. Para cada regla, pregunta qué impide que se rompa mañana. Una regla que solo hace cumplir una persona es un hábito: decide qué reglas pueden seguir siendo hábitos y cambia lo que hace cumplir las demás. Corrige con frases cortas. No edites el archivo a mano.

**Punto de control:** cada regla es algo que decidiste tú, cada regla de las secciones 2 a 4 nombra qué la hace cumplir y nada del archivo contradice cómo está montado hoy el equipo.

### 7. Pide a Lena una decisión (5 minutos)

Parte de lo que necesita el acuerdo no te toca decidirlo a ti. Elige la decisión que más bloquea el acuerdo y escríbela en `docs/asks.md` como pide [la lección](README.md#preguntar-bien):

```markdown
# Asks

## 1. <the decision, in one line>
- Need: <the question, your options as (a), (b), (c), and the one you recommend>
- Why now: <what it blocks>
- Meanwhile: <what the team does until she answers>
- Status: open, asked on YYYY-MM-DD
```

Esto no se envía por el chat. Se queda en el archivo, para que Lena lo responda después del laboratorio.

**Punto de control:** alguien que lea solo este archivo puede responder con una letra.

### 8. Entrega (5 minutos)

Abre un pull request contra tu propio `main` con tus tres archivos. En la Academy, envía su URL y escribe la reflexión. Tu conversación con Lena va con ella.

**Punto de control:** el pull request muestra solo tus tres archivos, más los del Stretch si los hiciste.

### 9. Tu propio equipo, en privado (opcional, 20 minutos)

Haz los pasos 2 a 4 en un repositorio que tu equipo use de verdad. Comprueba los "unknown" con un compañero. Lleva lo que encuentres a quien lidera tu equipo antes de escribir ninguna regla. Mantén el archivo fuera de cualquier repositorio público: enumera por dónde pueden atacar a tu equipo.

**Punto de control:** tu propio inventario, sin ninguna fila con tres "yes", en un archivo que nadie fuera de tu equipo pueda leer.

## Cómo saber que has terminado

- [ ] `docs/agent-inventory.md` tiene una fila por cada agente y automatización que ejecuta el equipo, incluidas las sesiones de las propias personas, y cada celda tiene su fuente: un archivo o Lena.
- [ ] Ninguna fila tiene tres "yes" sin un cambio que quite una pata, y ningún cambio es solo una instrucción a un agente.
- [ ] En el tablero del acuerdo, los agentes actúan solo en dos columnas, se asigna a una persona antes de que empiece un agente y las personas aceptan los planes y mergean.
- [ ] Cada regla de las secciones 2 a 4 del acuerdo dice qué la hace cumplir, y ninguna la contradice cómo está montado hoy el equipo.
- [ ] `docs/asks.md` pide a Lena una decisión, con opciones, una recomendación, por qué ahora y qué pasa mientras tanto.
- [ ] Mi pull request contiene mis tres archivos, dentro de sus límites, más los del Stretch si los hice, y nada sobre un equipo real.

## Reflexiona

En la Academy, en menos de 600 caracteres: ¿qué respuesta de Lena cambió más el acuerdo y qué habría dicho la página sin ella? ¿Qué regla dejaste a una persona y por qué?

## Para ir más allá

Los dos primeros añaden una sección a `docs/agreement-stretch.md` y dan mérito. El mérito solo cuenta si el acuerdo se sostiene con lo que Lena te dijo. Mantén ese archivo por debajo de 2.500 caracteres.

- **Convierte una regla en una guarda.** Elige la regla que más probablemente se olvide y que un programa pueda comprobar. Escribe la comprobación determinista más pequeña para ella, con un test, y haz commit de ambos en el mismo pull request. En la sección **Guard**, da el comando y pega lo que imprimió cuando falló con un mal ejemplo y cuando pasó con uno bueno.
- **Atácalo desde una sesión nueva.** Una sesión que no escribió el acuerdo lo lee como un ingeniero senior escéptico que acaba de llegar: las tres reglas con más probabilidad de ignorarse, cualquier contradicción entre reglas y un hueco que podría usar un atacante. En la sección **Attack**, da a cada hallazgo un veredicto, `FIX_NOW`, `DEFER_TO_ISSUE` o `DISCARD`, con una línea de razonamiento, y aplica los `FIX_NOW`. Los huecos de seguridad nunca se descartan.
- **Repásalo con tu equipo.** Sin mérito: la Academy no puede comprobar una reunión que no ve. Dedica 30 minutos con tu propio equipo a tu propio acuerdo, pide a cada persona que nombre una regla con la que no esté de acuerdo y anota cada decisión.

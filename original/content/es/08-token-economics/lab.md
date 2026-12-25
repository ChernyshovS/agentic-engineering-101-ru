---
title: "Laboratorio 8 — Lo que compró una semana"
module: 8
kind: lab
minutes: 60
level: advanced
last_reviewed: 2026-12-14
---

# Laboratorio 8 — Lo que compró una semana

## Objetivo

La factura de IA del equipo de Shelf ha subido casi un tercio en un mes. El viernes, Lena tiene que decir si el equipo está malgastando dinero. Tú mides la semana del 2 al 8 de noviembre de 2026 del equipo en las unidades de [la lección](README.md): **coste por PR mergeado**, **tasa de retrabajo** y **minutos humanos por PR mergeado**. La comparas con la semana que Lena midió en octubre, encuentras **tres sumideros de tokens** que puedas mostrar con un número y le dices qué cambiar y qué dejar como está.

Los sistemas del equipo te dan una parte de la semana. El resto no está en ningún archivo. Después aplicas el mismo método a tu propia semana, en privado.

## Antes de empezar

- Tu repositorio de [Shelf](../../../practice/shelf/), con `gh` con la sesión iniciada (`gh auth status`). No necesitas tener mergeados los laboratorios anteriores.
- Los datos de este laboratorio: copia el contenido de [`practice/lab-08/`](../../../practice/lab-08/) del repositorio del curso en `kb/metrics/` de tu repositorio de Shelf, de modo que tengas `kb/metrics/week-2026-11-02/` y `kb/metrics/economics-2026-10-05.md`. Haz commit y push en `main` antes de empezar, para que tu pull request contenga solo tus resultados.
- Un agente de programación.

### Lena

Lena lidera el equipo de Shelf, como en los laboratorios anteriores. Está en **Ask Lena** (Pregúntale a Lena), en la página de este laboratorio en la Academy, justo encima de la entrega.

- Tiene lo que los sistemas del equipo no muestran. Responde solo a lo que le preguntas, y con brevedad.
- Haz una pregunta por mensaje, en pocas palabras.
- Tu agente no puede hablar con ella. Cuando la medición necesite algo que solo ella tiene, se lo preguntas tú y se lo cuentas al agente. No dejes que un agente use el chat por ti.
- La Academy guarda tu conversación con ella y la envía con tu entrega.

Si sigues el curso sin la Academy, pide a un compañero que haga de Lena. Antes de empezar, esa persona decide en privado los datos de la semana que ningún archivo muestra, empezando por lo que pagó el equipo y cuánto duraron cinco revisiones. Solo responde a lo que le preguntes.

### Qué va en el pull request

| Archivo | Qué contiene |
| --- | --- |
| `kb/metrics/economics-2026-11-02.md` | Fuentes, números por unidad y la comparación con octubre, en el formato del archivo de octubre. Menos de 2.500 caracteres. |
| `kb/metrics/sinks-2026-11-02.md` | Los tres sumideros de tokens y tu respuesta a Lena. Menos de 2.500 caracteres. |

Estos son números inventados del equipo, así que pueden ser públicos. Tu propio gasto nunca va en un pull request.

**En tu propio repositorio:** el paso 9 aplica el mismo método a tu propia semana. Mantén ese archivo fuera de cualquier repositorio público.

## Pasos

### 1. Lee octubre y el paquete de datos (5 minutos)

Lee `kb/metrics/economics-2026-10-05.md`: es la semana que midió Lena y el formato que vas a usar. Después mira qué contiene `kb/metrics/week-2026-11-02/`. La ventana va del 2 al 8 de noviembre de 2026, ambos días incluidos, en UTC. Terminó hace más de una semana, así que todos los PR mergeados en ella han tenido sus 7 días para necesitar retrabajo.

**Punto de control:** sabes decir cuáles de las fuentes de octubre están en el paquete de noviembre y cuáles no.

### 2. Cuenta los PR mergeados (N) y el trabajo tirado (U) (5 minutos)

Con `merged.json`, cuenta los PR mergeados dentro de la ventana. Con `closed-unmerged.json`, cuenta los PR cerrados sin merge dentro de ella. Pide a tu agente que cuente con un comando, no a ojo, y guarda el comando.

**Punto de control:** N y U, cada uno con el comando que lo produjo.

### 3. Clasifica el retrabajo (R) (10 minutos)

Un PR cuenta como retrabajado si se mergeó en la ventana y necesitó un arreglo posterior o una reversión en los 7 días siguientes a su merge. Pasa la lista a una sesión nueva y pide cada PR retrabajado con su seguimiento como evidencia. Lee la descripción de los PR cuando un título sea ambiguo. Comprueba tú al menos dos clasificaciones: un seguimiento no siempre es un arreglo, y 7 días son 7 días.

**Punto de control:** R, con la evidencia de cada PR retrabajado.

### 4. Reúne el gasto en IA (S) (10 minutos)

El gasto en IA es todo lo de la ventana: suscripciones prorrateadas a la semana (cuota mensual × 12 ÷ 52), uso extra por encima de los planes, claves de API usadas por bots y CI, y servicios que cobran por revisión. Apunta también el margen del plan: una cuota fija esconde si llegaste a un límite.

**Punto de control:** una tabla con las líneas de gasto, cada una con su fuente, y el total S.

### 5. Consigue los minutos humanos (M) (5 minutos)

M es la media de una muestra cronometrada de los minutos que una persona dedicó a leer, decidir y desbloquear, por PR mergeado. La lección explica dónde fallan las estimaciones.

**Punto de control:** M, con la muestra de la que sale.

### 6. Calcula los números por unidad y compara con octubre (10 minutos)

Escribe `kb/metrics/economics-2026-11-02.md` en el formato del archivo de octubre: la tabla de fuentes, la línea del margen del plan y la tabla de números por unidad con cada fórmula rellena. Añade una sección **Against October** (Frente a octubre) con las dos semanas lado a lado en gasto, coste por PR mergeado, tasa de retrabajo, coste por PR mergeado neto, minutos por PR, minutos de la semana y U.

**Punto de control:** todos los valores están rellenos, con su fórmula, y el archivo tiene menos de 2.500 caracteres.

### 7. Encuentra tres sumideros y responde a Lena (10 minutos)

Con `reviews.json`, `machines.md` y tus números, elige tres sumideros de tokens que puedas mostrar con un número. La tabla de la lección enumera los habituales. Escribe `kb/metrics/sinks-2026-11-02.md`:

- Una tabla con una fila por sumidero: el sumidero, el número que lo muestra, un cambio y la métrica que dirá la semana que viene si el cambio funcionó.
- Una sección **For Lena** (Para Lena), de menos de 600 caracteres: si la semana fue mejor o peor que octubre en coste por PR mergeado y tasa de retrabajo, qué empeoró, qué cambiarías primero y qué dejarías como está. Da el número de cada cosa.

Rechaza cualquier sumidero cuya única evidencia sea un adjetivo. Rechaza cualquier cambio que pase trabajo de los agentes a las personas, o que rebaje un modelo sin una comparación con issues reales.

**Punto de control:** tres sumideros, cada uno con un número, un cambio y una métrica, y tu respuesta a Lena.

### 8. Entrega (5 minutos)

Abre un pull request contra tu propio `main` con tus dos archivos de resultados. En la Academy, envía su URL y escribe la reflexión. Tu conversación con Lena va con ella.

**Punto de control:** el pull request muestra solo tus resultados, y nada de lo que contiene es tu propio gasto.

### 9. Tu propia semana, en privado (opcional, 20 minutos)

Aplica el mismo método a siete días de tu propio trabajo con agentes que terminaran hace al menos una semana. Guarda el archivo fuera de cualquier repositorio público.

```bash
gh pr list --state merged --author @me --search "merged:START..END" --limit 200 \
  --json number,title,additions,deletions,mergedAt
gh pr list --state closed --author @me --search "is:unmerged closed:START..END" --limit 200 --json number,title
```

Escribe `START` y `END` como fechas, por ejemplo `2026-11-02`. `gh pr list` devuelve solo 30 resultados por defecto, así que `--limit` importa. Toma el gasto de las pantallas de uso de tus planes, tus facturas y la consola de la API. En Claude Code, `/usage` muestra el uso del plan y un desglose por skills, subagentes, plugins y servidores MCP, y `/context` muestra lo que usa una sesión nueva antes de tu primer mensaje ([documentación de costes](https://code.claude.com/docs/en/costs)). Cronometra tus minutos en cinco PR.

**Punto de control:** tu propio coste por PR mergeado, tasa de retrabajo y minutos, en un archivo que nadie más pueda leer.

## Cómo saber que has terminado

- [ ] N, R, U, S y M están en mi archivo de resultados, cada uno con su fuente: un comando, un archivo o Lena.
- [ ] El coste por PR mergeado, la tasa de retrabajo, el coste por PR mergeado neto y los minutos humanos están calculados, con las fórmulas rellenas.
- [ ] Las dos semanas están lado a lado en **Against October**.
- [ ] Hay tres sumideros de tokens, cada uno con un número, un cambio y una métrica para comprobar la semana que viene.
- [ ] Mi respuesta a Lena dice con números si la semana fue mejor o peor, qué cambiar primero y qué dejar como está.
- [ ] Mi pull request contiene mis dos archivos de resultados, cada uno con menos de 2.500 caracteres, y nada de mi propio gasto.

## Reflexiona

En la Academy, en menos de 600 caracteres: ¿qué número cambió más tu lectura de la semana y qué le habrías dicho a Lena solo con la factura?

## Para ir más allá

Los dos primeros añaden una sección a `kb/metrics/sinks-2026-11-02.md` y dan mérito. El archivo sigue teniendo que quedarse por debajo de 2.500 caracteres.

- **Pon precio a un cambio.** Para tu primer sumidero, estima cuánto ahorra el cambio en una semana, en dólares y en minutos, a partir de los números del equipo. Muestra la aritmética y di con qué valor de la métrica deshacerías el cambio.
- **Arregla un sumidero en tu propio Shelf y mídelo.** Envuelve el comando de tests para que una ejecución correcta imprima una línea y una fallida imprima el motivo ([módulo 3](../03-close-the-loop/README.md)). Haz commit del envoltorio en el mismo pull request y anota las líneas impresas antes y después.
- **Comparativa de modelos.** Sin mérito: la Academy no puede comprobar una ejecución que no ve. Implementa una issue abierta del [catálogo de issues](../../../practice/issues/es.md) dos veces, en dos worktrees, con el mismo prompt: una con el modelo más potente y otra con uno más barato. Compara si pasan los tests, cuántas correcciones necesitó cada uno, si se editaron tests o se escribió la salida a mano, y el tiempo de reloj. Decide qué papel, si alguno, le darías al modelo más barato.

---
title: "Laboratorio 10 — ¿Funcionaron los 30 días?"
module: 10
kind: lab
minutes: 65
level: advanced
last_reviewed: 2026-12-15
---

# Laboratorio 10 — ¿Funcionaron los 30 días?

## Objetivo

Tomás siguió en Shelf el plan de 30 días de [la lección](README.md), del 16 de noviembre al 13 de diciembre de 2026. Mañana le enseña su retrospectiva a Lena y le pide pasar de seis sesiones en paralelo a ocho. Tú eres su compañero de plan y te ha pedido que la leas antes.

Compruebas sus **entregables** con la evidencia, rehaces su **antes y después** con la regla de la lección (mismas métricas, mismo método, misma ventana), decides sobre las **cinco cosas que le dirá a Lena** y le dices qué **mantener, cambiar y abandonar**.

Sus archivos te dan una parte del mes. El resto no está en ningún archivo. Después empiezas tus propios 30 días, en privado.

## Antes de empezar

- Tu repositorio de [Shelf](../../../practice/shelf/), con `gh` con la sesión iniciada (`gh auth status`). No necesitas tener mergeados los laboratorios anteriores.
- Los datos de este laboratorio: copia el contenido de [`practice/lab-10/`](../../../practice/lab-10/) del repositorio del curso en `kb/buddy/` de tu repositorio de Shelf, de modo que tengas `kb/buddy/retrospective.md`, `kb/buddy/checkins/` y lo demás. Las rutas que aparecen dentro de esos archivos parten de `kb/buddy/`. Haz commit y push en `main` antes de empezar, para que tu pull request contenga solo tu revisión.
- Un agente de programación.

### Tomás

Tomás está en el equipo de Shelf, como en los laboratorios anteriores. Está en **Ask Tomás** (Pregúntale a Tomás), en la página de este laboratorio en la Academy, justo encima de la entrega.

- Sabe lo que hizo durante el mes y cómo obtuvo cada número. Responde solo a lo que le preguntas, y con brevedad.
- Haz una pregunta por mensaje, en pocas palabras, sobre una sola cosa.
- Tu agente no puede hablar con él. Cuando la revisión necesite algo que solo él sabe, se lo preguntas tú y se lo cuentas al agente. No dejes que un agente use el chat por ti.
- La Academy guarda tu conversación con él y la envía con tu entrega.

Si sigues el curso sin la Academy, pide a un compañero que haga de Tomás. Antes de empezar, esa persona decide en privado tres datos del mes que ningún archivo muestra. Solo responde a lo que le preguntes, y nada más que a eso.

### Qué va en el pull request

| Archivo | Qué contiene |
| --- | --- |
| `kb/buddy/review/checklist.md` | Tu veredicto sobre la lista de comprobación final. Menos de 2.500 caracteres. |
| `kb/buddy/review/before-after.md` | El antes y después, rehecho. Menos de 2.500 caracteres. |
| `kb/buddy/review/for-tomas.md` | Tu decisión sobre sus cinco afirmaciones, y qué mantener, cambiar y abandonar. Menos de 2.500 caracteres. |

Estos son números inventados del equipo, así que pueden ser públicos. Tu propio plan y tus propios números nunca van en este pull request.

**En tu propio repositorio:** el paso 8 empieza tus propios 30 días. Guarda esos archivos donde tu empresa lo permita.

## Pasos

### 1. Lee lo que Tomás le dirá a Lena (5 minutos)

Lee `kb/buddy/retrospective.md` y después `kb/buddy/30-day-plan.md`. La retrospectiva empieza con las cinco afirmaciones que hará. Sus archivos están como los dejó el 14 de diciembre, el día que escribió el borrador. `merged.json` se exportó después: llega hasta el 20 de diciembre.

**Punto de control:** de cada una de las cinco afirmaciones sabes decir en qué número se apoya y de dónde sale ese número.

### 2. Comprueba los entregables (15 minutos)

Los cuatro check-ins contienen los 17 puntos de la lista de comprobación final, cada uno con la marca de Tomás: marcado, sin marcar o abandonado. Una casilla marcada es una afirmación. Para cada punto, abre la evidencia a la que apunta y decide: **done** (hecho: la evidencia lo muestra), **not shown** (no demostrado: está marcado, pero la evidencia no lo muestra), **not done** (no hecho) o **dropped with a reason** (abandonado con un motivo).

Dale la primera pasada a tu agente. Después compruébala tú: donde la evidencia sea la salida de un comando, lee la salida hasta el final, y donde un check-in dé una lista, compárala con la evidencia.

Escribe `kb/buddy/review/checklist.md`: una línea con los cuatro recuentos y después una tabla con una fila por cada punto que no sea un **done** sin más: el punto, la marca de Tomás, tu veredicto y la evidencia en pocas palabras.

**Punto de control:** los cuatro recuentos suman 17, y cada fila nombra el archivo que lo muestra.

### 3. Rehaz el antes y después (15 minutos)

La regla de la lección es mismas métricas, mismo método y misma ventana. Para cada fila de la tabla de Tomás, decide si sus dos números se pueden comparar. Con `merged.json`, pide a tu agente que calcule con un comando, para los PR del propio Tomás:

- Los PR mergeados y la mediana del tiempo de ciclo en los 28 días de su plan, una ventana tan larga como la del punto de partida.
- El retrabajo de la semana 4: los PR mergeados en esa semana que necesitaron un arreglo posterior o una reversión en los 7 días siguientes a su merge. Lee el cuerpo de los PR cuando un título sea ambiguo. Un PR posterior no siempre es un arreglo, y 7 días son 7 días.

Escribe `kb/buddy/review/before-after.md`: una tabla con una fila por cada métrica de su tabla que tenga dos números, más el retrabajo: el punto de partida, el número comparable de después, el cambio, tu fuente, y si la ventana y el método coinciden. Donde los archivos no te lo puedan decir, escribe qué necesitarías saber.

**Punto de control:** cada número tiene el comando o el archivo del que sale, y has comprobado tú dos clasificaciones de retrabajo.

### 4. Pregunta a Tomás (10 minutos)

Los archivos no dicen cómo se tomó cada número, qué más pasó ese mes ni qué trabajo era. Decide qué necesitas saber para decidir sobre cada afirmación y pregúntaselo a Tomás. Lee cada respuesta antes de hacer la pregunta siguiente: una respuesta puede abrir una pregunta que no tenías. Todo lo que tu revisión tome de él cita el número de tu pregunta, contando desde la primera, por ejemplo "(Tomás, q2)".

**Punto de control:** ninguna afirmación queda apoyada en algo que hayas supuesto.

### 5. Decide sobre las cinco afirmaciones (10 minutos)

Escribe `kb/buddy/review/for-tomas.md`. Empieza con una tabla, una fila por afirmación: **holds** (se sostiene), **doesn't hold** (no se sostiene) o **can't tell** (no se puede saber), con el número y el motivo en una línea. Si otra cosa puede explicar un cambio, no se lo atribuyas al plan. Un número que empeoró es un hallazgo, no un fracaso.

**Punto de control:** cada decisión cita un archivo, un comando o una respuesta de Tomás.

### 6. Mantener, cambiar y abandonar (5 minutos)

En el mismo archivo, añade:

- **Keep** (mantener), **Change** (cambiar), **Drop** (abandonar): al menos una cosa en cada uno, con su evidencia.
- **Eight sessions?** (¿Ocho sesiones?) Tu respuesta a lo que quiere pedirle a Lena, y de qué depende.
- **Next 30 days** (Próximos 30 días): un compromiso que sustituya a los tres suyos, con un entregable que otra persona pueda verificar y una métrica con su método.

**Punto de control:** nada de lo que hay en Keep es algo que tu lista marcó como not shown o not done.

### 7. Entrega (5 minutos)

Abre un pull request contra tu propio `main` con tus tres archivos. En la Academy, envía su URL y escribe la reflexión. Tu conversación con Tomás va con la entrega.

**Punto de control:** el pull request muestra solo tus tres archivos.

### 8. Tus propios 30 días, en privado (opcional, 30 minutos para empezar)

`kb/buddy/templates/` tiene los cuatro archivos en blanco de los que partió Tomás. Cópialos en tu propia base de conocimiento.

1. **Toma tu punto de partida.** Ejecuta el comando de la [ampliación del laboratorio 1](../01-from-chatbot-to-system/lab.md) para los 28 días anteriores a tu plan. Guarda el repositorio, las fechas, la cantidad de PR mergeados y la mediana del tiempo de ciclo. Apunta cómo mediste cualquier otro número que quieras comparar.
2. **Redacta el plan.** En una sesión abierta donde vive tu base de conocimiento, escribe:

   ```text
   Read my baseline notes at <path>. Then read this repository and draft
   kb/30-day-plan.md from kb/buddy/templates/30-day-plan.md. The four weeks
   are: context, verification and guards, parallel tracks, review and economics.
   For each week, list deliverables that can be verified with a command or a
   file, and the risks specific to this repository. Ask me about anything you
   can't find out from the code. Don't invent baseline numbers.
   ```

3. **Prepara los check-ins.** Pon en tu calendario un bloque de 15 minutos que se repita cada semana y busca un compañero de plan. Al final de cada semana, pide a tu agente que verifique los puntos de esa semana de la lista de comprobación final y te enseñe la evidencia, sin arreglar nada.
4. **Cierra el mes** como acabas de cerrar el de Tomás: la misma ventana y el mismo método que tu punto de partida, el retrabajo contado una semana después de que termine la semana 4, y una sesión nueva que lea tu retrospectiva como un revisor escéptico antes que nadie.
5. **Comparte una práctica** con el formulario "Share your practice" descrito en [CONTRIBUTING](../../../CONTRIBUTING.md).

**Punto de control:** cada entregable de tu plan dice cómo verificarlo, y cada fila de tu punto de partida dice cómo se midió.

## Cómo saber que has terminado

- [ ] Mi veredicto sobre la lista cuenta los 17 puntos en cuatro grupos, y cada punto que no está hecho nombra su evidencia.
- [ ] Mi antes y después usa la misma ventana y el mismo método que el punto de partida, y el retrabajo de la semana 4 está contado con su evidencia.
- [ ] Lo que he tomado de Tomás cita el número de mi pregunta.
- [ ] Cada una de sus cinco afirmaciones tiene una decisión con un número y un motivo.
- [ ] Keep, Change y Drop tienen cada uno una cosa con su evidencia, y respondo si debería pasar a ocho sesiones.
- [ ] Mi pull request contiene mis tres archivos, cada uno con menos de 2.500 caracteres.

## Reflexiona

En la Academy, en menos de 600 caracteres: ¿cuál de las afirmaciones de Tomás te habrías creído solo con la retrospectiva, y qué te hizo cambiar de opinión?

## Para ir más allá

Los dos primeros añaden una sección a un cuarto archivo, `kb/buddy/review/extra.md`, y dan mérito. Mantenlo también por debajo de 2.500 caracteres.

- **Haz que un entregable sea verdad.** Elige un punto que hayas marcado como not shown y hazlo en tu propio Shelf, en el mismo pull request: el cambio y la salida guardada que muestra que ahora se cumple ([módulo 3](../03-close-the-loop/README.md)). En `extra.md`, nombra los dos archivos.
- **Una práctica para compartir.** Del mes de Tomás, escribe la práctica que compartirías, en las cuatro partes de la lección: el contexto, qué hizo literalmente, la evidencia marcada como orientativa y qué no funcionó.
- **Repítelo dentro de 30 días.** Sin mérito: la Academy no puede comprobar un mes que no ve. Vuelve a medir tus propios números un mes después de terminar tu plan, cuando ya no lo estés siguiendo. ¿Se mantuvieron?

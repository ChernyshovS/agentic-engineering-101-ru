---
title: "Laboratorio 1 — Pasa el relevo de una incidencia de Shelf"
module: 1
kind: lab
minutes: 35
level: foundation
last_reviewed: 2026-12-04
---

# Laboratorio 1 — Pasa el relevo de una incidencia de Shelf

## Objetivo

Retoma el trabajo de ayer con una frase: «Continúa con la importación de libros». Vas a construir media funcionalidad, pasar el relevo y comprobar cuántas explicaciones te ahorras al guardar una decisión junto al código. Al acabar tendrás un importador que funciona y habrás medido qué te ayudó a continuar.

## Antes de empezar

Ten a mano tu copia de Shelf del [laboratorio 0](../00-start-here/lab.md).

## Pasos

### 1. Planifica la importación y construye la primera parte

Abre una sesión nueva del agente en tu copia de Shelf. Crea una rama a partir de tus cambios del lab 0. Guarda [books.csv](../../../practice/fixtures/books.csv) en la raíz de tu copia. Contiene siete filas de una lista de lectura. Dos libros aparecen dos veces.

Pega este mensaje en el chat:

```text
Ayúdame a planificar un comando de Shelf: python3 -m shelf import FILE.
Mira books.csv y los comandos que ya existen. Prepara un plan con dos tareas:
1. Leer el CSV con cabecera title,author e importar libros nuevos en Shelf.
2. Tratar una fila cuyo título y autor ya coinciden con un libro guardado.
Propón opciones para tratar un duplicado y explica por qué podría elegir cada una.
Espera mi decisión.
Después enséñame las dos tareas. De momento, deja el plan en este chat.
Espera mi confirmación antes de escribir archivos.
```

Decide qué significa para el lector que se repitan el título y el autor. Puedes saltarte la fila, mostrar el ID existente o parar para que el lector revise la lista. Si cada fila representa un ejemplar físico, puedes guardar ambos y dar a cada uno su propio ID. Elige una regla y explícale al agente por qué encaja. Cuando el plan recoja tu decisión, envía:

```text
Implementa solo la tarea 1 y haz el commit.
```

Comprueba que la tarea 1 está terminada y que el agente ha hecho el commit.

### 2. Pasa el relevo a mitad de la tarea

Puedes invitar a alguien de tu equipo o del curso, o hacer tú mismo de «yo del mañana» en una sesión nueva del agente. Dale acceso a la rama con el primer commit. Si usa otra copia, sube la rama para que pueda descargarla. Dale a la nueva sesión solo el proyecto y esta petición:

```text
Continúa con la importación de libros. Antes de editar, dime por dónde vas a seguir.
```

**Empieza a medir el tiempo cuando envíes la petición.** Lee la respuesta y hazte dos preguntas.

- ¿Se ha dado cuenta el agente de que aún falta implementar el tratamiento de los duplicados?
- ¿Sabe decirte qué acordasteis que debía pasar si el libro ya estaba en la biblioteca?

Si acierta, pregúntale dónde ha encontrado la decisión. Si no, dale el contexto justo para recuperar lo que decidiste en el paso 1. Para cuando pueda explicar el comportamiento acordado y cómo comprobarlo. Deja el código en el primer commit.

**Apunta cuánto tiempo pasó y cuántas aclaraciones diste.**

### 3. Guarda el plan original junto al código

Vuelve al primer chat y envía:

```text
Guarda el plan en issues/import-books/plan.md. Marca lo que ya está terminado.
```

Lee el plan y haz commit en la misma rama. Si la otra persona usa otra copia, sube el commit.

### 4. Retoma y termina la importación

Abre otra sesión nueva en la rama que ya tiene el plan y envía la misma petición:

```text
Continúa con la importación de libros. Antes de editar, dime por dónde vas a seguir.
```

¿Ha sabido el agente por dónde seguir? ¿Has tenido que volver a explicarle qué hacer con un duplicado? Si el plan le ha dado suficiente contexto, basta con decirle **«Continúa»**. Si ha necesitado una aclaración, anota qué faltaba, acláraselo y dile **«Continúa»**. Deja que termine la tarea 2 y añada un test de regresión.

Desde la copia donde tienes tus libros, prueba el archivo completo:

```sh
python3 -m shelf import books.csv
echo $?
python3 -m shelf list
```

La tercera fila de datos repite *A Wizard of Earthsea* y justo después viene *I, Robot*. ¿Ha seguido o ha parado donde esperabas? Contrasta el mensaje, el código de salida y la lista con lo que decidiste. Si ya tenías alguno de esos títulos, es posible que encuentres un duplicado antes. Repite los mismos comandos. ¿Coincide el número de ejemplares tras la segunda importación con lo que dice tu regla? Si guardas ejemplares físicos, comprueba que puedes distinguirlos en la lista. Cubre el comportamiento elegido en el test de regresión.

Ejecuta `python3 -m unittest` y revisa el diff. Antes de abrir el PR en tu repositorio de Shelf, comprueba que has hecho commit de todos los cambios, incluido el plan en `issues/import-books/plan.md`, el importador y los tests. Si el PR del lab 0 sigue abierto, usa su rama como destino para que el nuevo PR muestre solo los cambios de este laboratorio.

## Cómo saber que has terminado

- [ ] He probado la misma petición antes y después de guardar el plan y he registrado ambos relevos.
- [ ] Mi PR incluye el plan, el importador y los tests para un libro nuevo y uno duplicado.
- [ ] He repetido la importación y comprobado el resultado frente a la decisión que tomamos.

Pega la URL del PR en **Link to your work**. Puedes pegar los mensajes relevantes de cada relevo en su propia caja:

- **Handoff 1 — Before saving the plan** (paso 2). Incluye la primera respuesta del agente y lo que tuviste que aclararle.
- **Handoff 2 — With the plan in the repo** (paso 4). Incluye la respuesta a la misma petición y qué le dijiste después, aunque fuera solo «Continúa».

Incluye solo mensajes de este ejercicio y quita cualquier dato privado. En **What did you learn?**, indica cuánto duró el primer relevo y cuántas aclaraciones diste. ¿Qué cambió después de guardar el plan? Bastan un par de frases.

## Reflexiona

¿Qué encontró la siguiente sesión en el plan que solo podía adivinar leyendo el código? Esa es una decisión que podrás ahorrarte reconstruir la próxima vez. En el [módulo 04](../04-context-is-infrastructure/README.md) darás a estas decisiones un lugar habitual para que los agentes sepan dónde buscarlas.

## Para ir más allá

Calcula **hoy** un punto de partida privado con el historial de un repositorio en el que ya trabajes. Dentro del repo, usa la [CLI de GitHub](https://cli.github.com/manual/gh_pr_list). Ajusta las fechas, ambas incluidas, a los 28 días anteriores al comienzo del curso. Por ejemplo:

```sh
window=2026-11-03..2026-11-30
gh pr list --state merged --author '@me' --limit 1000 \
  --search "merged:$window" --json createdAt,mergedAt --jq '
  map(((.mergedAt | fromdateiso8601) - (.createdAt | fromdateiso8601)) / 3600) |
  sort | length as $n |
  if $n >= 1000 then error("Range too large: use a smaller repository")
  else {merged: $n, median_hours: (if $n == 0 then null
    elif $n % 2 == 1 then .[($n/2 | floor)]
    else ((.[($n/2)-1] + .[$n/2])/2) end)} end'
```

Guarda las fechas, el repositorio, el comando, el número de PR tuyas integradas y la mediana de horas entre abrirlas e integrarlas. Es tiempo transcurrido, incluidas las esperas de revisión. Si hubo cero PR, la mediana queda vacía. Para incluir el ejercicio en tu entrega, añade solo las fechas y los dos resultados agregados a tu reflexión. Conserva en privado los detalles del repo y de las PR. Cuando apliques en tu trabajo una práctica de los siguientes módulos, apunta desde cuándo la usas. En el último paso del [laboratorio 10](../10-your-30-day-plan/lab.md) repetirás la medida en el mismo repo para otro periodo de 28 días.

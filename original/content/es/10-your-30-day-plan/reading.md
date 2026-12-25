---
title: "Tu plan de 30 días · Lectura"
kind: reading
last_reviewed: 2026-12-01
---

# Módulo 10 · Tu plan de 30 días

<!-- Versión escrita del módulo para Agentic Engineer Academy. Sus partes salen de la lección y del lab, no de los vídeos. Formato: docs/reading-format.md. -->

## Parte 1 · Una capa cada vez

<!-- minutes: 3 -->

> La práctica solo se queda si la construyes en tu propio código, una capa por semana, y la mides contra tu punto de partida.

### El lunes después del taller

Imagina el segundo día de un taller: llevas cuatro sesiones en paralelo en un proyecto de práctica pequeño, con tests rápidos, issues limpias y nada en juego. El lunes abres tu repositorio real. Los tests tardan 25 minutos y dos de ellos fallan a veces. No hay AGENTS.md. El backlog está lleno de tickets escritos para gente que ya conocía el contexto. El miércoles has vuelto a una ventana y un prompt.

No es un problema de motivación. La práctica tiene capas, y una capa que falta deshace las que se construyen encima:

- **Sesiones en paralelo sin verificación** te dan basura en paralelo, y la revisas toda.
- **Verificación sin contexto** significa que cada sesión vuelve a aprender el proyecto, y tú se lo vuelves a explicar cada vez.
- **Bucles de revisión sin forma de medir el coste** pueden dar veinte vueltas sobre un pull request (PR) antes de que nadie pregunte cuánto cuesta (módulo 07).

Así que el plan construye las capas en orden, en tu código real, y mide el efecto.

### Cuatro semanas, cuatro capas

Cada semana construye una capa, y cada capa es un módulo que ya conoces:

- **Semana 1 · Contexto:** módulo 04.
- **Semana 2 · Verificación:** módulos 02 y 03.
- **Semana 3 · Pistas en paralelo:** módulos 05 y 06.
- **Semana 4 · Revisión y economía:** módulos 07 y 08.

El módulo 09 no tiene semana propia. Aplica sus reglas de seguridad antes de la semana 3, cuando tus agentes empiezan a trabajar con más autonomía: ningún modo que se salte los permisos fuera de un sandbox (módulo 03), y ninguna automatización del equipo con un token personal.

### Por qué el contexto va primero

El curso enseña la verificación antes que el contexto, pero en tu propio código el plan empieza por el contexto. Los dos se encuentran en un mismo archivo: AGENTS.md es donde escribes cómo comprueba el agente su trabajo, con los comandos que compilan el proyecto, pasan el linter y ejecutan los tests. La semana 1 hace que cualquier sesión encuentre cómo verificar. La semana 2 hace que ninguna sesión pueda saltárselo.

### Ideas clave

- Una capa que te saltas vuelve como retrabajo.

## Parte 2 · Cuatro semanas en tu propio código

<!-- minutes: 6 -->

> Cada semana tiene un objetivo, entregables que otra persona puede comprobar y las cifras que vas a medir.

### Antes del día 1

Cuatro cosas que preparar antes de la primera semana:

- **Tu punto de partida.** Las cifras que apuntaste en el lab 1 (módulo 01), como PR mergeados, tiempo de ciclo, tus minutos por PR, coste por PR mergeado y retrabajo. Si no las tienes, mide una semana laborable normal antes de empezar. Sin punto de partida, la semana 4 es una opinión.
- **Un repositorio** en el que trabajes todos los días durante el mes. Para las primeras semanas, elige uno donde un PR malo sea una molestia, no un incidente.
- **Tiempo.** Unos 30 minutos al día de práctica deliberada además de tu trabajo normal, y 15 minutos a la semana para el check-in (parte 3). Si puedes, busca a alguien que siga el mismo plan.
- **Un fichero del plan** que tu agente pueda leer, como kb/30-day-plan.md en tu base de conocimiento. Para cada semana guarda el objetivo, entregables que puedas verificar con un comando o un fichero, las cifras que vas a medir y los riesgos de este repositorio: tests lentos o inestables, documentación que falta, bases de datos compartidas, puertos.

### Semana 1 · Contexto

Al final de la semana 1, una sesión nueva responde bien a "¿en qué estamos trabajando y por qué?", sin que se lo expliques.

- **Construye:** pide al agente un AGENTS.md corto a partir del código y del README, con los comandos para compilar, pasar el linter y ejecutar los tests. Empieza ACTIVE.md y un registro de decisión por cada decisión real. Termina cada sesión con "actualiza la base de conocimiento y haz commit", y di "recuerda esto" cuando corrijas lo mismo dos veces (módulo 04).
- **Entrega:** AGENTS.md, ACTIVE.md, al menos tres registros de decisión y una nota que compare la respuesta de una sesión nueva antes y después.
- **Mide:** cuántas veces al día vuelves a explicar el contexto a un agente. Basta con una cuenta de palotes.

### Semana 2 · Verificación

Al final de la semana 2, el agente comprueba su propio trabajo en tu código real, y no puede terminar mientras fallen las comprobaciones.

- **Construye:** acuerda con el agente un comando de verificación que pase el linter, las comprobaciones de tipos y los tests relevantes, y escríbelo en AGENTS.md. Si los tests son lentos o inestables, arregla eso primero: un subconjunto rápido para el trabajo diario, y los tests inestables se repiten solos antes de darlos por fallidos. Después añade una guarda, como un hook que no deje terminar una sesión mientras ese comando falle, y configura los niveles de permisos (módulo 03). Cada regla que se incumple dos veces se convierte en una comprobación.
- **Entrega:** el comando de verificación, una guarda que hayas visto bloquear una sesión, tu configuración de permisos y un fixture de test que varíe como varían los datos de producción.
- **Mide:** el porcentaje de PR del agente que pasan el CI a la primera, y las correcciones por tarea, en un registro de correcciones como el del lab 2.
- **Vigila:** que el agente debilite un test para ponerlo en verde. Arregla el cambio, no la comprobación.

### Semana 3 · Pistas en paralelo

Al final de la semana 3, llevas varias pistas reales a la vez y mantienes su calidad. La meta es cinco o más sesiones en paralelo al menos dos días.

- **Sube poco a poco:** dos sesiones los días 1 y 2, tres o cuatro el día 3, cinco o más los días 4 y 5. Sube solo mientras se mantengan las señales del módulo 06. Si no se mantienen, quédate en el nivel al que llegaste, arregla lo que muestran las señales y apunta ese nivel.
- **Construye:** divide primero, en pistas con un prompt de arranque cada una (módulo 05). Da a cada pista su propio worktree, su propia fila en ACTIVE.md y, si tu proyecto los necesita, sus propios puertos y base de datos (módulo 06). Termina cada día limpio: commit, push y elimina los worktrees de las pistas terminadas.
- **Entrega:** una receta de worktrees en AGENTS.md, una plantilla de prompt de arranque, los ID de sesión de tus dos días con más trabajo y un git worktree list que solo muestre pistas vivas.
- **Mide:** el máximo de sesiones en paralelo, los PR mergeados en la semana y el tiempo esperando a un agente.
- **Vigila:** lanzar más de lo que puedes revisar. Cuando los PR que esperan tu revisión superan a las sesiones en marcha, estás produciendo cola, no resultados. Deja de lanzar y revisa.

Cinco sesiones es una meta de práctica, no una cuota. Simon Willison, un desarrollador que escribe sobre trabajar con agentes, señala un límite claro: "Solo puedo concentrarme en revisar y llevar a buen puerto un cambio importante a la vez" (traducción propia). Si tu capacidad de revisión llega a tres sesiones, tres pistas bien revisadas valen más que seis sin revisar.

### Semana 4 · Revisión y economía

Al final de la semana 4, cada PR tiene una revisión independiente de un agente, y sabes cuánto te cuesta un PR mergeado.

- **Construye:** empieza cada PR con una declaración de intención. Revísalo en una sesión nueva, y con un segundo modelo o proveedor cuando lo tengas. Apunta un veredicto para cada hallazgo en un registro de triaje, y responde a cada hilo (módulo 07). Calcula tu coste por PR mergeado de la semana y encuentra tus tres mayores fugas de tokens (módulo 08).
- **Entrega:** registros de triaje en al menos tres PR, tu coste por PR mergeado y un cambio para cada una de tus tres mayores fugas.
- **Mide:** coste por PR mergeado, rondas de revisión por PR y tus minutos por PR.

### Ideas clave

- Lo que puedes revisar marca tu techo, no cuántas sesiones puedes abrir.

## Parte 3 · El check-in semanal

<!-- minutes: 2 -->

> Quince minutos a la semana mantienen el plan honesto.

### Quince minutos, el mismo día

Una vez a la semana, el mismo día, solo o con tu compañero de plan, rellenas un fichero: kb/checkins/week-1.md, luego week-2.md, y así. Usa estos encabezados:

- **El objetivo de la semana** y sus entregables, cada uno enlazado a un fichero, un commit o un PR.
- **Las cifras,** tomadas igual que tu punto de partida: máximo de sesiones en paralelo, PR mergeados, tiempo esperando a los agentes, uso del plan o tokens, y la cifra propia de la semana.
- **Qué funcionó y qué dolió.**
- **Qué promoviste:** correcciones que se convirtieron en una entrada de memoria, una regla, una skill o una guarda (módulo 04).
- **Un cambio para la semana que viene,** y en qué estás bloqueado.

### Quién rellena qué

Deja que el agente rellene las cifras desde fuentes a las que llega, como tu lista de PR mergeados desde la línea de comandos de GitHub. Lo que funcionó, lo que dolió y lo que vas a cambiar lo escribes tú. Esa es la parte que forma el criterio.

### Cuando el plan se tuerce

Todos los planes se tuercen. Tres casos habituales:

- **El repositorio no tiene tests que sirvan.** La semana 2 pasa a ser las semanas 2 y 3. No saltes al trabajo en paralelo: sesiones en paralelo sobre código que nadie puede verificar multiplican el retrabajo.
- **Herramientas o políticas te bloquean en el trabajo.** Apunta qué está bloqueado y haz esa semana en el proyecto de práctica, para que la habilidad siga creciendo.
- **Estás agotado.** Mantén la hora de parar del módulo 06 y protege tu sueño.

### Ideas clave

- Escribe tú las líneas de criterio, cada semana.

## Parte 4 · Comparar y cerrar

<!-- minutes: 5 -->

> Al final del mes, mide exactamente igual que al principio.

### Mismas métricas, mismo método, misma duración

Al final de la semana 4, vuelve a tomar las cifras de tu punto de partida: las mismas métricas, medidas de la misma forma, durante el mismo tiempo, una semana laborable. Comprueba el retrabajo una semana después, cuando cada PR haya tenido sus 7 días.

Ponlas en una tabla con una fila por métrica y seis columnas: la métrica, el punto de partida, la semana 4, el cambio, la fuente de la cifra y los factores de confusión, es decir, cualquier otra cosa que haya podido moverla.

Un tiempo distinto u otra forma de contar pueden producir un cambio por sí solos, y la gente se equivoca al juzgar su propia velocidad con IA (módulo 01). Un método constante es la única protección que tienes.

### Lee tus propias cifras con honradez

Cuatro reglas:

- **Son orientativas, no una referencia.** Tu trabajo de la semana 4 no es tu trabajo del punto de partida. Las vacaciones, las guardias y la mezcla de tareas mueven las cifras. Apunta los factores de confusión.
- **Cuidado con la sustitución de tareas.** METR, un grupo de investigación que estudia la IA y a los desarrolladores, encontró que la gente se desplaza hacia las tareas que la IA abarató, así que las mejoras por tarea exageran el valor. Pregúntate si los PR que mergeaste eran los que importaban.
- **Contar PR no es valor.** Junto a la tabla, escribe una frase por cada PR importante sobre qué cambió para los usuarios o para el equipo.
- **Una cifra peor es algo de lo que aprender, no un fracaso.** El coste por PR suele subir antes de bajar, mientras aprendes adónde van los tokens.

### Que el agente rellene la tabla, no las conclusiones

La diferencia se ve en un solo prompt.

```prompt-weak
¿Qué tal me fue el mes?
```

```prompt-strong
Lee kb/30-day-plan.md, mis notas del punto de partida y los cuatro ficheros de kb/checkins/. Rellena la tabla de antes y después del plan. Saca cada cifra de una fuente que me puedas enseñar (un fichero, o la salida de un comando como gh pr list --state merged --author "@me"). Deja la celda vacía si no hay fuente. No estimes. Después enumera los tres mayores factores de confusión que veas. No escribas conclusiones: esas las escribo yo.
```

El prompt mejor mantiene al agente en la parte que hace bien:

- **Cada cifra llega con una fuente** que puedes comprobar.
- **Una celda vacía es mejor que una suposición.**

### Comparte una práctica

Al final del mes, comparte una cosa que hayas aprendido: un prompt, un hook, una skill, un fallo o una cifra de antes y después. El repositorio del curso tiene un formulario de issue "Share your practice" para eso. Un buen envío incluye:

- **Contexto:** el tipo de repositorio, el tamaño del equipo y qué agentes.
- **Qué hiciste:** el prompt, la regla o la guarda, palabra por palabra.
- **Pruebas:** cifras de antes y después, marcadas como orientativas.
- **Qué no funcionó,** o dónde deja de aplicarse.

Quita nombres de clientes, secretos, URL internas y cualquier cosa que tu empresa no publicaría.

### Qué pide el lab 10

El lab 10 cierra los 30 días de otra persona antes de que empieces los tuyos. Tomás, del equipo de Shelf, siguió este plan del 16 de noviembre al 13 de diciembre de 2026. Mañana le enseña su retrospectiva a Lena y le pide pasar de seis sesiones en paralelo a ocho. Tú eres su compañero de plan y te ha pedido que la leas antes. Su plan, sus check-ins, su evidencia y su retrospectiva vienen en un paquete de datos. Lo que no dejó escrito lo sabe él: está en un chat en la página del lab, y tu agente no puede preguntarle.

- **Lee la retrospectiva y el plan,** y di en qué número se apoya cada una de sus cinco afirmaciones. Partes 1 y 4.
- **Comprueba los 17 entregables con su evidencia:** hecho, no demostrado, no hecho o abandonado con un motivo. Partes 2 y 3.
- **Rehaz el antes y después** con las mismas métricas, el mismo método y la misma ventana, y cuenta el retrabajo de la semana 4 con un PR posterior como evidencia. Parte 4.
- **Pregunta a Tomás** lo que los archivos no te pueden decir, y cita cada respuesta. Parte 4.
- **Decide sobre las cinco afirmaciones:** se sostiene, no se sostiene o no se puede saber, cada una con un número y un motivo. Parte 4.
- **Dile qué mantener, cambiar y abandonar,** responde si debería pasar a ocho sesiones y dale un compromiso para los próximos 30 días, con un entregable y una métrica. Partes 3 y 4.
- **Entrega un pull request** con tus tres archivos de revisión.

Está hecho cuando tu veredicto sobre la lista cuenta los 17 puntos, tu antes y después usa la ventana y el método del punto de partida, lo que has tomado de Tomás cita tu pregunta, cada afirmación tiene una decisión, y Keep, Change y Drop tienen cada uno una cosa con su evidencia. Los números de Tomás son inventados, así que pueden ser públicos.

El último paso del lab empieza tus propios 30 días en tu propio código, en privado, con las plantillas de las que partió Tomás: el plan, el check-in semanal, la lista de comprobación final y la retrospectiva. Si todavía no puedes usar código real, comprime el plan en cuatro ratos de una a dos horas en el proyecto de práctica, uno por capa: la capa de contexto del módulo 4, el lab 3, el lab 6 y, por último, los labs 7 y 8 juntos. Las cifras serán mínimas, pero el hábito es el mismo.

### Ideas clave

- Compara lo comparable, y apunta todo lo demás que cambió.
- Termina pasando una práctica a otros.

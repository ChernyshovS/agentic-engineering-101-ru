---
title: "Sesiones en paralelo · Lectura"
kind: reading
last_reviewed: 2026-12-01
---

# Módulo 06 · Sesiones en paralelo

<!-- Versión escrita del módulo para Agentic Engineer Academy. Sus partes salen de la lección y del lab, no de los vídeos. Formato: docs/reading-format.md. -->

## Parte 1 · La atención es el límite

<!-- minutes: 3 -->

> Llevar muchos agentes es un problema de atención antes que de herramientas.

### Demasiado rápidos y demasiado lentos

Le das a un agente una issue bien especificada. Lee código, hace una pregunta, ejecuta los tests. Cuando la pull request (PR) está lista, has pasado 40 minutos mirando a medias una sesión, y te sientes menos productivo que cuando escribías el código tú.

DHH, el creador de Ruby on Rails, describe exactamente esto: los agentes "son a la vez demasiado rápidos y demasiado lentos" (traducción propia). Demasiado lentos para mantenerte en flujo mientras esperas. Demasiado rápidos para escribir el código a su lado.

La salida no es un agente más rápido. Es tener otra decisión lista cuando una sesión se queda callada. Con varias sesiones en marcha, dice DHH, puedes sentirte en flujo "porque estás haciendo trabajo de programación todo el rato, en el sentido de que estás tomando decisiones" (traducción propia).

### Qué llevar en paralelo

Las sesiones en paralelo no te hacen revisar más rápido. Simon Willison, un desarrollador que escribe sobre agentes de código, "solo puede concentrarse en revisar e integrar un cambio importante a la vez" (traducción propia). Así que da esa atención a una pista, y lleva a su lado solo trabajo que no compita por ella:

- **Una pista principal:** el cambio que vas a revisar con cuidado hoy. Se lleva tu atención primero.
- **Pistas satélite:** bien especificadas, verificables, con poco radio de impacto (módulo 05). Cada una necesita unos minutos de decisiones.
- **Trabajo de fondo:** investigación, explicar partes del código, mantener la base de conocimiento, revisar otros PR. No acaba en un merge, así que no suma a tu cola de revisión.

### El techo

Cuántas sesiones puedes llevar depende de cuántas decisiones por hora puedes tomar bien, no de tu máquina ni de tu suscripción. Más allá de ese número, las sesiones de más solo amontonan PR esperándote. Eso no es rendimiento.

Las sesiones en paralelo multiplican tu descomposición, tu verificación y tu revisión. Si esas flojean, el número correcto es un agente.

### Ideas clave

- Una pista principal, más satélites y trabajo de fondo que no compiten por tu revisión.
- Añade sesiones solo al ritmo al que puedes tomar decisiones.

## Parte 2 · Aislar los archivos

<!-- minutes: 4 -->

> Todo montaje en paralelo tiene que responder a una pregunta: ¿qué impide que la sesión A rompa la sesión B?

### Tres formas de aislar las pistas

Hay tres respuestas habituales:

- **Un worktree por pista.** Un worktree es un directorio de trabajo extra del mismo repositorio, con su propia rama y sus propios archivos. Cada sesión tiene uno. Las ediciones no pueden chocar, y los conflictos solo aparecen al fusionar las ramas.
- **Una carpeta, commits atómicos.** Todas las sesiones comparten una carpeta, y cada agente hace commit solo de los archivos que cambió en cuanto termina una unidad de trabajo. Peter Steinberger, un ingeniero que lleva varios agentes en un proyecto que construye casi solo, trabaja así, en parte para tener un único servidor de desarrollo donde prueba varios cambios a la vez. Él mismo dice que en un equipo más grande no funciona.
- **Agentes en la nube o en segundo plano.** Cada tarea corre en su propia máquina remota, que clona el repositorio y termina con un diff o un PR. En tu portátil no corre nada.

| | Worktree por pista | Una carpeta | Agentes en la nube |
|---|---|---|---|
| | Para código que vas a revisar y fusionar. | Para trabajo en solitario y documentos. | Para tareas bien especificadas. |
| Cuándo salen los conflictos | Al fusionar | Todo el rato, por sorpresa | Al fusionar |
| Servidores de desarrollo y datos | Uno por worktree | Uno para todos | Dentro de cada entorno |
| Probar cambios juntos | Tras fusionar o cambiar de rama | Natural | Tras fusionar |
| Disco y memoria | Multiplicados | Una copia | Fuera de tu máquina |
| Encaje en equipo | Bueno | Malo más allá de una persona | Bueno |

En The Agile Monkeys, la empresa detrás de este curso, usamos las tres para distintos tipos de trabajo. Trabajamos en equipo y revisamos cada PR, así que el código va en worktrees. La base de conocimiento funciona distinto: las sesiones de planificación comparten una carpeta porque cada una escribe sus propios documentos (módulo 04). Los agentes en la nube se llevan las tareas completamente especificadas que no necesitan nuestro entorno local.

### Una receta de worktrees que no muerde

Los comandos son sencillos. Las trampas están en los detalles:

- **Parte de un main recién actualizado.** Haz fetch primero y crea el worktree en una rama nueva desde origin/main. Un worktree creado desde un main local desactualizado empieza con código viejo y garantiza conflictos después.
- **Crea la rama sin upstream.** El upstream es la rama remota con la que tu rama se compara y a la que hace push. Sin eso, git pone origin/main como upstream. git status dice entonces "up to date with origin/main", lo que confunde a personas y agentes, y un push sin más se niega. Sin upstream, el primer push pone el correcto.
- **Prepara cada worktree.** Un worktree nuevo solo tiene los archivos que están en git. Instala las dependencias y copia a propósito la configuración local, como .env.

### Limpia cuando se fusiona el PR

Confirma que el PR se fusionó, y después borra el worktree, borra su rama y limpia el registro de los worktrees borrados a mano. Dos negativas que te vas a encontrar:

- **Git no borra un worktree con cambios.** No lo fuerces por reflejo. Esa negativa puede estar protegiendo la única copia de algún trabajo.
- **Git normalmente no borra la rama tras un squash merge.** El squash puso el PR entero en main como un commit nuevo, así que los commits de la rama no están ahí. Cuando el PR aparece como fusionado, forzar el borrado es seguro.

En The Agile Monkeys hemos encontrado decenas de worktrees olvidados en un solo repositorio, dejados por sesiones que terminaron antes de que se fusionaran sus PR. Haz limpieza una vez por semana.

### Ideas clave

- El código va en worktrees. Una carpeta compartida solo donde las tareas de verdad no chocan.
- Crea los worktrees desde un origin/main recién actualizado y sin upstream, prepáralos y bórralos cuando se fusione el PR.

## Parte 3 · Aislar el resto de la máquina

<!-- minutes: 3 -->

> Los worktrees aíslan archivos, pero tus pistas siguen compartiendo una máquina. La mayoría de los fallos "intermitentes" del trabajo en paralelo son dos pistas peleándose por el mismo puerto, la misma base de datos o la memoria.

### Cuatro recursos compartidos

- **Puertos.** Dos servidores de desarrollo no pueden escuchar los dos en el puerto 3000. Da a cada worktree un puerto derivado del nombre de su rama, para que la misma pista tenga siempre el mismo puerto. Dos ramas pueden coincidir igualmente, así que muestra el puerto y deja que el servidor falle a lo grande si está ocupado.
- **Bases de datos y archivos de datos.** Dos ramas con migraciones distintas no pueden compartir una base de datos, y las filas que deja una pista hacen fallar los tests de otra. Usa una base de datos por rama, con su nombre, y deja que los tests creen la suya. En Shelf, el proyecto de práctica, la base de datos es un archivo JSON, y poner la variable SHELF_PATH en un archivo distinto en cada worktree separa sus datos.
- **Callbacks.** Los proveedores de inicio de sesión y los webhooks llaman de vuelta a URL que registras de antemano, y la mayoría no te deja registrar una por rama. Una opción: un servidor de desarrollo compartido para los flujos que los necesitan.
- **Memoria.** Cada entorno local completo (base de datos, servidor de la app, workers) gasta memoria. En nuestros portátiles se acaba con unos cinco o seis entornos completos, una cifra orientativa que depende mucho del entorno.

### Para solo lo que arrancaste

Un agente que "limpia" contenedores, o que mata lo que ocupa un puerto, puede tumbar la base de datos de otra pista en mitad de sus tests. Sea cual sea tu entorno, dile a cada sesión: para solo lo que arrancaste tú.

```prompt-weak
Los tests fallan porque el puerto 5432 está ocupado. Arréglalo.
```

```prompt-strong
Los tests fallan porque el puerto 5432 está ocupado. No pares ni mates nada: otras pistas tienen sus propias bases de datos en esta máquina. Averigua qué proceso ocupa el puerto y si lo arrancó este worktree. Si no, configura el entorno de este worktree para que use su propio puerto y su propio nombre de base de datos, y vuelve a ejecutar los tests.
```

El prompt mejor mantiene al agente dentro de su pista:

- **Descarta el atajo:** no se para ni se mata nada.
- **Dice por qué:** otras pistas comparten la máquina.
- **Señala el arreglo:** el puerto y la base de datos propios de este worktree.

### Un fallo con carga no es una regresión

Cuando un test se pasa de tiempo mientras corren cinco entornos, vuelve a ejecutarlo solo antes de nada. Si pasa solo, la máquina estaba sobrecargada: no es una regresión, ni un motivo para subir el tiempo límite. Si falla solo, es un fallo de verdad.

### Ideas clave

- Da a cada pista sus propios puertos y datos.
- Que ninguna sesión pare lo que no arrancó.
- Repite un fallo a solas antes de llamarlo regresión.

## Parte 4 · Llevar muchas sesiones

<!-- minutes: 4 -->

> Con varias sesiones, tu trabajo es tomar sus decisiones en el orden correcto.

### Principios que se mantienen

Las herramientas cambian cada pocos meses. Estos principios no:

- **Una sesión, una pista.**
- **Pon a cada sesión el nombre de su pista:** "c1-tags", no "claude (3)".
- **Ordena las sesiones por prioridad,** agrupadas por pista, con la pista principal arriba.
- **Atiende las notificaciones por turnos (round-robin), empezando por arriba.** Cuando una sesión termina o necesita una decisión, te avisa. Acaba la decisión que estás tomando y ve a la sesión en espera con más prioridad, no a la última que ha sonado.
- **Ten una terminal normal junto a cada agente,** para ejecutar tú los tests, mirar git status y leer un diff. También evita que escribas en la ventana equivocada: Steinberger le escribió una vez al proyecto equivocado, y el agente pasó unos 20 minutos intentando averiguar qué quería decir.
- **Guarda los ID de sesión.** Los agentes guardan las sesiones y pueden reanudarlas. Apunta cada ID junto a su pista: tras un reinicio, es como recuperas qué sesión estaba haciendo qué.

### Las notificaciones, como una cola

Quienes lo practican no se ponen de acuerdo con las notificaciones. DHH usa una terminal que suena cuando un agente está listo para una decisión. Mitchell Hashimoto, un ingeniero que lleva un solo agente a propósito, dice que las desactives: "Cambiar de contexto es muy caro" (traducción propia).

Con uno o dos agentes, las notificaciones sobre todo interrumpen. Con cinco o más y sin notificaciones, acabas mirando ventana por ventana, que es peor. Lo que hacemos: notificaciones activadas, tratadas como una cola, no como una interrupción. Cuando necesitamos concentración profunda, como leer un modelo de datos línea a línea, las silenciamos y dejamos que la cola espere.

### Subagente o ventana aparte

Parte del trabajo en paralelo no necesita una ventana propia. Un subagente es un trabajador que una sesión lanza para una tarea lateral.

| | Subagente | Ventana aparte |
|---|---|---|
| | Trabaja en su propio contexto, devuelve un resumen. | Una sesión propia, en tu pantalla. |
| Tu contexto principal | Sigue siendo pequeño | Intacto, pero conectas las sesiones en tu cabeza |
| Qué ves | El resultado | Cada paso |
| Reconducirlo a mitad | Difícil | Fácil |
| Bueno para | Trabajo acotado y verificable | Trabajo que quizá reconduzcas, revisiones que quieres ver |

Usamos las dos a propósito. La sesión donde planificamos lanza la implementación como subagente en un worktree. La revisión se hace en una ventana aparte y nueva, porque es la que queremos ver, y porque un revisor que arrastra el razonamiento de la implementación tiende a darle la razón (módulo 07).

### Un orquestador para cada plan

Cuando un plan tiene muchas piezas, dale al plan su propia sesión. Llámala orquestador, director o planificador: su trabajo es el plan, no el código. Guarda el objetivo, las decisiones y el estado de cada pieza, y lanza una sesión enfocada por pieza, con un prompt de arranque que lleva solo lo que esa pieza necesita (módulo 05). Hablas sobre todo con el orquestador, y abres la sesión de una pieza cuando quieres reconducirla. Si trabajas en varias épicas o proyectos, lleva un orquestador para cada uno.

No es un enjambre. Algunas herramientas llevan muchos agentes por ti, bajo un agente líder o desde un script. Eso encaja con trabajo masivo con una comprobación clara, como una migración en cientos de archivos. El orquestador es para cuando quieres controlar cada pieza tú.

Convenciones que lo hacen funcionar:

- **Relevo en vez de desbordarse.** Cuando el contexto de una sesión se llena, el orquestador escribe un paquete de traspaso (módulo 05), arranca desde él una versión nueva de la sesión, como landing-builder-v3 en lugar de landing-builder-v2, y retira la vieja.
- **Las sesiones se coordinan con archivos, no a través de ti.** Planes, decisiones y estados van a la base de conocimiento, para que cada sesión pueda leer lo que hicieron las demás.

### Ideas clave

- Una sesión por pista, con nombre y ordenadas por prioridad.
- Las notificaciones son una cola, atendida desde arriba.
- Subagentes para el trabajo acotado, ventanas para lo que vas a reconducir o quieres ver.
- Un orquestador guarda un plan grande y abre una sesión por pieza, que puedes reconducir. Deja los enjambres para el trabajo masivo con una comprobación clara.

## Parte 5 · Crecer sin quemarse

<!-- minutes: 5 -->

> Añade sesiones por escalones, solo cuando las señales digan que estás listo. Empieza y acaba limpia cada sesión, y lleva un ritmo que puedas mantener.

### Escala por escalones

No saltes de un agente a veinte. Cada escalón depende de que el anterior se haya vuelto rutina.

#### 2 sesiones · Una pista principal y un satélite

Sube cuando casi nunca estás parado esperando y el satélite termina sin que tengas que rescatarlo, con sus tests como bucle de feedback (módulo 03). Baja cuando te quedas mirando la salida de una sesión en vez de cambiar.

#### 5 sesiones · Pistas planificadas

Los prompts de arranque funcionan en frío, y los worktrees, puertos y datos van con script. Sube cuando los conflictos son raros y previstos, la cola de revisión no crece de un día para otro, y ACTIVE.md, el archivo de la base de conocimiento con una fila por pista (módulo 04), te dice en diez segundos qué hace cada sesión. Baja cuando los PR te esperan más de un día, o escribes en la ventana equivocada.

#### 10 sesiones · Agentes que revisan agentes

Los agentes revisan primero (módulo 07), las notificaciones se atienden por turnos, cada rama tiene su propio entorno y la limpieza es un hábito. Sube cuando tus minutos por PR fusionado bajan mientras el retrabajo se mantiene. Baja cuando apruebas planes sin leerlos, o el retrabajo sube.

#### 20+ sesiones · La mayoría no escribe código

Revisiones, triaje, investigación y mantenimiento de la base de conocimiento, con agentes en la nube para el trabajo especificado. Los límites de uso se vuelven una cuestión de presupuesto (módulo 08). No hay siguiente escalón, y la mayoría de ingenieros no necesita este.

### Higiene de sesión

Con varias sesiones en un mismo repositorio, la higiene es cuestión de que todo esté bien, no de orden. Una línea desactualizada en la base de conocimiento la lee la siguiente sesión como verdad actual. Una carpeta compartida sucia hace que el diff de la siguiente sesión mienta.

- **Al empezar:** haz fetch y mira git status, lista los worktrees, comprueba para qué pista es esta sesión, entra en el worktree de esa pista y ponle nombre a la sesión.
- **Al acabar:** los tests pasan, o el paquete de traspaso dice exactamente qué no pasa. Todo tiene commit y push, con un PR abierto o un paquete de traspaso escrito. La fila de la pista en ACTIVE.md está reescrita. git status está limpio.

Pide al agente que haga la lista de fin de sesión. Mejor aún, convierte las comprobaciones importantes en un hook, como uno que no deja terminar una sesión con cambios sin commit en la base de conocimiento (módulo 03).

### Un ritmo que puedas mantener

Llevar muchos agentes cansa más que escribir código, no menos. A Willison le parece "sorprendentemente eficaz, aunque agotador mentalmente" (traducción propia). Cuando le preguntaron si podía mantener su ritmo, DHH respondió: "Esto no es sostenible en absoluto" (traducción propia).

Hay además una tentación. Cada prompt es una pequeña apuesta con un premio rápido e impredecible, y siempre hay una sesión más que podrías lanzar. Steinberger escribió abiertamente sobre su "adicción a la tragaperras" (traducción propia). Viene con el trabajo, así que planifica para ella:

- **Una hora de parar, y silencio después.** Deja el trabajo de mañana en issues y prompts de arranque, y desactiva las notificaciones de los agentes fuera del horario de trabajo.
- **Nada de tareas largas solo para "aprovechar la noche".** El trabajo desatendido debería ser trabajo que no te necesite al terminar: investigación, revisiones, tareas especificadas y de poco riesgo.
- **Protege tu sueño.** Tu criterio es el recurso escaso aquí, y revisar cansado es como se fusiona código malo.
- **Vigila tus horas, no solo tus PR.** Si tus sesiones y tus horas crecen juntas, no has escalado. Solo has trabajado más.

### Qué pide el lab 6

El lab 6 ejecuta a la vez las tres pistas que planificaste en el lab 5: la pista A (S4 y S5, una después de la otra), C1 y C2. Cada pista tiene su propio worktree, su archivo de datos y su vista previa, y una comprobación antes de su PR. Las dos escriben en un registro de ejecución compartido, que entregas con un breve informe de cómo corrieron las pistas. Lena, que lidera Shelf esta semana, está en un chat en la página del lab: lo que las issues y los arranques dejan abierto lo resuelves con ella, porque tus sesiones no pueden.

- **Escribe el orden de fusión arriba de tus notas,** y pon las sesiones en pantalla en ese orden, con la pista que se fusiona primero arriba. Parte 4.
- **Crea tres worktrees** desde un origin/main recién actualizado y sin upstream. Parte 2.
- **Arranca los datos y la vista previa de cada pista,** y consigue que las tres comprobaciones pasen con las tres vistas previas en marcha. Una comprobación que falla antes de que cambies código tiene que ver con lo que comparten las pistas, no con el código. Parte 3.
- **Lanza tres sesiones con nombre** con sus prompts de arranque. Cada una dice primero qué va a hacer y qué archivos va a tocar, y espera tu OK. Parte 4.
- **Haz la ronda por turnos.** No mires a las sesiones trabajar. Cuando una sesión necesite algo que la issue no resuelve, pregúntaselo a Lena, díselo a la sesión y escribe la respuesta en el archivo de arranque de esa pista. Parte 4.
- **Fusiona en el orden planificado,** después de preguntar a Lena si el plan sigue en pie. Cuando se fusione la primera de C1 y C2, díselo a la otra sesión y mira si se adapta sola. El módulo 05 explica el conflicto.
- **Comprueba main, detén tus vistas previas y limpia** los worktrees cuyos PR se fusionaron. Parte 2.
- **Entrega un PR de registro:** el registro de ejecución tal como se escribió, una sección "cómo corrió" y los cambios en tus arranques.

Está hecho cuando las pistas se han fusionado en el orden planificado, los tests y la comprobación de compatibilidad pasan en main, el registro de ejecución muestra las tres vistas previas en marcha a la vez, cada una en su propia rama, puerto y datos, y cada respuesta que una sesión necesitó está en su archivo de arranque.

### Ideas clave

- Baja un escalón cuando las señales te avisen.
- Empieza y acaba limpia cada sesión.
- Protege tu criterio con una hora de parar y con sueño.

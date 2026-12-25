---
title: "El contexto es infraestructura · Lectura"
kind: reading
last_reviewed: 2026-12-01
---

# Módulo 04 · El contexto es infraestructura

<!-- Versión escrita del módulo para Agentic Engineer Academy. Sus partes salen de la lección y del lab, no de los vídeos. Formato: docs/reading-format.md. -->

## Parte 1 · Cada sesión empieza de cero

<!-- minutes: 3 -->

> Cada sesión empieza sin saber nada de tu proyecto. Los prompts más largos no lo arreglan. Lo arregla un contexto construido como infraestructura: escrito, guardado en git, compartido y mantenido.

### Lunes por la mañana

Hay tres trabajos en marcha. Abres una sesión nueva y escribes "sigue con lo de la exportación". El agente lee el código, encuentra una rama a medias y propone el diseño que rechazaste el jueves. El rechazo vivía en una ventana de chat que cerraste. Pasas veinte minutos explicándolo otra vez.

Con un agente, es molesto. Con diez sesiones en paralelo, que enseña el módulo 06, es el límite de hasta dónde puedes llegar. Se arregla como cualquier trabajo manual repetido: construyendo infraestructura.

### Poco, no todo

El objetivo no es darle todo al agente. El contexto cuesta tokens, y cuesta la atención del modelo.

> El conjunto más pequeño posible de tokens con mucha señal que maximice la probabilidad del resultado que quieres (traducción propia).
>
> Anthropic, la empresa detrás de Claude, al describir el objetivo de la ingeniería de contexto.

Así que el trabajo es que una sesión nueva con contexto completo salga barata, en tokens y en tus minutos.

### Cuatro capas

Lo que sabe un proyecto vive en cuatro sitios. Cada uno responde a una pregunta distinta.

| | Archivos de instrucciones | Base de conocimiento | Backlog | Sistemas vivos |
|---|---|---|---|---|
| | ¿Cómo trabajamos aquí? | ¿Por qué está así? | ¿Qué, cuándo, quién? | ¿Qué es verdad ahora mismo? |
| Dónde | AGENTS.md y CLAUDE.md | Una carpeta kb en git | El gestor de issues | Código, CI, estado de las issues, producción |
| Se carga | En cada sesión | Su índice (parte 3) siempre, el resto cuando hace falta | Cuando hace falta | Cuando hace falta |
| Lo escribe | El agente propone, tú lo cuidas | Los agentes, y tú corriges | Los agentes, guiados por ti | Nadie: son la verdad |

### Tres reglas

- **Separa el porqué del qué.** La base de conocimiento guarda razones, decisiones y evidencias. El gestor guarda tareas, responsables y fechas. Si copias uno en el otro, mantienes dos verdades que se separan. Enlázalos.
- **Los sistemas vivos ganan a las fotos fijas.** Todo lo escrito en la base de conocimiento es una foto con fecha. Si no coincide con lo que imprime un comando, gana el comando.
- **Contrasta lo que se afirma con el código.** Una issue tiene la fecha del día en que se escribió. El código tiene la de hoy. Un agente que implementa una issue de hace tres semanas sin leer el código actual construye sobre cosas que ya no existen.

### Ideas clave

- Cada sesión empieza de cero. Se arregla con archivos, no con prompts más largos.
- Que lo que carga el agente sea poco.
- Cuatro capas, cuatro preguntas. Si una foto fija y un sistema vivo no coinciden, gana el sistema vivo.

## Parte 2 · Un contrato para todos los agentes

<!-- minutes: 3 -->

> Un solo archivo de instrucciones guarda las reglas del proyecto, y lo leen todos los agentes. Que sea corto: solo lo que el agente no puede deducir del código.

### Un archivo, adaptadores finos

AGENTS.md es un estándar abierto para los archivos de instrucciones de los agentes. Lo lee Codex, el agente de programación de OpenAI, y muchos otros. Claude Code lee su propio archivo, CLAUDE.md, y su documentación recomienda un CLAUDE.md que importe el compartido.

Así las reglas viven en un solo sitio, y cada herramienta tiene un adaptador fino. CLAUDE.md empieza con una sola línea, @AGENTS.md, que carga el archivo compartido. Debajo va solo lo que aplica únicamente a Claude Code, como sus hooks.

### Qué entra

Un buen AGENTS.md guarda lo que el agente no puede deducir del código, y apunta a todo lo demás. Un ejemplo realista, para un pequeño servicio web, tiene seis secciones:

- **Empieza aquí:** el archivo con el trabajo en marcha, para leerlo primero, y la carpeta de decisiones.
- **Un mapa:** dónde está cada cosa, una línea por carpeta.
- **Comandos:** instalar, ejecutar todas las comprobaciones, ejecutar un test.
- **Reglas que rompen el build.**
- **Acuerdos de trabajo,** como "arregla el cambio, no la comprobación" (traducción propia).
- **Qué significa terminado:** las comprobaciones pasan y su salida está pegada, un cambio de comportamiento tiene un test que falla si se quita el cambio, y el índice del trabajo en marcha muestra el estado nuevo.

### Qué se queda fuera

- **Descripciones archivo por archivo.** Basta con el mapa.
- **Reglas de estilo que ya impone un linter.**
- **Lo que cambia cada semana.** Eso va en el índice de la parte 3.
- **Las justificaciones largas.** Van en un registro de decisión, parte 4.

Para cada línea, las buenas prácticas de Claude Code proponen una prueba: "¿Quitar esto haría que Claude cometiera errores?" (traducción propia). Si no, bórrala.

### Importar no lo abarata

En Claude Code, un archivo importado con @ se carga en el contexto al arrancar. Si divides un CLAUDE.md de 600 líneas en cinco archivos importados, cada sesión sigue cargando las mismas 600 líneas. La documentación de Claude Code sugiere que cada CLAUDE.md tenga menos de unas 200 líneas.

Codex deja de cargar archivos AGENTS.md cuando suman 32 KiB, por defecto. El resto no se carga.

Lo que hacemos: que la parte que siempre se carga sea pequeña, un AGENTS.md que funcione como mapa más el índice de la parte 3. Todo lo demás se carga cuando hace falta, a un enlace de distancia.

### Ideas clave

- Un AGENTS.md para todos los agentes. CLAUDE.md lo importa.
- Importar no lo abarata. Que la parte que siempre se carga sea un mapa.

## Parte 3 · Qué estamos haciendo ahora

<!-- minutes: 3 -->

> ACTIVE.md responde a "¿qué estábamos haciendo con X?" en diez segundos. Es un índice, no un diario: una fila por trabajo, que se reescribe y nunca se alarga.

### Un índice, no un diario

ACTIVE.md es el único archivo de la base de conocimiento que carga cada sesión. Tiene un presupuesto estricto de 100 líneas. Contiene:

- **El objetivo actual.**
- **El siguiente paso.**
- **Las pistas activas:** una tabla con una fila por pista, la palabra del curso para un trabajo independiente en marcha. Cada fila tiene su issue, su pull request, su estado y su siguiente puerta, el punto donde el trabajo espera una comprobación o una decisión, como una revisión humana.
- **Los bloqueos.**
- **Enlaces** a todo lo demás: decisiones, evidencias, issues.

### Reescribe la fila

Una fila dice el estado y la siguiente puerta, no la historia. No "Lun: empezado. Mar: CI en rojo (3 fallos), arreglados 2. Mié: el revisor abrió 14 hilos, 9 arreglados…", sino "Arreglando lo de la revisión", con "Nueva revisión tras el push" como siguiente puerta.

Borra la fila cuando el trabajo sale. Los recuentos de CI, los hashes de commit y los hilos de revisión van en la pull request, nunca aquí.

Un presupuesto de líneas no impide que una fila crezca. Incluso con una comprobación que vigila el presupuesto, nuestras filas fueron acumulando recuentos de CI y detalles de revisión, porque una regla escrita en prosa se degrada bajo presión. Cada semana o dos, relee ACTIVE.md y pide al agente que reescriba las filas que se hayan convertido en diarios.

### Que se cargue siempre

El repositorio de partida del lab 4 tiene una indicación en AGENTS.md: leer ACTIVE.md primero. Para asegurarte de que se carga, impórtalo desde CLAUDE.md con @kb/ACTIVE.md, o añade un hook SessionStart, que funciona en Claude Code y en Codex. El hook imprime el archivo cuando empieza una sesión, y otra vez después de compactar, cuando la conversación se resume para liberar espacio.

### Empezar en frío

Cuando una sesión empieza en frío, por ejemplo tras reiniciar, necesita recuperar el contexto antes de ponerse a trabajar.

```prompt-weak
sigue con lo de la exportación
```

```prompt-strong
Lee kb/ACTIVE.md y todo lo enlazado desde la fila de la exportación a CSV. En cinco líneas, dime el objetivo, el siguiente paso, el bloqueo y la decisión pendiente. Señala cualquier punto donde la base de conocimiento y el código actual no coincidan. Después espera.
```

El prompt mejor es una rutina corta para eso:

- **Lee el índice,** y solo lo que enlaza una fila.
- **Pide las discrepancias con el código** antes de trabajar.
- **Espera,** para que el siguiente paso lo decidas tú.

### Ideas clave

- ACTIVE.md es un índice de menos de 100 líneas que carga cada sesión.
- Reescribe las filas, nunca las alargues. Bórralas cuando el trabajo sale.
- Apunta a él desde AGENTS.md. Para asegurarte de que se carga, impórtalo o usa un hook.

## Parte 4 · Por qué está así

<!-- minutes: 4 -->

> La base de conocimiento guarda lo que el código no cuenta: qué se decidió, por qué y qué se aprendió. La escriben los agentes, la corriges tú y todo va con commit.

### Escrita por agentes, para agentes

En The Agile Monkeys, la empresa detrás de este curso, no escribimos la base de conocimiento a mano, y la mayor parte no la leemos. La escriben los agentes mientras trabajan: decisiones, lecciones, investigación, traspasos. Tiene errores. Cuando vemos uno, decimos "esto está mal, arréglalo", y quedan muchos otros. Lo aceptamos, porque una sesión que empieza con meses de contexto vale mucho más de lo que cuestan los errores.

Esto funciona gracias a las reglas de la parte 1: los sistemas vivos ganan, y los agentes contrastan lo que se afirma con el código. La base de conocimiento da a la sesión dirección y razones. No se trata como la verdad. Recuerda por ti. No entiende por ti.

Que sus archivos sean pequeños y de un solo tema, para que una sesión cargue solo lo que necesita, cuando lo necesita. Anthropic lo llama recuperación "justo a tiempo" (traducción propia).

### Sustituye, no borres

Un registro de decisión es un archivo corto en la base de conocimiento: qué se decidió, por qué, las opciones que se valoraron y su estado.

Las decisiones cambian. Cuando una cambia, no edites ni borres su registro. Márcalo como sustituido, con la fecha y un enlace al registro que lo reemplaza, y consérvalo. Una nota bajo su título dice por qué se queda.

¿Por qué guardar decisiones muertas?

- **El código, los datos y las exportaciones antiguas todavía las reflejan.**
- **Una decisión borrada vuelve.** Seis meses después, un agente que solo ve el código actual la propone otra vez.

Cuando le pases una tarea a un agente, enumera las decisiones ya tomadas y dile que no las reabra.

### Haz commit

Un cambio en la base de conocimiento sin commit no ha pasado. La siguiente sesión en otra carpeta no lo ve, un compañero no puede traérselo y un disco roto lo borra.

Lo aprendimos por las malas. Semanas después de empezar, un repositorio tenía miles de cambios sin commit en la base de conocimiento. Ahora cada sesión termina con commit y push.

### Dónde vive

Lo que importa es que la base de conocimiento exista. Dónde vive depende de tu situación:

- **Un único repositorio autónomo,** como una aplicación móvil: dentro de él, con commit junto al código. Un solo clon le da a la sesión todo.
- **Muchos servicios en muchos repositorios:** un repositorio aparte que sabe cómo se relacionan y de qué se encarga cada uno. Lo llamamos repositorio de misión: su propósito es una misión, no un producto, y los repositorios de producto se enlazan dentro de él.
- **Tu propio trabajo en varios proyectos:** un espacio personal, con un archivo para lo actual y una carpeta por proyecto.

### Ideas clave

- La base de conocimiento la escriben los agentes, y la corriges tú.
- Sustituye las decisiones, nunca las borres.
- Si no tiene commit, la siguiente sesión no lo tiene.

## Parte 5 · Mantenerlo al día

<!-- minutes: 7 -->

> Cada día llega contexto nuevo: tus correcciones, las reuniones, los mensajes donde se pide el trabajo. Cada cosa tiene su sitio, y el agente debería llegar a ella sin que tú se la vuelvas a contar.

### Correcciones que no se pierden

Las correcciones son el contexto más valioso que produces y el más fácil de perder. Cuando corriges a un agente, o algo falla a menudo, di "recuerda esto".

Cada entrada de memoria tiene tres partes:

- **La regla.**
- **Por qué existe.** Sin eso, una sesión futura no sabe cuándo la regla no aplica.
- **Cómo aplicarla.**

### La ruta de promoción

Las entradas no se quedan como memoria para siempre. A medida que demuestran su valor, suben.

#### 1 · Entrada de memoria

Donde empieza toda corrección.

#### 2 · Lección

Un archivo pequeño de un tema, cuando la entrada aplica a varias tareas.

#### 3 · Regla en AGENTS.md

Cuando la necesita cada sesión del repositorio.

#### 4 · Guarda

Una comprobación que se ejecuta siempre, como en el módulo 03, para una regla que se puede comprobar de forma mecánica y aun así se salta. Una regla que necesita criterio se queda como regla.

### Una retro al final de cada sesión

No dependas de acordarte de decir "recuerda esto". Termina cada sesión con una retro corta: pide al agente que enumere cada corrección que tuviste que hacerle, y que proponga dónde va cada una: una entrada de memoria, una línea en AGENTS.md, una comprobación, o un cambio en una skill. Una skill es un flujo de trabajo empaquetado que el agente carga cuando hace falta. Tú decides qué se queda.

### Las reuniones alimentan la base de conocimiento, y después el backlog

Los planes cambian en las reuniones, y el backlog no se entera. Nuestro ciclo toma una transcripción en dos pasos:

- **Primero, la base de conocimiento:** cada decisión como un registro nuevo, que sustituye al que reemplaza, y las preguntas abiertas añadidas a ACTIVE.md. Las personas se nombran por su rol, y no entra nada personal. El backlog todavía no se toca.
- **Después, el backlog:** tres listas, issues que cerrar, que actualizar y que crear, cada una con una línea de porqué y un enlace a su decisión. No cambia nada hasta que digas adelante.

Lees tres listas en vez de quinientas issues. Las transcripciones son sensibles: pide consentimiento para grabar, y no hagas commit de transcripciones en bruto en un repositorio compartido.

### Apunta, no lo cuentes

Mucho de lo que necesita una tarea vive fuera de tus repositorios: el hilo de chat donde alguien la pidió, el correo con la fecha límite, el documento con la especificación, los logs donde falla. Si el agente no llega a ellos, el puente eres tú. Lees, resumes y lo vuelves a escribir, y el agente recibe tu resumen en vez de la fuente.

Así que conecta al agente a donde vive el trabajo, con una herramienta de línea de comandos o un servidor MCP. MCP es una forma estándar de conectar herramientas y datos a un agente. Prefiere la línea de comandos cuando hay una buena herramienta: el agente normalmente ya la conoce, y no añade descripciones de herramientas al contexto. Después dale al agente el enlace, no la historia.

```prompt-weak
La responsable de producto quiere que la exportación incluya etiquetas porque los clientes no paran de pedirlo. Añade etiquetas a la exportación CSV.
```

```prompt-strong
Lee este hilo: [enlace al mensaje del chat]. Busca la issue relacionada y cualquier decisión en la base de conocimiento. Dime qué se pide de verdad, qué existe ya en el código y qué no está claro. Después espera.
```

El prompt mejor:

- **El agente lee el hilo** y lo que enlaza.
- **Revisa la issue, la base de conocimiento y el código,** y acaba con más contexto del que habrías escrito tú.
- **Espera** antes de construir nada.

**Dentro de las normas de tu empresa.** Cada conexión le da al agente texto nuevo, y parte de él no es de fiar: cualquiera puede escribir en un canal de chat o mandarte un correo. Conecta solo lo que permite tu empresa, con las cuentas que te da, y en modo solo lectura por defecto. Recuerda la trifecta letal del módulo 03: ninguna configuración debería juntar datos privados, texto no fiable y una forma de enviar datos fuera.

### Qué pide el lab 4

El lab 4 aplica el ciclo de reuniones de la parte 5 a una base de conocimiento que ya existe. Partes de una copia de Shelf que mantiene un equipo pequeño, con su AGENTS.md, su ACTIVE.md y la decisión D-0001, y C2 en marcha en su propia rama. El equipo se reunió para decidir cómo entran C1 y C2. Tú no estabas, y la grabación se cortó antes de que se decidiera nada. Cada paso tiene su razón:

- **Averigua qué tienes.** Con el agente, haces la lista de lo que deja resuelto la grabación, lo que deja abierto y lo que dice hoy la base de conocimiento. Todavía no cambia ningún archivo.
- **Pregunta a alguien que estuvo.** Priya se quedó hasta el final y solo responde lo que le preguntes. El agente no puede hablar con ella, así que lo que solo sabe ella llega a la base de conocimiento a través de ti.
- **Primero la base de conocimiento.** Cada decisión va en un registro, que sustituye al que reemplaza, y se reescriben las filas de ACTIVE.md (partes 3 y 4). Una nota de la reunión dice dónde oíste cada decisión. Cada afirmación sobre el estado de C1 o C2 dice de dónde sale: la grabación, Priya o un comando que ejecutaste. Es la regla de la parte 1: los sistemas vivos ganan. A las personas se las nombra por su rol, y no entra nada personal.
- **Después el backlog.** Tres listas, issues que cerrar, que actualizar y que crear, cada una con su razón en una línea y su decisión. Nada cambia en el tracker hasta que el equipo diga adelante.
- **Una sesión nueva lo comprueba.** La base de conocimiento es para las sesiones de mañana, así que una sesión nueva responde qué toca ahora en C1 y C2, y de dónde sacó cada respuesta. Si responde mal, lo que está mal es la base de conocimiento.

Está hecho cuando cada decisión está en un registro y ninguna se borró, ACTIVE.md tiene menos de 100 líneas con las filas de C1 y C2 al día, la nota de la reunión tiene sus decisiones, la propuesta de backlog y las preguntas abiertas en menos de 2.500 caracteres, el tracker sigue intacto, y en la pull request solo hay archivos de kb/. La transcripción no entra en el repositorio. La reflexión del lab pregunta qué decía la base de conocimiento antes de la reunión que ya no dice, y qué dato costó más fijar.

### Ideas clave

- Di "recuerda esto", y termina cada sesión con una retro.
- Las correcciones suben: entrada de memoria, lección, regla en AGENTS.md, guarda.
- Las reuniones actualizan primero la base de conocimiento y después el backlog, con tu visto bueno.
- Dale al agente enlaces, no resúmenes, dentro de las normas de tu empresa.

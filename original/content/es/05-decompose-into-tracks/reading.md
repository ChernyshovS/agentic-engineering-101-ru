---
title: "Divide el trabajo en pistas · Lectura"
kind: reading
last_reviewed: 2026-12-01
---

# Módulo 05 · Divide el trabajo en pistas

<!-- Versión escrita del módulo para Agentic Engineer Academy. Sus partes salen de la lección y del lab, no de los vídeos. Formato: docs/reading-format.md. -->

## Parte 1 · Un mal reparto, multiplicado

<!-- minutes: 2 -->

> Los agentes en paralelo son tan buenos como el reparto que les das. Poner más no arregla un mal reparto. Lo multiplica.

### Martes por la mañana

Tienes nueve issues y una costumbre nueva: una sesión por issue. Abres cinco terminales, escribes "implementa la #12" en cada una y te vas a por un café.

Cuarenta minutos después:

- **Dos sesiones** han cambiado el formato de almacenamiento de dos maneras incompatibles.
- **Una** ha reabierto una decisión que tomaste la semana pasada.
- **Una** se ha parado a preguntar algo que el código ya responde.
- **La quinta** hizo lo que decía su issue. Pero la issue se escribió después de una conversación que esa sesión nunca vio, así que construyó lo que no era.

### No es culpa de los agentes

Con un agente en una tarea, ves un malentendido mientras ocurre. Con cinco, ves cinco a la vez, al revisar.

Cuando los agentes escriben el código, lo escaso es tu atención para revisar y la coherencia del sistema. Cómo repartes el trabajo decide cómo se gastan las dos. Addy Osmani, que escribe sobre agentes de código, lo dice así: "No ejecutes más agentes de los que puedas revisar con sentido" (traducción propia).

Este módulo trata del reparto. Su unidad es la pista de trabajo (track): trabajo que una sesión puede hacer sin editar archivos que son de otra pista, mientras otras pistas avanzan a la vez. Normalmente una pista es una issue, una rama y un pull request (PR). El módulo 06 explica cómo ejecutar las sesiones.

### Ideas clave

- Las sesiones en paralelo multiplican tu reparto, sea bueno o malo.

## Parte 2 · Una issue es un prompt

<!-- minutes: 3 -->

> Una sesión nueva no sabe nada salvo el repositorio y lo que le des. A menudo eso es solo la issue, así que la issue tiene que funcionar sola, como un prompt.

### Planifica conversando, que escriba el agente

En The Agile Monkeys, la empresa detrás de este curso, ya casi no escribimos issues a mano. Planificamos conversando, en una sesión que ya tiene el contexto del proyecto (módulo 04). Cuando el plan está cerrado, el agente lo escribe en el gestor de issues.

```prompt-weak
Crea issues para esto.
```

```prompt-strong
Pasa el plan que acabamos de acordar a issues de GitHub. Una issue por cada cambio que pueda hacer merge por sí solo. Cada cuerpo tiene que valer por sí mismo: problema, evidencia con archivo:línea, esbozo de la solución, criterios de aceptación, fuera de alcance, y con qué otras issues choca o después de cuáles debe hacer merge. Si el plan necesita más de cinco issues, crea también una épica que las enlace. No crees nada todavía: primero enséñame los títulos, un tamaño para cada una y los conflictos que ves.
```

El prompt mejor consigue issues que una sesión nueva puede ejecutar, y te deja el control:

- **Cada cuerpo vale por sí mismo,** con las secciones de abajo.
- **Los conflictos quedan nombrados** en cada issue.
- **No se crea nada antes de que veas la forma:** títulos, tamaños y conflictos. Crear issues le cuesta poco al agente y mucho a tu atención después.

### Seis secciones

Una issue autosuficiente tiene seis secciones:

- **Problema:** el resultado, en términos del usuario, para que el agente pueda tomar las decisiones pequeñas que no previste.
- **Evidencia:** referencias archivo:línea, comandos y su salida, para que la sesión no vuelva a averiguar lo que ya sabes.
- **Esbozo de la solución:** el enfoque previsto, lo justo para que el agente no elija otra arquitectura.
- **Criterios de aceptación:** observables y comprobables. Se convierten en el "terminado cuando" del prompt de arranque, en la parte 5.
- **Fuera de alcance:** lo que no hay que hacer. Los agentes van con ganas, y aquí se para el crecimiento del alcance.
- **Coordinación:** qué issues tocan los mismos archivos o el mismo contrato (aquello de lo que depende otro código, como un formato de datos o el comportamiento de una función), el orden de merge, y cualquier decisión con su fecha y su motivo, para que ninguna sesión la reabra.

Los labs usan nueve issues de práctica de Shelf, el proyecto de práctica: de S1 a S7, C1 y C2. Su catálogo está escrito para quien empieza, con cuatro secciones: problema, criterios de aceptación, archivos probables y fuera de alcance.

### Dos costumbres

- **No leas todas las issues. Pide el plan.** Antes de que una sesión empiece una tarea, pregúntale: "Explica qué vas a hacer y qué vas a dejar fuera". Su respuesta se lee en un minuto. Una issue detallada, en diez.
- **Las issues envejecen. El código no.** Pide a las sesiones que comprueben lo que dice una issue contra el código antes de apoyarse en ello.

### Todavía no es una pista

S7 pide "hacer shelf más útil para clubes de lectura". Ninguna sesión puede ejecutar eso. Es una conversación que todavía no ha ocurrido. Las peticiones vagas invitan a rondas de preguntas, y cada ronda cuesta un día y produce un documento más largo, no un producto mejor.

Lo que hacemos en su lugar: una discusión centrada, en la que el agente propone dos o tres opciones y tú eliges una. Después apuntamos la decisión en la base de conocimiento y construimos la siguiente rebanada.

No es una excusa para no pensar. Las decisiones irreversibles o caras siguen mereciendo la discusión: una API pública, un modelo de datos en producción, cualquier cosa con dinero o datos personales.

### Ideas clave

- Planifica conversando. El agente escribe las issues y tú revisas primero su forma.
- Una issue es un prompt: problema, evidencia, esbozo de la solución, criterios de aceptación, fuera de alcance, coordinación.
- Una petición vaga no es una pista. Discute una vez, apunta la decisión, construye una rebanada.

## Parte 3 · Dimensiona por radio de impacto

<!-- minutes: 4 -->

> Antes de repartir, mira qué toca cada cambio. Dos pistas son independientes solo si no comparten archivos ni contrato. Si no, necesitan un orden de merge planificado.

### Radio de impacto

Peter Steinberger, un ingeniero que lleva de cinco a diez agentes en un mismo proyecto, piensa en el radio de impacto de cada cambio: cuánto tardará y cuántos archivos tocará. Muchas bombas pequeñas pueden explotar en paralelo. Unas pocas grandes no: se solapan, y cuando una sale mal cuesta desenredarla.

### Dos tipos de solapamiento

Dos pistas pueden solaparse de dos maneras.

| | Textual | Semántico |
|---|---|---|
| | Dos pistas editan las mismas líneas. | Dos pistas comparten un contrato. |
| Qué hace git | Se para al hacer merge | Hace el merge sin quejarse, y el resultado está mal |
| Quién lo detecta | Git | Solo los tests, o quien revise conociendo los dos cambios |

La gente suele mirar solo el primer tipo.

El proyecto de práctica tiene un ejemplo claro. C1 añade etiquetas a los libros. C2 añade un número de versión al archivo de shelf. Los dos cambian cómo se guarda un libro. Cuando hicimos los dos en ramas separadas y los unimos, git unió los archivos del modelo y del almacenamiento sin quejarse y solo se paró en un archivo de tests. Te quedes con el lado que te quedes, falla un test, hasta que alguien decide si la versión 2 del archivo lleva etiquetas. El conflicto real es una decisión de diseño.

S4, el comando de exportar, es el caso más silencioso. No comparte líneas con C1, pero el código de exportación escrito antes de que existieran las etiquetas las deja fuera, y nada falla. Eso no es motivo para atar las dos pistas. Es motivo para una issue de seguimiento de una línea, "la exportación incluye las etiquetas", que espera a las dos.

### Archivos calientes

Algunos archivos, como un router o un changelog, los toca casi cualquier cambio. Estos archivos calientes (hotspots) provocan conflictos textuales pequeños y frecuentes. O los aceptas, o los separas en archivos distintos con un cambio corto antes de que empiecen las pistas en paralelo.

Shelf se hizo de la segunda manera. Cada comando es su propio archivo y se descubre solo, así que S2, S3 y S4 solo añaden archivos y no pueden chocar con nada. Lo que queda son solapamientos textuales pequeños: S1 y C1 cambian los dos el comando list, y S6 y C1 cambian los dos el comando add. Ningún contrato compartido, se arreglan en un minuto al hacer merge.

### Una decisión por pareja

Para cada pareja de issues tomamos esta decisión:

| | Radio de impacto pequeño | Radio de impacto grande |
|---|---|---|
| | Pocos archivos, rápido. | Muchos archivos, o largo. |
| Sin solapamiento | En paralelo, merge en cualquier orden | En paralelo, pero escalona las revisiones |
| Con solapamiento | En paralelo, con un orden de merge planificado | En secuencia, o una sola pista |

Pide al agente la primera pasada, porque lee código más rápido que tú. Después aplica una prueba: si no sabes decir qué archivos son de una pista, todavía no es una pista.

### Una issue, un PR

Cuando un trabajo es grande, el reflejo de siempre es dividirlo en fases en varios PR: el PR1 añade el modelo, el PR2 el almacenamiento, el PR3 el comando. Con agentes, escribir el código ya no es el paso caro. Lo caro es la revisión y la validación humanas. Cada pull request de más añade una revisión, una ejecución de CI y un estado intermedio que tiene que funcionar por sí solo.

Además, las instrucciones por fases son frágiles. Una vez le pedimos a un agente que implementara la fase 1 de una issue de cuatro fases, y entregó las cuatro.

Así que lo normal para nosotros es una issue, un PR, de principio a fin: modelo, almacenamiento, comando, tests y documentación en el mismo cambio. Cuando eso es demasiado para revisarlo, haz la issue más pequeña: una rebanada más fina de comportamiento que siga funcionando de principio a fin. Dos excepciones:

- **Un paso irreversible,** como una migración de datos que tiene que ejecutarse y comprobarse en producción antes de que salga el código que depende de ella.
- **Una mitad que hay que desplegar primero,** como una API compatible hacia atrás que tiene que estar en marcha antes de que sus clientes se cambien a ella.

### Ideas clave

- Mira los dos tipos de solapamiento. Git detecta los textuales, no los semánticos.
- Una issue, un PR. Si es demasiado grande, haz la issue más pequeña.

## Parte 4 · Ordena los merges, no el trabajo

<!-- minutes: 3 -->

> Las pistas que dependen unas de otras pueden ir a la vez. Arranca todas las pistas a la vez. Solo los merges necesitan un orden.

### Arranca todas las pistas a la vez

Cuando has decidido que C1 hace merge antes que C2, la conclusión tentadora es que C2 espera. No hace falta.

La sesión de C2 puede construir el versionado del archivo hoy, sobre el formato actual. Cuando C1 hace merge, C2 trae origin/main a su rama y se adapta: su versión 2 ahora incluye las etiquetas. El conflicto se conoce de antemano, está escrito en las dos issues y en los dos prompts de arranque, y es pequeño. Esperar convertiría dos pistas de 40 minutos en una cola de 80 para ahorrarse una adaptación de diez.

Una excepción: si el diseño de C1 todavía no está claro, la pequeña adaptación de C2 puede convertirse en reescribirlo. Entonces arranca C2 cuando se apruebe el plan de C1, no cuando haga merge.

### Cómo elegir el orden

- **Hace merge primero el cambio más difícil de adaptar.** Normalmente el pequeño antes que el grande: S1 y S6 hacen merge antes que C1, porque volver a aplicar unas pocas líneas dentro de la rama de C1 es fácil, y al revés no.
- **Quien provee hace merge antes que quien consume.** Una pista que cambia un contrato va primero, y las pistas que lo usan se adaptan.
- **Cuando dos pistas cambian el mismo contrato, el orden es una decisión de diseño.** Ninguna regla lo resuelve. C1 y C2 son ese caso.

| | Primero C1 | Primero C2 |
|---|---|---|
| | La versión 2 lleva etiquetas. | C1 sube el archivo a la versión 3. |
| Quién se adapta | C2 | C1, con una migración desde la versión 2 |
| Código | Menos | Más |

Primero C2 es lo que hace un proyecto real cuando la versión 2 ya ha salido. Ninguna de las dos está mal. Decide antes de que empiece cualquiera de las dos sesiones, y escribe la decisión en las dos issues.

### El backlog de práctica en pistas

Por orden de merge:

- **S2, S3, S4 y S5 hacen merge en cualquier momento.** Añaden archivos. S5 también añade un método al código de almacenamiento, lejos de las líneas que cambian C1 y C2.
- **S1 y S6 hacen merge antes que C1.**
- **C1 hace merge antes que C2,** si es la decisión que apuntes en el lab 5.
- **S7 espera a su discusión.**

### Ordena por valor

Cuando una persona puede llevar cinco o diez pistas, el problema ya no es tener demasiadas issues. Es tener las equivocadas arriba. Una sesión trabaja encantada en lo que le des. No te va a decir que la issue más valiosa es la número 40 de la lista.

Así que ordena las pistas por valor. Cuando queremos un número, usamos una variante de Weighted Shortest Job First (WSJF), una fórmula de priorización del Scaled Agile Framework:

**prioridad = (valor de negocio + urgencia + reducción de riesgo) / esfuerzo**

El agente propone las puntuaciones, con una frase que justifica cada una. Tú corriges las dos o tres que estén mal. Una decisión de dos minutos en vez de una reunión.

### Ideas clave

- Cuando dos pistas cambian el mismo contrato, el orden de merge es una decisión de diseño. Tómala antes de que empiecen.
- Ordena las pistas por valor, no por cuántas puedes llevar.

## Parte 5 · Arrancar y traspasar una pista

<!-- minutes: 5 -->

> La issue dice qué. El prompt de arranque le dice a una sesión cómo trabajar en ella ahora. Un paquete de traspaso deja que la siguiente sesión continúe.

### El prompt de arranque

El prompt de arranque es el primer mensaje de la sesión de una pista. Es la diferencia entre una sesión que termina y una que se para a preguntarte tres cosas que ya sabías. Empieza por el objetivo: el resultado, no los pasos. Después, cada sección evita un fallo:

- **Lo que ya he comprobado, empieza desde aquí.** Si no, la sesión pasa veinte minutos volviendo a averiguar lo que ya sabes.
- **Haz esto primero: demuestra la premisa.** La comprobación más barata de la que depende el plan, para no construir nada sobre una suposición falsa.
- **Decisiones ya tomadas, no las reabras.** Si no, una sesión "mejora" la decisión de la semana pasada.
- **Alcance, y "informa, no lo arregles".** Lo que encuentres fuera del alcance va al informe, no al pull request.
- **Reglas del repo que romperán el build.** El agente no las puede adivinar.
- **Notas del entorno que te costarán una hora.** Puertos, archivos de datos, tests lentos, variables que hay que definir.
- **Coordinación.** Quién hace merge primero y qué archivos son de otra pista.
- **Si te ves tomando decisiones de diseño, para e informa.** Una decisión de diseño es cualquier cosa que el prompt y la issue no resuelvan y que otro ingeniero podría decidir razonablemente de otra manera, como un formato de datos, un nombre público o una dependencia nueva. Si no, tienes arquitectura en silencio.
- **Terminado cuando.** Si no, "terminado" significa "he escrito algo de código".
- **Informe final.** El enlace al pull request, qué se ejecutó y las decisiones que tomó la sesión.

No todas las tareas necesitan todas las secciones: un arreglo de una línea necesita un objetivo y un "terminado cuando". Pero una sección que te saltas debería estar vacía porque no hay nada que decir, no porque no lo pensaste.

### Un arranque que deja las cosas cerradas

```prompt-weak
Implementa la #14 (etiquetas). Ten cuidado, lo del almacenamiento es delicado.
```

```prompt-strong
Implementa la #14 (C1: Etiquetar libros) en el worktree de ../shelf-c1, rama c1-tags. Ya comprobado: Book no tiene campo tags, y from_dict pasa al constructor cada clave guardada, así que el campo nuevo necesita un valor por defecto. Decisiones tomadas, no las reabras: las etiquetas se guardan en minúsculas, sin espacios alrededor y sin duplicados; list las muestra entre paréntesis; C1 hace merge antes que C2, y se adapta C2, no tú. Primero, escribe un test que falle cargando un archivo de shelf sin etiquetas. Si S1 y S6 siguen abiertas, hacen merge antes que tú: cuando te avise, trae origin/main y conserva sus cambios. Si tienes que decidir algo que la issue no resuelve, para y pregunta. Terminado cuando cada criterio de aceptación tenga un test y python -m unittest pase. Dame la URL del PR y cualquier decisión que hayas tomado.
```

El prompt flojo avisa sin cerrar nada. El mejor deja poco por adivinar a la sesión:

- **Dónde trabajar:** su propio worktree, una carpeta aparte del mismo repositorio, y su propia rama.
- **Qué decisiones están cerradas,** incluido quién se adapta.
- **Cuándo hacer merge, cuándo parar y qué significa terminado.**

### Paquetes de traspaso

Las pistas duran más que las sesiones. Se llena una ventana de contexto, te vas de vacaciones, una pista pasa a un compañero.

Un paquete de traspaso es un archivo corto que permite a una sesión nueva, o a ti, seguir sin la conversación original. Su regla principal: un número sobrevive a una semana fuera, un adjetivo no. "16 tests, 2 fallan", con el nombre de los dos, es un traspaso. "Casi está" no lo es. Sus secciones:

- **Verificado:** cierto, con cómo lo sabes, como un comando y su salida o un commit.
- **Supuesto:** probablemente cierto, pero sin comprobar. La siguiente sesión da por cierto todo lo que lee, así que esto le dice qué comprobar primero.
- **Abierto:** sin decidir o sin terminar, con una recomendación cuando la tengas.
- **Trampas:** lo que costó tiempo y lo volverá a costar. Suele ser la sección más valiosa.
- **Continúa aquí:** los siguientes pasos. El primero tiene que ser algo que puedas hacer hoy, con su comando.
- **Prompt de arranque:** un prompt autosuficiente para pegar en una sesión nueva.

El paquete lo escribe el agente, porque tiene el contexto. Tú lees dos secciones: Abierto, para ver si puedes decidir algo ya en una frase, y Trampas, para ver si está ahí lo que te hizo perder la tarde.

### Qué pide el lab 5

Planificarás tres pistas de Shelf. Encuentra la conexión entre las etiquetas y las versiones del archivo, elige un orden de merge y sigue un libro guardado entre merges. Muestra qué tiene que conservar el segundo cambio y cómo podría comprobarlo una sesión nueva.

Shelf también tiene una usuaria que el código no muestra: Nadia, que dirige el club de lectura que abrió S7. Pregúntale lo que el código no te dice, y deja que sus respuestas den forma al plan. Pon el plan, la decisión y los tres prompts de arranque en un PR de planificación. Entrega el PR y explica qué costaría invertir el orden. Haz merge del plan revisado antes del lab 6.

### Ideas clave

- El prompt de arranque cierra decisiones y define qué es terminado.
- Los paquetes de traspaso usan números, no adjetivos, y separan Verificado de Supuesto.

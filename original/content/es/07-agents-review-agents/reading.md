---
title: "Agentes que revisan a agentes · Lectura"
kind: reading
last_reviewed: 2026-12-01
---

# Módulo 07 · Agentes que revisan a agentes

<!-- Versión escrita del módulo para Agentic Engineer Academy. Sus partes salen de la lección y del lab, no de los vídeos. Formato: docs/reading-format.md. -->

## Parte 1 · Revisores que no comparten los puntos ciegos de quien escribió

<!-- minutes: 3 -->

> El agente que escribió el código no debería ser su único revisor. Los revisores que no comparten sus suposiciones encuentran lo que él no puede ver.

### Dos maneras en que falla la revisión

Después del módulo 06 tienes cinco sesiones en marcha y, a media tarde, cinco pull requests (PR). Cada agente dice que ha terminado. No puedes leer miles de líneas una a una, y tampoco deberías hacer merge sin leerlas.

La revisión automática ayuda, pero falla de dos maneras opuestas:

- **Nadie independiente mira.** El agente que escribió el código también lo evalúa, así que no cuestiona sus propias decisiones.
- **La revisión no acaba nunca.** Un agente al que le dices "atiende los comentarios" los acepta todos. Cada corrección añade código, el código nuevo se revisa y el PR crece en cada ronda.

Este módulo es el sistema que montamos contra los dos fallos: revisores independientes, una regla para medir qué entra en el PR, un registro para las decisiones y un punto claro en el que una persona para el bucle.

### Un contexto limpio y otro proveedor

Un revisor puede ser independiente de quien escribió el código de dos maneras. Cada una detecta problemas distintos, así que usa las dos.

- **Un contexto limpio.** Una sesión nueva, sin memoria de la implementación. Solo ve el diff, el código que lo rodea y tus criterios. Lo dicen las buenas prácticas de Claude Code: "Un contexto limpio mejora la revisión de código, porque Claude no tendrá sesgo a favor del código que acaba de escribir" (traducción propia).
- **Un modelo de otro proveedor.** Los modelos entrenados de forma distinta tienen puntos ciegos distintos. DHH, el creador de Ruby on Rails, pone a trabajar el modelo de un proveedor, a revisar el de un segundo proveedor y a un bot a revisar el PR en GitHub. Su razonamiento es el mismo de la revisión entre personas: "si terminas un trabajo y le pides a un compañero que también es muy bueno que lo revise, acabarás con mejor código" (traducción propia).

Addy Osmani, un ingeniero que escribe sobre revisión de código con agentes, dice lo mismo: dos revisores que trabajan de forma distinta detectan tipos de errores distintos, y esa variedad importa más que elegir el "mejor". Así que, cuando tus dos revisores encuentran hallazgos completamente distintos en el mismo PR, eso por sí solo no significa que algo vaya mal. Los dos conjuntos van a un solo registro (parte 3).

### Especialistas para las zonas de riesgo

Un revisor general reparte su atención. Donde los errores salen caros, como la seguridad o la privacidad, añade un especialista acotado. Necesita una sola pregunta ("¿puede algún usuario leer o cambiar datos que no debería?"), se ejecuta solo cuando el diff toca su zona, informa con el formato del registro y funciona como subagente (módulo 06), con su propio contexto.

### Ideas clave

- Revisa en una sesión nueva y, cuando puedas, con el modelo de otro proveedor. Encuentran problemas distintos.
- Añade especialistas donde los errores salen caros, cada uno con una sola pregunta.

## Parte 2 · Una regla para medir cada hallazgo

<!-- minutes: 4 -->

> Cada hallazgo plantea una pregunta: ¿esto es de este PR? Escribe la respuesta antes de la primera revisión y dásela a todos los revisores.

### Revisores sin regla

La primera versión de nuestro agente para clasificar comentarios de revisión era optimista. Con cada comentario de un bot de revisión podía aplicarlo, abrir una issue o descartarlo, y en la práctica lo aplicaba casi todo. Trabajó toda la noche, y los móviles vibraron con notificaciones de GitHub hasta la mañana.

Un PR de unas 5.000 líneas cambiadas creció hasta algo entre 20.000 y 40.000. El revisor no paraba de señalar cosas como "si un usuario escribe algún carácter raro, podría ser una inyección SQL". No tenía nada que ver con el objetivo del PR, y el producto era una herramienta interna a la que solo se llegaba desde dentro de la empresa.

Cada comentario parecía razonable por sí solo. Lo que faltaba era una regla. Si nada escrito dice qué entra en el PR, gana el revisor más seguro de sí mismo. El arreglo:

- **Los revisores y el agente que clasifica sus comentarios reciben siempre el objetivo del PR y el contexto del proyecto:** interno o abierto a internet, quién lo usa, qué datos toca.
- **Cuando duda si implementar algo, el agente pregunta a una persona,** en vez de decir que sí por defecto.

### La declaración de intención

La regla es la declaración de intención del PR. Escríbela antes de la primera revisión, ponla al principio de la descripción del PR y dásela a todos los revisores. Tiene ocho campos:

- **Objetivo:** una frase, el comportamiento que entrega este PR.
- **Issue:** un enlace a ella.
- **Dentro del alcance:** lo que cambia este PR.
- **Fuera del alcance (a propósito):** lo que no cambia, y dónde vive.
- **Contexto que marca el listón:** interno o abierto a internet, quién lo usa, qué datos, si se puede deshacer.
- **Decisiones ya tomadas (no reabrir):** las elecciones que un revisor podría cuestionar.
- **Verificado con:** los comandos ejecutados y sus resultados.
- **Mira con más cuidado:** los archivos o funciones de riesgo.

En Shelf, el proyecto de práctica, la issue S5 es "Remove a book, with confirmation" (borrar un libro, con confirmación). Su objetivo es que "shelf remove ID --yes" borre exactamente un libro, y que sin --yes no se borre nada. Fuera del alcance, entre otras cosas: que se reutilice el id al borrar el libro más reciente. El contexto: una CLI local de un solo usuario, donde el archivo de datos es de quien la ejecuta, sin red. Una decisión ya tomada: no hay pregunta de "¿Seguro?".

La gente se salta la línea de contexto. A nosotros fue la que impidió que el PR siguiera creciendo. El contexto del proyecto baja el listón para algunas amenazas, no para todas: las herramientas internas también filtran datos y también tienen fallos de autorización.

### Un prompt de revisión que no pierde de vista el objetivo

```prompt-weak
Revisa este PR y corrige todo lo que encuentres.
```

```prompt-strong
Estás revisando el PR #<n> en una sesión nueva. No escribiste este código. Lee la declaración de intención al principio de la descripción del PR (gh pr view <n>): es la regla, así que juzga cada hallazgo frente a su objetivo, su alcance y su contexto. Lee el diff (gh pr diff <n>) y el código que lo rodea, y lee más código para responder tus propias preguntas antes de informar. Contexto del proyecto: <herramienta interna que solo se usa dentro de la empresa | producto abierto a internet | librería de la que dependen otros equipos>. Datos: <ninguno | personales | dinero>. Ajusta las amenazas a este contexto. Señala solo: errores de corrección y huecos frente al objetivo; seguridad o exposición de datos; regresiones de rendimiento serias; duplicación que introduce este PR; comportamiento que ningún test detectaría si se deshiciera; desviaciones de la arquitectura documentada (AGENTS.md, docs/). No señales formato, nada que ya imponga la CI, renombrados ni preferencias. Marca como PRE-EXISTING los problemas anteriores a este PR. Para cada hallazgo: prioridad (P0 bloquea el merge, P1 se corrige en este PR, P2 seguimiento), archivo:línea, un escenario concreto que falla y una idea de corrección en una línea. Si no tienes claro si un hallazgo es real o entra en el alcance, no decidas: ponlo en "Preguntas para la persona". Como mucho cinco hallazgos P2. No edites archivos. Si nada llega a P0 o P1, dilo. Una revisión vacía es un resultado válido.
```

El prompt flojo no tiene objetivo, ni contexto, ni listón, y deja que el revisor edite el código. El bueno:

- **Hace de la declaración de intención la regla,** con el contexto para calibrar las amenazas.
- **Dice qué hay que señalar,** y qué no.
- **Pide pruebas:** una prioridad, un sitio en el código y un escenario que falla.
- **Deja las dudas a una persona,** y no deja que el revisor edite archivos.
- **Admite una revisión vacía.** Un revisor al que se le pide encontrar fallos "normalmente señalará alguno, aunque el trabajo esté bien, porque es lo que se le pidió", como dicen las buenas prácticas de Claude Code (traducción propia). Permitir "nada en P0 ni en P1" quita la presión de inventarse hallazgos.

### Ideas clave

- Escribe la declaración de intención antes de la primera revisión. Su línea de contexto marca el listón de las amenazas, nunca lo quita.
- Dale al revisor la regla, una lista corta de qué señalar y permiso para no encontrar nada.

## Parte 3 · Un veredicto por hallazgo

<!-- minutes: 4 -->

> Trata los hallazgos como afirmaciones que hay que juzgar, no como órdenes. Cada uno recibe un veredicto ligado a la declaración de intención, y cada hilo recibe una respuesta.

### El bucle de triaje

Cada ronda sigue el mismo bucle. Los hallazgos llegan como comentarios de revisión y como hilos de revisión, las conversaciones que empiezan en una línea del PR.

- **Recoge** todos los hallazgos: los comentarios de revisión y todos los hilos sin resolver.
- **Lee** cada uno entero antes de decidir. Resolverlos en bloque esconde lo que no leíste: encontramos un hallazgo de alta prioridad escondido solo porque el agente leyó antes todos los hilos.
- **Apunta un veredicto por hallazgo** en un registro, una tabla con el hallazgo, su veredicto y el motivo.
- **Agrupa** las correcciones en un solo push por ronda.
- **Responde y resuelve cada hilo,** también los descartados, con el veredicto y el motivo. Meses después, es la forma de saber por qué se descartó un hallazgo.

### Tres veredictos, y ASK

Cada hallazgo recibe exactamente uno de tres veredictos.

- **FIX_NOW:** rompe el objetivo declarado, o pertenece a una categoría que siempre se corrige.
- **DEFER_TO_ISSUE:** es real, pero queda fuera de la intención de este PR. Va a una issue de seguimiento que se entienda por sí sola.
- **DISCARD:** un detalle menor, una preferencia o un error del revisor. No conviertas los detalles menores en issues que nadie va a coger.

Cuando el agente no sabe qué veredicto aplicar, marca el hallazgo como ASK y espera. ASK no es un cuarto veredicto. Significa que decide una persona.

### El registro de S5 tras la ronda 1

Este es el registro del PR de S5 después de su primera ronda.

- **F1 · FIX_NOW.** El revisor de otro proveedor: "remove 42 --yes" con un id desconocido sale con código 0 y no imprime nada. Rompe el objetivo: el usuario cree que se borró un libro.
- **F2 · FIX_NOW.** El revisor de contexto limpio: ningún test falla si se borra la comprobación de --yes. Siempre se corrige: falta cobertura de comportamiento.
- **F3 · FIX_NOW.** El bot del PR: el nuevo método de borrado copia el bucle de buscar por id en vez de reutilizarlo. Siempre se corrige: duplicación que introduce este PR.
- **F4 · DEFER_TO_ISSUE.** El revisor de otro proveedor: después de borrar el libro más reciente, el siguiente add reutiliza su id. Es real, pero la issue lo deja fuera del alcance.
- **F5 · DEFER_TO_ISSUE, después de ASK.** El revisor de contexto limpio: un título con secuencias de escape de terminal podría falsear lo que imprime list. La seguridad nunca se descarta, pero en una herramienta local de un solo usuario el atacante ya controla el archivo. Decidió una persona, y fue a la misma issue de seguimiento.
- **F6 · DISCARD.** El bot del PR: renombrar --yes a --force. Una decisión ya tomada en la issue.

Seis hilos, seis respuestas, una issue de seguimiento, y cada veredicto se apoya en la intención.

### Categorías que siempre se corrigen

Estas se corrigen en el PR diga lo que diga la intención, porque ahora cuestan poco y más adelante mucho:

- **Seguridad o exposición de datos.** Nunca se descarta: se corrige, se aplaza con un motivo escrito o se pregunta a una persona.
- **Regresiones de rendimiento serias.**
- **Duplicación que introduce este PR.** Los agentes copian código con facilidad, y cada copia es una incoherencia futura.
- **Falta de cobertura de comportamiento.** Los tests tienen que poder fallar si se deshace el comportamiento de este PR.
- **Desviaciones de la arquitectura documentada,** como las reglas de AGENTS.md.

Lee también con atención los tests reescritos. Osmani avisa de que a veces los agentes cambian las comprobaciones de un test para que encajen con un comportamiento que se acaba de romper.

### Trampas de las herramientas

Nuestro bucle se rompió más veces por las herramientas que por el criterio:

- **Paginación.** GitHub devuelve como mucho 100 hilos de revisión por petición. Uno de nuestros PR tenía más de 100, y un agente que solo leyó la primera página dijo que todo estaba resuelto. Repite hasta que no queden páginas.
- **Fallos silenciosos.** Un comando para editar la descripción de un PR falló una vez sin dar error. Cuando un agente escribe en GitHub, haz que vuelva a pedir el resultado y lo compruebe.
- **Coste por push.** Un bot de revisión que se ejecuta en cada push multiplica el coste de la revisión por el número de pushes. Un motivo más para agrupar las correcciones por ronda (módulo 08).

### Ideas clave

- Un veredicto por hallazgo, ligado a la intención, y ASK cuando el agente no lo tiene claro.
- Las categorías que siempre se corrigen se corrigen diga lo que diga la intención.
- Un push por ronda y una respuesta en cada hilo.

## Parte 4 · Cerrar por decisión

<!-- minutes: 3 -->

> Las rondas de revisión tienen que converger. Cuando los hallazgos de alta prioridad dejan de bajar, más rondas no ayudan: para y decide.

### Cuenta los hallazgos de alta prioridad por ronda

Vigila un número: los hallazgos de alta prioridad (P0 y P1) por ronda.

Lo aprendimos por las malas. Un PR grande pasó por unas 20 rondas de revisión automática y más de 200 hilos. Sus hallazgos de alta prioridad fueron 8, 5, 3 y 0 en las cuatro primeras rondas, y después volvieron a subir a 3 y 4. Son cifras orientativas, no una referencia.

Después de la ronda 4 el bucle generaba sus propios hallazgos. Cada ciclo de CI y revisión tardaba unos 40 minutos, así que veinte rondas costaron más de una jornada de espera, además de nuestra atención cada vez que acababa una ronda.

### Cómo son los hallazgos derivados

Los hallazgos derivados salen del propio bucle de revisión, no del cambio original. Cuando la mayoría de los hallazgos de una ronda son de estos tipos, deja de empujar correcciones:

- **Consecuencias de las correcciones de la ronda anterior.** "La función auxiliar que extrajiste también debería manejar X." Si tu corrección rompió algo, arréglalo. Si el revisor quiere ampliar el código nuevo, eso es el PR creciendo.
- **Cosas aplazadas que vuelven con otras palabras.** "Los ids se reutilizan después de borrar" vuelve como "los ids no son estables entre remove y add". Responde con el enlace a la issue que ya existe.
- **Preguntas de producto disfrazadas de errores.** "¿Debería remove permitir deshacer?" es una decisión de producto.
- **Hipótesis que van más allá del contexto declarado.** Si son de seguridad, aplázalas con un motivo. Nunca las tires en silencio.
- **Revisores que se contradicen.** Una ronda pide excepciones y la siguiente, códigos de retorno. Decide una vez y añade la elección a "Decisiones ya tomadas".

### Cómo cerrar

Para el bucle de correcciones. Pide una evaluación exigente de si se puede fusionar o no, frente a la declaración de intención: ¿qué se le rompería a un usuario si hicieras merge ahora? Después:

- **Un registro final** que clasifique todos los hilos abiertos.
- **Una respuesta con la decisión en cada hilo,** y después resolverlo.
- **Una issue de seguimiento** para todo lo aplazado.
- **Una comprobación de que no se descartó ningún hallazgo de seguridad.**

El merge lo decide una persona.

Una regla práctica para empezar: si los hallazgos de alta prioridad no bajaron en las dos últimas rondas, para y decide. Ajústala a tu riesgo.

### Ideas clave

- Cuenta los hallazgos de alta prioridad por ronda. Cuando dejan de bajar, o la mayoría de los nuevos son derivados, para.
- Cierra con una evaluación de si se puede fusionar, un registro final y una issue de seguimiento.

## Parte 5 · Lo que se queda la persona

<!-- minutes: 5 -->

> Los agentes encuentran problemas. Las personas deciden qué importa, frenan la complejidad y son responsables del merge.

### Leer según el riesgo

Osmani ordena la revisión por riesgo, no por quién escribió el código: "A un modelo no se le puede avisar de madrugada ni se le pueden pedir cuentas por lo que publicó, así que el responsable es quien pulsa merge" (traducción propia).

Lo que hacemos es leer por capas:

- **Cada PR, siempre, en unos minutos:** la declaración de intención, el registro y la forma del PR: archivos, tamaño, dependencias nuevas, tests borrados o reescritos.
- **Código crítico, línea a línea:** modelo de datos y migraciones, autenticación y permisos, dinero, borrados y otras operaciones irreversibles, y las aportaciones de fuera del equipo, que siempre pueden esconder algo malicioso.
- **Lógica corriente:** los tests y las funciones de riesgo. Del resto, una muestra.
- **Fontanería,** como el parseo, el mapeo, la conexión entre piezas y el código generado: puede quedarse sin leer, pero solo porque existen tests, tipos, comprobaciones de CI y previews (módulo 03).

### Frena la complejidad

Mirar la forma incluye preguntarse si el cambio es proporcional al problema. Para DHH, es la mejor jugada de una revisión. Agentes que ya pasaron la revisión de otro agente reducen el código a la mitad en cuanto él dice que es demasiado complicado: "de verdad tienes que decirles: 'Hazlo más simple'" (traducción propia).

Un prompt para ello: "Esto parece demasiado complicado para lo que hace. Hazlo más simple: el mismo comportamiento, que pasen los mismos tests y menos piezas móviles. Enséñame qué quitaste y por qué era seguro quitarlo."

### Enseña al revisor con tus veredictos

Cada DISCARD del registro lleva un motivo. Si ese motivo no vuelve al revisor, el mismo falso positivo aparece en el siguiente PR, y en el otro, y cuesta tokens, rondas y atención. El arreglo es la ruta de promoción del módulo 04, aplicada al revisor: convertir los veredictos que se repiten en instrucciones de revisión.

Los revisores automáticos pueden leer esas instrucciones del repositorio. La revisión de código de Claude Code lee un archivo REVIEW.md en la raíz, con apartados como qué comprobar siempre y qué no señalar. El revisor de Codex en GitHub sigue un apartado "Code Review Rules" en AGENTS.md. Un revisor que hayas montado tú lee el archivo que le indiques.

Algunos de nuestros repositorios usan un agente propio como revisor de PR. Una vez por semana, una tarea recoge nuestras respuestas a sus comentarios en un archivo del repositorio, y el revisor lee ese archivo antes de cada revisión.

Tres cuidados:

- **"Fuera del alcance de este PR" no es "no lo señales nunca".** Los veredictos DEFER_TO_ISSUE no se convierten en reglas para dejar de señalar algo, y los de seguridad nunca.
- **Las instrucciones son una norma del equipo.** Cambian con un PR revisado (módulo 09).
- **Pódalas.** Quita una regla cuando el revisor deje de cometer ese error, como harías con AGENTS.md.

### Qué pide el lab 7

El lab 7 lleva un PR que aún no se ha fusionado por todo el bucle: tu PR de exportación, S4, que sigue abierto desde el lab 6. En tu propio repo, es un PR de 200 a 1.000 líneas cambiadas escrito por un agente. Un compañero, Tomás, le dejó seis notas, y entran en el registro como cualquier otro hallazgo. En un registro corto dentro del PR apuntas dos números por ronda, los hallazgos de alta prioridad y el tamaño del diff del código, empezando por la ronda 0, antes de ninguna revisión. Muestran si el bucle converge.

- **Escribe la declaración de intención.** Un agente hace el borrador y deja como preguntas lo que no puede saber del repositorio. Algunas respuestas solo las tiene el equipo, porque la issue es anterior a las últimas decisiones del equipo sobre la exportación. Se lo preguntas a Lena, en la Academy, y escribes tú el objetivo, el contexto, el alcance y las decisiones ya tomadas. El agente la pone al principio de la descripción del PR y después vuelve a pedir el PR para confirmar que está. Partes 2 y 3.
- **Pasa dos revisores,** cada uno en una sesión nueva en el worktree del PR, nunca la sesión que escribió el código ni la que hizo el borrador de la declaración. El primero tiene un contexto limpio, y puede ser del mismo proveedor que quien escribió. El segundo es el agente del otro proveedor, con el mismo prompt. Cada uno publica su revisión como un solo comentario en el PR. Si solo tienes un proveedor, el segundo es otra sesión limpia centrada en los tests y el manejo de errores, un montaje más débil que anotas en tu registro. Partes 1 y 2.
- **Monta el registro** en una sesión de triaje nueva, con todos los hallazgos de las dos revisiones, las seis notas de Tomás y todos los hilos sin resolver. El agente comprueba cada afirmación de Tomás contra el código, y marca como ASK lo que no tiene claro y cualquier corrección que añadiría una funcionalidad o una dependencia o haría crecer el diff de forma notable. Cada ASK lo decides tú. Cuando la declaración de intención no lo resuelve, preguntas antes a Lena. Ella te dice qué decidió el equipo, y el veredicto sigue siendo tuyo. Parte 3.
- **Corrige la ronda 1 de una vez:** un push, una issue de seguimiento con todo lo aplazado, el registro publicado en el PR y una respuesta en cada hilo antes de resolverlo. Parte 3.
- **Haz la ronda 2:** las dos revisiones y los hallazgos nuevos añadidos al registro. Los revisores no vuelven a sacar lo que el registro ya decidió, salvo que tengan pruebas nuevas, y el registro dice si cada hallazgo de la ronda 2 es derivado. Parte 4.
- **Cierra por decisión.** Si los hallazgos de alta prioridad no bajaron, o la mayoría de los de la ronda 2 son derivados, para aunque queden hallazgos. Si bajaron y quedan FIX_NOW reales, haz antes una tanda más. Parte 4.
- **Termina el informe y actúa según tu decisión tú:** la declaración de intención, tu decisión, la tabla de rondas, el registro y los revisores, en un archivo dentro del PR, con las dos revisiones de la ronda 1 en un segundo archivo. La decisión dice quién hace el merge, o por qué el PR sigue abierto. Después haces merge del PR o lo dejas abierto. Partes 4 y 5.

Está hecho cuando el PR muestra la declaración de intención con lo que te dijo Lena, las dos revisiones, un veredicto y un motivo para cada hallazgo, incluidas las notas de Tomás, y tu decisión, lo aplazado vive en una sola issue de seguimiento, los tests pasan, ningún hallazgo de seguridad es DISCARD, y el informe tiene los dos números de cada ronda. La reflexión pregunta qué veredicto habría sido distinto sin lo que te dijo Lena, y qué señal te dijo que pararas.

### Ideas clave

- Lee según el riesgo: siempre la forma, línea a línea el código crítico, y la fontanería sin leer solo donde la cubren las comprobaciones.
- Frena la complejidad: pide el mismo comportamiento con menos código.
- Devuelve al revisor los veredictos que se repiten, con un PR revisado.

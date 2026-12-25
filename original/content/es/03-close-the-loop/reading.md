---
title: "Cierra el ciclo · Lectura"
kind: reading
last_reviewed: 2026-11-30
---

# Módulo 03 · Cierra el ciclo

<!-- Versión escrita del módulo para Agentic Engineer Academy. Sus partes salen de la lección y del lab, no de los vídeos. Formato: docs/reading-format.md. -->

## Parte 1 · Que el agente compruebe su propio trabajo

<!-- minutes: 5 -->

> Un agente es tan fiable como las comprobaciones que puede ejecutar sobre su propio trabajo. Sin ellas, la comprobación eres tú.

### "Hecho", y no lo estaba

Le pides a un agente que añada una exportación a CSV en shelf, el pequeño proyecto de práctica que usas en los labs. Diez minutos después responde: "Hecho. La exportación funciona y todos los tests pasan". La exportación se rompe en cuanto un título lleva una coma. El agente nunca ejecutó el comando. Ejecutó dos archivos de tests de cuarenta, los dos que había editado.

No mentía. El trabajo parecía terminado, y esa era la única señal que tenía.

> Sin una comprobación que pueda ejecutar, "parece terminado" es la única señal disponible, y tú te conviertes en el ciclo de verificación (traducción propia).
>
> Buenas prácticas de Claude Code, la guía de Anthropic para su agente de programación.

Puedes ser ese ciclo para una sesión, no para cinco ni para veinte. Peter Steinberger, un ingeniero que lleva muchos agentes a la vez, llama a cerrar el ciclo "el gran secreto" (traducción propia): el agente tiene que poder probarse y depurarse a sí mismo. Andrej Karpathy, el investigador de IA que acuñó "vibe coding", lo dice al revés: los modelos automatizan lo que puedes verificar. **Mejores comprobaciones, más trabajo que puedes delegar.**

### Qué hace buena una comprobación

Una comprobación es cualquier cosa que devuelva una señal que el agente pueda leer: tests, un build, un linter, un script que compara la salida con un resultado esperado. Una buena es:

- **Ejecutable por el agente sin ayuda.** Sin botones que pulsar ni credenciales o VPN que no tenga.
- **Rápida.** Segundos, no una ejecución de 40 minutos en el servidor. Las comprobaciones lentas se acaban saltando.
- **Silenciosa cuando pasa, concreta cuando falla.** Una línea si pasa. Si falla: qué test, dónde, qué se esperaba y qué salió. Veinte líneas así valen más que 3.000 líneas de logs.
- **Determinista.** Un test inestable, que a veces falla sin motivo, le enseña al agente, y a ti, a ignorar los fallos.
- **Capaz de fallar.** Un test que pasa con el cambio y sin él no comprueba nada. De eso va la parte 2.

### Pide evidencia, no afirmaciones

No aceptes "todos los tests pasan" sin la salida. Pide el comando y lo que imprimió. Se revisa más rápido que volver a ejecutarlo todo, y sirve para las sesiones que no estabas mirando.

```prompt-weak
Añade exportación a CSV y asegúrate de que funciona.
```

```prompt-strong
Añade shelf export --format csv (issue S4). "Hecho" significa:
1. un test con un título que contiene una coma y unas comillas, escrito primero y visto fallar,
2. python3 -m unittest pasa, y pegas las tres últimas líneas,
3. ejecutaste el comando real contra un SHELF_PATH temporal y pegaste la salida.
Si no puedes cumplir alguno de estos puntos, dime cuál y por qué.
```

El prompt mejor dice qué significa "hecho" con cosas que puedes ver:

- **Un test para el caso que rompe,** visto fallar primero.
- **La salida de los tests y el comando real,** pegados. SHELF_PATH apunta shelf a un archivo temporal, lejos de tus datos reales.
- **Una vía de escape:** si una comprobación no se puede ejecutar, el agente lo dice.

### Haz que el código sea fácil de comprobar

El ciclo también da forma al código. En palabras de Steinberger, la necesidad de verificar "me empuja automáticamente hacia una arquitectura mejor" (traducción propia).

- **Primero, la línea de comandos.** Es lo más fácil de ejecutar y leer para un agente. Steinberger tenía un bug en una app de Mac que costaba reproducir a mano. Pidió al agente un pequeño comando de depuración que llamaba al mismo código, y el agente encontró el bug.
- **Logs que el agente pueda leer,** en un archivo o en el terminal, no solo en un panel.
- **Un solo comando local que ejecute todas las comprobaciones:** linter, tipos, build y tests. Nómbralo en tu archivo de instrucciones, el archivo que el agente lee al empezar cada sesión.
- **Envoltorios silenciosos para las herramientas ruidosas.** Si un build imprime miles de líneas, pide al agente un pequeño script que imprima una línea si va bien y solo los errores si falla.
- **Comprobaciones rápidas en cada cambio.** Los navegadores, las bases de datos reales y los servicios externos se ejecutan antes del pull request.

### Ideas clave

- Si el agente no puede ejecutar una comprobación, la comprobación eres tú.
- Pide evidencia, no afirmaciones.
- Da forma al código para que se pueda comprobar: línea de comandos, logs legibles, un comando que ejecute todas las comprobaciones.

## Parte 2 · Tests que pueden fallar

<!-- minutes: 5 -->

> Un test solo demuestra un cambio si falla sin él. Escríbelo primero, míralo fallar y, cuando no esté de acuerdo con el código, arregla el código.

### Primero en rojo

Escribe los tests en la misma sesión que el cambio, mientras el agente todavía tiene presentes la intención y los casos límite. Mejor aún, escríbelos primero. Simon Willison, un desarrollador que escribe sobre patrones de ingeniería agéntica, lo llama TDD rojo/verde (red/green), de test-driven development, desarrollo guiado por tests. El agente escribe el test, lo ejecuta y lo ve fallar (rojo). Después escribe el código hasta que el test pasa (verde). Como prompt basta con "Use red/green TDD".

El paso en rojo no es un ritual:

> Si te saltas ese paso, te arriesgas a construir un test que ya pasa y que, por tanto, no ejercita ni confirma tu nueva implementación (traducción propia).
>
> Simon Willison

Usamos rojo/verde para corregir bugs y para comportamientos bien especificados. Para trabajo exploratorio de interfaz, vale con tests justo después del cambio.

### Que falle por el motivo correcto

El lab 3 empieza aquí. Su tarea es la issue S6: el comando add de shelf tiene que rechazar un título vacío o en blanco y un estado desconocido, con el código de salida 2 y un mensaje de error exacto. Le pides a un agente que escriba solo los tests y enseñe que fallan. Haces commit de ellos por separado.

Los tests se convierten en la especificación. Fijan a propósito la redacción exacta: al agente que implemente S6 después no se la dirás, así que probablemente falle, y verás al hook de Stop de la parte 3 detectarlo.

Un test en rojo tiene que fallar porque el comando todavía acepta la entrada incorrecta. Si falla por una errata o un error de importación, está roto, no en rojo. Pide al agente que lo arregle.

### Demuestra que falla sin el cambio

La regla para cada cambio de comportamiento: **los tests tienen que fallar cuando se quita el cambio.** Deja el código como estaba, conserva los tests nuevos y ejecútalos. Si siguen pasando, no prueban el cambio.

El lab 3 te da los comandos de git stash para hacerlo antes del commit. Importan dos detalles:

- **Aparta también los archivos nuevos,** con la opción include-untracked. Muchos cambios solo añaden un archivo, y un stash a secas lo deja donde está. Los tests siguen pasando contra un código que creías haber quitado.
- **Si git dice "No local changes to save", no hagas pop.** No se apartó nada, y el pop recuperaría un stash antiguo que no tiene nada que ver.

### El trinquete de la verificación

Un trinquete solo gira en un sentido. Las comprobaciones también: **la verificación solo se endurece.** Cuando el cambio y la comprobación no están de acuerdo, se arregla el cambio, no la comprobación.

Un agente bajo presión encontrará todas las formas de relajar una comprobación: saltarse un test, hacer más vaga una aserción, bajar un umbral, reintentar un test inestable. Kent Beck, conocido por el desarrollo guiado por tests, cuenta "desactivando o borrando tests" entre las señales de que un agente hace trampas (traducción propia). Así que lee un test reescrito con más cuidado que uno nuevo.

A veces una comprobación está mal de verdad. Entonces lo decide una persona, en un cambio aparte y con una razón escrita.

En el lab 3, si el agente edita un test para que coincida con su propia redacción, páralo: "Revierte tus cambios en tests/. Los mensajes de los tests son la especificación".

```prompt-weak
Los tests fallan, arréglalos.
```

```prompt-strong
test_export_quotes_commas falla. Lee el fallo, decide si está mal el código o el
test, y dime cuál y por qué antes de cambiar nada. Si es el código, arregla el
código. No edites el test sin mi visto bueno.
```

El prompt mejor mantiene el test como referencia:

- **Pide primero un diagnóstico:** ¿el código o el test?
- **La decisión sobre el test sigue siendo tuya.**

### Di lo que no se ejecutó

La otra mitad del trinquete es informar con honestidad. "Los tests pasan", cuando la mitad no se pudo ejecutar, es peor que no informar. Pedimos una sección corta titulada Verification:

- **Ran:** python3 -m unittest. Ran 41 tests, OK.
- **Ran:** shelf export --format csv on a temporary file. Output below.
- **Not run:** export with Windows line endings. No Windows machine here.

Escribe las dos reglas en tu archivo de instrucciones: nunca debilitar una comprobación para que pase, y decir siempre lo que no se ejecutó.

### Ideas clave

- Escribe el test primero y míralo fallar por el motivo correcto.
- Demuestra que los tests fallan sin el cambio, archivos nuevos incluidos.
- Arregla el cambio, no la comprobación, y di lo que no se ejecutó.

## Parte 3 · Reglas en código, no en prosa

<!-- minutes: 5 -->

> Una regla escrita en el archivo de instrucciones es un consejo, y el agente se la puede saltar. Cuando una regla se salta una y otra vez, conviértela en una comprobación que se ejecute siempre.

### La prosa es un consejo

Un agente que lleva mucho rato en una sesión larga todavía puede saltarse la línea 143 de un archivo de instrucciones. Un **hook** no se puede saltar: es un comando que la herramienta del agente ejecuta sola en un momento fijo, por ejemplo después de una edición o cuando el agente intenta parar.

> A diferencia de las instrucciones de CLAUDE.md, que son orientativas, los hooks son deterministas y garantizan que la acción ocurre (traducción propia).
>
> Buenas prácticas de Claude Code. CLAUDE.md es el archivo de instrucciones de Claude Code.

### La escalera

Una regla puede vivir en cinco sitios. Cada peldaño cuesta más de construir y garantiza más.

#### 1 · Un prompt

Este turno, quizá. Para restricciones puntuales.

#### 2 · El archivo de instrucciones

Se lee en cada sesión y normalmente se sigue. Para convenciones y cómo verificar.

#### 3 · Un hook

Se ejecuta siempre. Para "los tests pasan antes de parar".

#### 4 · Una comprobación en la CI

La CI ejecuta comprobaciones en cada pull request. No se hace merge de nada que no las pase. Para reglas de las que dependen otras personas.

#### 5 · Protección en el servidor

Aguanta aunque todo lo anterior se esquive. Para ramas protegidas y secretos.

Nuestra regla: **si una regla se salta dos veces, añade una comprobación en lugar de más prosa.** Mitchell Hashimoto, un ingeniero que escribe sobre cómo adoptar agentes, lo llama harness engineering: "cada vez que ves que un agente comete un error, te tomas el tiempo de diseñar una solución para que el agente no vuelva a cometerlo nunca" (traducción propia). El curso llama **guarda** a una comprobación así.

### Un mensaje de error es un prompt

El agente lee el mensaje de una guarda y actúa en consecuencia. Di qué se ha roto, por qué existe la regla y cómo arreglarlo.

```prompt-weak
Validation failed.
```

```prompt-strong
kb/ACTIVE.md has 134 lines; the budget is 100. Remove tracks that shipped
and move detail into the linked issue. Don't merge rows to save lines.
```

El mensaje mejor funciona como una instrucción:

- **Qué se ha roto,** frente al límite.
- **Cómo arreglarlo,** y el arreglo equivocado que hay que evitar.

Protege lo mecánico: formatos, enlaces, operaciones prohibidas, secretos. No construyas herramientas para comprobar si un texto sigue siendo verdad. Cuestan más de lo que ahorran.

### El hook de Stop del lab 3

En el lab 3 añades un hook de Stop: ejecuta tus tests cada vez que el agente intenta terminar su turno. El lab lo llama la puerta (gate). Si los tests fallan, el script sale con el código 2, que le dice a Claude Code que el agente todavía no puede parar. El agente recibe como motivo lo que imprimió el script, y sigue trabajando.

El lab te da el script y la configuración. Cinco detalles importan más:

- **Código de salida 2, no 1.** Con el 1, el agente para igualmente y tú solo ves un aviso.
- **Envía el final de la salida,** no el log entero. Cada línea cuesta tokens en cada reintento.
- **Un hook roto deja pasar todo.** Una ruta equivocada o un script sin permiso de ejecución no bloquean nada, y el agente para.
- **Prevé la salida.** Claude Code se rinde tras 8 bloqueos seguidos. El script del lab se rinde a los 3 y te avisa. Codex no documenta ningún límite, así que allí el del script es el único.
- **Que sea rápido.** Se ejecuta al final de cada turno, incluso cuando el agente solo ha respondido una pregunta.

Codex admite el mismo hook, en su propio archivo de configuración. Solo ejecuta un hook nuevo después de que lo revises y lo apruebes.

### Por qué el lab lo hace así

- **Instalas la puerta a mano, no con el agente.** En ese momento los tests están en rojo a propósito. Un agente que creara la puerta quedaría bloqueado por ella en ese mismo turno. Por el mismo motivo, cierras la sesión que escribió los tests en rojo antes de instalar la puerta.
- **Haces fallar la puerta antes de fiarte de ella.** Le pasas al script un evento de parada falso y lees el código de salida: 2 en tu rama con los tests en rojo, 0 en main.
- **Le dices al agente que no ejecute los tests.** Es a propósito, para que la puerta tenga algo que detectar. Cuenta cuántas veces bloquea al agente. Si la puerta se queda callada en la primera parada, lo más probable es que el agente haya leído los tests: apartas el cambio y le das la misma tarea a una sesión nueva, hasta que veas un bloqueo.
- **Tres commits separados:** los tests en rojo, la puerta y después el código. El historial demuestra que el agente nunca tocó los tests. Después haces tú el merge del pull request, y todos los labs siguientes heredan la puerta.
- **Construyes una segunda guarda a partir de una regla que solo conoce el equipo.** Lena, que lidera el equipo de Shelf, conoce una regla que los agentes se saltan una y otra vez, por qué existe y qué debería hacer un agente en su lugar. Tu agente no puede preguntarle: lo haces tú, y el mensaje de la guarda lleva sus respuestas al siguiente agente que rompa la regla.

### Ideas clave

- La prosa es un consejo. Una regla saltada dos veces se convierte en una guarda.
- El mensaje de una guarda dice cómo arreglar el problema.
- Un hook de Stop bloquea con el código 2, envía el final de la salida y es rápido.
- Haz fallar una guarda antes de fiarte de ella.

## Parte 4 · Cuánta libertad darle

<!-- minutes: 4 -->

> Las reglas de permisos guían a un agente que coopera. Solo el sistema operativo y el servidor las imponen. Sáltate los permisos solo donde no haya nada que robar.

### Tres niveles

| | Permitir | Preguntar | Denegar |
|---|---|---|---|
| | Se ejecuta sin preguntar. | Espera tu sí. | No se ejecuta nunca. |
| Ejemplos | Tests, linter, leer el estado y el historial de git | Hacer push, abrir un pull request o hacer merge, migraciones de base de datos | Leer archivos de secretos, hacer force-push |
| Por qué | Seguro y frecuente | Lo ven otros, o es difícil de deshacer | Ninguna tarea lo necesita |

Preguntar por acciones seguras y frecuentes solo te entrena para pulsar "sí". En Claude Code los niveles van en el archivo de configuración del proyecto. El extra opcional del lab 3 te pide configurarlos.

### Las reglas comparan texto, no acciones

Una regla que deniega git push no detiene git -C . push, porque el texto es distinto. Una regla que deniega leer el archivo de secretos no detiene un script que lo abre. **Las reglas de permisos no son una frontera de seguridad.** Para eso hace falta un sandbox del sistema operativo y protección en el servidor.

### Demasiadas preguntas

> Los usuarios de Claude Code aprueban el 93 % de las solicitudes de permiso (traducción propia).
>
> Anthropic

A partir de la décima pregunta estás pulsando, no revisando. Cuatro salidas, de la más segura a la más arriesgada:

#### 1 · Preaprobar el nivel seguro

Para que las preguntas que quedan signifiquen algo.

#### 2 · Un sandbox

El sistema operativo limita a qué archivos y direcciones de red pueden llegar los comandos. Anthropic cuenta que internamente redujo un 84 % las preguntas de permisos.

#### 3 · Un modelo que aprueba por ti

Como el modo auto de Claude Code. Anthropic cuenta que se le escapa el 17 % de las acciones que van más allá de lo que pediste. No sustituye a una revisión humana cuidadosa en sistemas críticos.

#### 4 · Saltarse los permisos del todo

Solo en un contenedor o una máquina virtual sin credenciales que te importen.

### Las copias de seguridad deshacen un borrado, no un robo

Steinberger llegó a ejecutar su agente sin preguntas de permisos en su propia máquina, confiando en copias de seguridad cada hora. En agosto de 2025, un ataque llamado s1ngularity enseñó el riesgo. Versiones maliciosas de los populares paquetes nx de JavaScript ejecutaron las herramientas de IA en las máquinas de los desarrolladores con las preguntas de permisos desactivadas, buscaron secretos y los publicaron. Nadie escribió un prompt malo. Lo hizo la instalación de una dependencia. Ninguna copia de seguridad recupera un token de acceso filtrado.

### La trifecta letal

Willison llama **trifecta letal** al riesgo que hay detrás: un agente con acceso a datos privados, expuesto a contenido del que no se puede fiar y capaz de sacar datos. Una sesión de programación suele tener las tres:

- **Datos privados:** tokens de acceso y archivos de secretos en disco.
- **Contenido no confiable:** issues, páginas web, código de dependencias.
- **Una vía para sacar datos:** la red.

Quita al menos una. Un contenedor sin secretos, por ejemplo, quita los datos privados.

### Lo que no negociamos

- Nada de saltarse permisos en una máquina con credenciales.
- Los agentes que trabajan sin supervisión lo hacen en un entorno aislado, sin secretos de producción.
- Todo lo que necesita privilegios de producción lo ejecuta una persona, aunque lo haya preparado un agente.
- Los agentes nunca hacen merge.

### Ideas clave

- Permite lo seguro, pregunta por lo que ven otros o es difícil de deshacer, deniega lo que ninguna tarea necesita.
- Las reglas de permisos guían. Los sandboxes y los servidores las imponen.
- Quita al menos una pata de la trifecta letal.

## Parte 5 · Comprobaciones que no engañan

<!-- minutes: 5 -->

> Un test puede pasar y aun así estar mal. Usa datos que varíen como en producción, comprueba en un entorno real, deja los datos estructurados al código y vuelve a leer los resultados.

### Datos que varían como en producción

Un informe tenía que dejar fuera los proyectos archivados. El código olvidó el filtro. Los tests pasaban, porque todos los proyectos de los datos de prueba estaban activos. **Los datos de prueba estaban de acuerdo con el bug.** Los datos de prueba, también llamados fixtures, tienen que incluir cada valor que cambie el resultado.

```prompt-weak
Escribe tests para el informe de proyectos.
```

```prompt-strong
Escribe tests para el informe de proyectos. Primero enumera todos los valores
que toma status en producción (active, paused, archived). Incluye al menos un
fixture por cada valor que cambie el resultado, y comprueba que los proyectos
archivados quedan excluidos. Usa rojo/verde: enséñame el test de exclusión
fallando antes de añadir el filtro.
```

El prompt mejor hace que los datos se parezcan a producción:

- **Primero enumera los valores reales.**
- **Cubre el caso que el filtro tiene que excluir,** y lo ve fallar primero.

Lo mismo vale para el entorno que recibe cada pull request para hacer pruebas, su previsualización: datos falsos pero realistas, y ningún comportamiento especial. Una previsualización que se comporta distinto no verifica nada.

### Compruébalo donde va a funcionar

Un buen entorno local detecta la mayoría de los problemas. Se le escapan los que solo existen en uno real: infraestructura, red, inicio de sesión, servicios externos, volúmenes reales. Así que deja que el agente también despliegue en un entorno de desarrollo con el script del equipo, use la aplicación como lo haría un usuario, con una herramienta del navegador, y lea los logs cuando algo falle.

```prompt-weak
Despliégalo y comprueba que funciona.
```

```prompt-strong
Los tests pasan en local. Despliega esta rama en el entorno de desarrollo con
scripts/deploy-dev.sh y espera a que diga que está operativo. Después abre la
aplicación en el navegador, entra con la cuenta de pruebas, exporta una lista
con un título que contenga una coma y abre el archivo. Pega el resultado y
cualquier error de consola o de servidor que hayas visto. No toques ningún
otro entorno.
```

El prompt mejor es una comprobación completa, de principio a fin:

- **Usa la aplicación como lo haría un usuario,** con el caso que rompe.
- **Pide lo que vio,** errores incluidos, y se queda en un solo entorno.

**Producción, solo lectura.** Dejar que el agente lea los logs de producción acelera mucho el diagnóstico. Hazlo solo con su propia identidad, sin poder cambiar nada, y solo si las políticas de tu empresa lo permiten. Los logs contienen datos personales y texto que puede escribir cualquiera, así que deja esa sesión sin ninguna vía para sacar datos.

### Que el código se ocupe de los datos estructurados

Los modelos son buenos convirtiendo texto desordenado en estructura. Son poco fiables copiando 400 números, y no puedes saber en qué tres se equivocaron. **Pide al agente que escriba el programa, no que sea el programa.**

```prompt-weak
Aquí tienes hours.csv y projects.csv. Dame el total de horas por proyecto en agosto.
```

```prompt-strong
Escribe un script que cruce hours.csv y projects.csv e imprima el total de horas
por proyecto para un mes dado. Añade tests con un proyecto sin horas y con un
proyecto cuyo nombre solo cambia en mayúsculas y minúsculas. Ejecútalo para
agosto y pega la salida. No calcules tú ningún total.
```

El prompt mejor pasa los números al código:

- **Un script con tests hace las sumas.**
- **El agente no calcula nada él mismo.**

### Vuelve a leerlo

Las herramientas fallan en silencio. Hemos visto un comando que edita la descripción de un pull request decir que había funcionado y no cambiar nada. Cuando un agente escribe a través de una herramienta, tiene que volver a leer el resultado y confirmar que el cambio está ahí.

### Qué pide el lab 3

En el lab 3 añades una puerta a tu copia de shelf: un hook de Stop que no deja al agente terminar su turno mientras los tests fallen. Después le das una tarea al agente, le dices que no ejecute los tests y ves cómo la puerta lo hace volver a arreglar el código.

Has terminado cuando:

- **Los tests pasan,** y hay más que al empezar.
- **La rama tiene tres commits:** los tests en rojo, la puerta y el código.
- **El agente nunca cambió los tests.**
- **Viste la puerta bloquear,** a mano y al menos una vez con el agente.
- **Sin el código nuevo, los tests fallan.**
- **El registro propio de la puerta está en el pull request,** sin tocar a mano, con una sesión que bloqueó y luego dejó pasar.

La parte 2 prepara los tests. La parte 3, la puerta.

### Ideas clave

- Los datos de prueba varían donde varía producción.
- Comprueba primero en local, después en un entorno real, como lo haría un usuario.
- Los datos estructurados son cosa del código.
- Después de escribir a través de una herramienta, vuelve a leer el resultado.

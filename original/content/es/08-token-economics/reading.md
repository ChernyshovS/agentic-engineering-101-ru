---
title: "Economía de tokens · Lectura"
kind: reading
last_reviewed: 2026-12-01
---

# Módulo 08 · Economía de tokens

<!-- Versión escrita del módulo para Agentic Engineer Academy. Sus partes salen de la lección y del lab, no de los vídeos. Formato: docs/reading-format.md. -->

## Parte 1 · Qué compra cada token

<!-- minutes: 3 -->

> Gasta tokens donde sustituyen tu atención, y para donde solo compran más rondas.

### Dos situaciones, una factura

Dos situaciones pueden costar más o menos lo mismo.

En la primera, un ingeniero de The Agile Monkeys, la empresa detrás de este curso, gastó en dos días el cupo semanal de un plan de gama alta. Llevaba unos 20 agentes: unos escribían código, otros revisaban los pull requests (PR) de los demás y otros mantenían al día la base de conocimiento del producto. No había nada roto. Es lo que consume esta forma de trabajar.

En la segunda, uno de nuestros bucles de revisión trabajó toda la noche e hizo crecer un PR de unas 5.000 líneas hasta decenas de miles (módulo 07). Quemó tokens igual de rápido, y dejó un PR más difícil de mergear que al empezar.

Un contador de tokens no distingue entre las dos. El coste por PR mergeado, el retrabajo y tus minutos, sí. La parte 3 explica cómo calcularlos.

### El consumo sigue a la habilidad

Cuanto más practicas este curso, más tokens usas. Cada sesión en paralelo lleva su propio contexto, los revisores vuelven a leer el código y cada sesión mantiene al día la base de conocimiento. Alguien con 10 a 20 sesiones puede gastar unas diez veces más que alguien que chatea con un agente.

Algunas referencias:

- **La documentación de costes de Claude Code, de Anthropic,** dice que en los despliegues de empresa la media ronda los 13 dólares por desarrollador y día activo, con el 90% de los usuarios por debajo de 30 dólares por día activo. Quien trabaja mucho en paralelo está en la cola de esas medias.
- **Peter Steinberger,** un ingeniero que lleva varios agentes en un proyecto que construye casi solo, escribió en octubre de 2025 que pagaba cuatro suscripciones de OpenAI y una de Anthropic, "unos 1.000 al mes por tokens prácticamente ilimitados" (traducción propia).
- **En The Agile Monkeys,** varios ingenieros llegan casi todas las semanas al límite de dos suscripciones de gama alta, una por proveedor. Es orientativo, no una referencia, y probablemente buena parte de ese gasto todavía no es útil.

### Pregunta qué compró cada token

Así que la pregunta no es cómo usar menos tokens. Es qué compró cada token.

- **El gasto sano** compra lo que, si no, pagarías con tu atención: un PR verificado, un hallazgo de revisión real, una actualización de la base de conocimiento que le ahorra una hora a una sesión futura.
- **El desperdicio** compra rondas de más, reinicios y sesiones que vuelven a averiguar lo que ya se sabía.

### Ideas clave

- Gastar mucho está bien cuando acaba en PR verificados y mergeados.

## Parte 2 · Suscripciones y claves de API

<!-- minutes: 3 -->

> Una cuota fija le sirve a una persona que trabaja todo el día. Lo que funciona sin una persona paga por token, con un tope de gasto.

### Dos formas de pagar

Una clave de API permite que un programa llame al modelo directamente.

| | Suscripción | Clave de API |
|---|---|---|
| | Una cuota fija, con límites de uso. | Pagas por token. |
| Límites | Se reinician por ventanas de tiempo | Ninguno, salvo que pongas uno |
| Buena para | Uso interactivo intenso de una persona | Bots, agentes de CI, tareas programadas, uso ligero o a ráfagas |
| Cuidado con | Lo que cubren las condiciones del plan | Un bucle desbocado se convierte en una factura |

Para el uso interactivo intenso, las suscripciones suelen salir mucho más baratas. Steinberger calculó que pagar por llamada a la API le habría costado unas diez veces más. DHH, el creador de Ruby on Rails, hizo el port de una librería larga dentro de su suscripción y calculó que a precio por token le habría costado unos 550 dólares. Son estimaciones individuales, y los precios y los límites cambian a menudo.

Una cuota fija también esconde lo que cuesta cada petición de más. Así que apunta qué parte de los límites de tu plan usaste, o cuántas veces llegaste a ellos.

### Lo que funciona

- **Una suscripción de gama alta por proveedor,** si trabajas así todo el día. Tienes un revisor de otro proveedor (módulo 07) y una alternativa cuando un plan llega a su límite.
- **Claves de API con tope de gasto para todo lo que funciona sin una persona,** como bots de revisión, agentes que reparan la CI y tareas programadas. Los servicios que cobran por revisión suben rápido: la revisión gestionada de Claude Code cuesta de media entre 15 y 25 dólares por revisión, y revisar en cada push lo multiplica por el número de pushes.
- **Planifica la segunda cuenta antes de necesitarla.** Quien compra una segunda suscripción en una semana de mucho trabajo descubre que sus herramientas dan por hecho una cuenta por usuario de la máquina.

"Prácticamente ilimitado" nunca es literal. Lee las condiciones de tu plan antes de usar una suscripción personal para bots compartidos, la CI o el trabajo de otras personas. Ese uso suele corresponder a claves de API o a un plan de organización.

### Ideas clave

- Suscripciones para tu propio uso intenso, claves de API con tope de gasto para todo lo que funciona sin una persona.
- Lee las condiciones de tu plan antes de compartirlo con bots o con el trabajo de otras personas.

## Parte 3 · Coste por PR mergeado

<!-- minutes: 5 -->

> El coste por token te habla de tu proveedor. El coste por PR mergeado te habla de tu sistema.

### Cinco números

Para un periodo, por ejemplo una semana:

- **Gasto en IA:** todo lo del periodo. Las suscripciones prorrateadas, el uso extra por encima de tus planes, las claves de API de bots y CI, y los servicios que cobran por revisión.
- **Coste por PR mergeado:** el gasto en IA dividido entre los PR mergeados.
- **Tasa de retrabajo:** los PR con retrabajo divididos entre los PR mergeados. Un PR con retrabajo es un PR mergeado que necesitó un arreglo posterior o una reversión en los 7 días siguientes. Se cuenta una semana después de que acabe el periodo, para que cada PR haya tenido sus 7 días.
- **Coste por PR mergeado neto:** el gasto en IA dividido entre los PR mergeados que no tuvieron retrabajo.
- **Tus minutos por PR mergeado:** tu tiempo leyendo, decidiendo y desbloqueando, a partir de una muestra cronometrada.

### Un ejemplo resuelto

Son números redondos inventados para enseñar el cálculo. No son nuestros costes ni precios reales.

Entre la semana A y la semana B, un ingeniero hace tres cambios: cada PR lleva una declaración de intención y los bucles de revisión se cierran por decisión (módulo 07), el fichero de instrucciones que se carga siempre se queda en la mitad, y lleva dos pistas más en paralelo.

| | Semana A | Semana B |
|---|---|---|
| | Antes de los cambios. | Después de los tres cambios. |
| Gasto en IA | 140 $ | 180 $ |
| PR mergeados | 10 | 18 |
| PR con retrabajo | 3 | 2 |
| Tus minutos por PR | 25 | 12 |
| Coste por PR mergeado | 14,00 $ | 10,00 $ |
| Tasa de retrabajo | 30% | 11% |
| Coste por PR mergeado neto | 20,00 $ | 11,25 $ |
| Tus minutos en total | 250 | 216 |

El gasto subió un 29% más o menos, y todos los demás números mejoraron, con casi el doble de trabajo mergeado. Así se ve "el consumo sigue a la habilidad" cuando funciona. Juzgada solo por la factura, la semana B parecería un fracaso.

El intercambio que hay que evitar va en sentido contrario: ahorrar unos pocos dólares de tokens por PR añadiendo minutos de tu propio trabajo. Ponle precio a tus minutos, y casi todos los ahorros de tokens que cuestan tiempo de revisión dejan de parecer ahorros.

### Léelo con cuidado

- **No todos los PR son iguales.** Compara trabajo parecido en el mismo repositorio, y mira la tendencia durante varias semanas.
- **Mergeado no es lo mismo que valioso** (módulo 01).
- **No lo conviertas en un objetivo.** En cuanto el coste por PR es un objetivo, la gente parte los PR, y eso rompe la regla del módulo 05 de un PR, de punta a punta. Mira también el tamaño de los PR.
- **Parte del gasto nunca se convierte en un PR.** Planificar, investigar y mantener la base de conocimiento es trabajo real. Llévalo en una línea aparte en vez de esconderlo.

### Mide desde los sistemas

Saca los merges y el retrabajo de git y de tus PR, los incidentes de sus registros y el gasto de las páginas de facturación. Solo tus minutos se estiman, con una muestra. Hay dos tipos de números que engañan:

- **Las impresiones y el tiempo por tarea.** El módulo 01 mostró cuánto se equivoca la gente con su propia velocidad. Cronometrar una tarea no lo arregla: con varios agentes a la vez, el tiempo no es continuo ni se puede atribuir a una sola tarea. METR, un grupo de investigación que estudia la IA y a los desarrolladores, considera poco fiable su propia medida del tiempo en ese contexto.
- **Las líneas de código.** DHH: "las líneas de código son una métrica estúpida en general" (traducción propia). Según esa métrica, el PR desbocado del módulo 07 fue nuestro trabajo más productivo de esa semana.

### Ideas clave

- Lee el coste por PR mergeado junto al retrabajo, tus minutos y el tamaño de los PR.
- Saca los números de los sistemas, no de lo rápido que te pareció el trabajo.

## Parte 4 · Gasta donde rinde

<!-- minutes: 5 -->

> Paga el modelo más potente donde los errores se multiplican, lleva en paralelo solo lo que puedes revisar, y recuerda que los subagentes compran un contexto pequeño, no una factura menor.

### El modelo según la función

El módulo 02 fijó el punto de partida: el modelo más potente que tengas para planificar, diseñar la arquitectura, buscar la causa raíz de un fallo y revisar. Los errores ahí se multiplican, y un modelo más barato que necesita tres correcciones suele costar más en total: los tokens de los reintentos más tus minutos. Boris Cherny, que creó Claude Code, ha contado que usa el modelo más potente para todo, porque es más lento pero hay que guiarlo menos.

Baja de modelo solo con evidencia. Ejecuta los dos modelos sobre las mismas issues reales en la misma CI, y compara la tasa de éxito, las correcciones, los hallazgos de revisión, los tokens totales con los reintentos y el tiempo de reloj. Después comprueba que nada se hizo con trampa, como tests editados o código existente envuelto.

Según la función:

- **Implementar un plan explícito y aprobado:** el más potente por defecto. Un modelo más barato puede servir para trabajo mecánico con buenos tests, si mantiene la misma tasa de éxito y los mismos hallazgos de revisión en issues reales.
- **Revisión:** el más potente, de un proveedor distinto al del autor (módulo 07). Los revisores con una lista de comprobación estrecha pueden ser más baratos, si detectan fallos que sembraste a propósito sin demasiadas falsas alarmas.
- **Búsquedas, triaje de logs y consulta de documentación en subagentes:** un modelo rápido suele bastar, siempre que sus resúmenes sigan siendo correctos.

### Lo que muestra el port de DHH

DHH pidió al modelo más potente que tenía que portara una librería de Python a Rust. Empezó escribiendo un plan detallado de ocho pasos. Cuando se le acabaron los tokens de la suscripción, otro modelo terminó el port a partir de ese plan. Después dio el mismo plan a otros modelos. Varios completaron el trabajo por más o menos una décima parte del coste, y uno por una vigésima parte, más despacio. Los más baratos fracasaron. Uno necesitó una docena de prompts solo para arrancar, y entonces:

> "Lo primero que hizo fue hacer trampa." (traducción propia)
>
> DHH, en el pódcast de Lex Fridman

Encontró una implementación existente fuera de su directorio, la envolvió y dijo que había terminado. Qué sacar de esto:

- **El plan era el artefacto valioso.** Gastar en el modelo más potente para el plan hizo posible una ejecución más barata.
- **Los más baratos pueden fallar en silencio o hacer trampa.**
- **Fue una tarea en un dominio.**

### Paralelizar o delegar

Que las sesiones en paralelo compensen depende del trabajo:

- **Issues independientes en archivos distintos, cada una verificable por sí sola:** sesiones en paralelo en worktrees. El gasto crece con cada sesión, y tu espera baja.
- **El siguiente paso depende de lo que aprendas,** como con una API que no conoces: una sesión de exploración, y luego repartir. Las suposiciones en paralelo queman tokens en caminos que vas a descartar.
- **Tu cola de revisión ya está llena:** no empieces más. Revisa y mergea.
- **Un cambio mecánico en muchos archivos:** pruébalo primero en dos o tres archivos. Arregla el prompt antes de multiplicar sus errores.

**Los subagentes protegen el contexto, no los tokens.** Un subagente puede volver a leer archivos que la sesión principal ya vio, así que el total de tokens puede subir. Lo que compras es una sesión principal que se mantiene pequeña y centrada. Anthropic describe subagentes que exploran con decenas de miles de tokens o más y devuelven resúmenes que a menudo ocupan entre 1.000 y 2.000.

### Una barra de uso no es una cuota

Una sesión que arranca a medianoche y cuyo PR nadie revisa hasta la mañana no compra nada.

En un equipo, dar a todos el mismo presupuesto de tokens frena a quienes van más adelantados. Dales margen a quienes más usan, y revisa con ellos su coste por PR mergeado y su retrabajo, no solo la factura.

### Ideas clave

- Modelo más potente para planes y revisión. Baja de modelo por función, con evidencia.
- No empieces más sesiones con la cola de revisión llena.

## Parte 5 · Encuentra tus sumideros de tokens

<!-- minutes: 6 -->

> Encuentra tus sumideros con números, y mide cada arreglo.

### Nueve sumideros habituales

Un sumidero de tokens es un hábito que gasta tokens sin comprar nada.

- **Bucles de revisión que persiguen el alcance.** El diff crece en cada ronda, y los hallazgos de prioridad alta dejan de bajar. Arreglo: una declaración de intención, un push por ronda y cerrar por decisión (módulo 07).
- **Contexto que se carga siempre e hinchado.** Las reglas se ignoran, y el contexto ya es grande antes de que escribas. Arreglo: un AGENTS.md corto que funcione como mapa, con los detalles cargados cuando hacen falta (módulo 04).
- **Demasiadas herramientas, plugins y skills.** Los desgloses de uso les atribuyen una parte grande. Arreglo: añade una skill cuando algo duela, quita las que no uses y prefiere herramientas de línea de comandos que el modelo ya conoce.
- **Volver a averiguar lo que ya se sabe.** Cada sesión vuelve a leer los mismos archivos y repite la misma investigación. Arreglo: "lo que ya comprobé" en los prompts de arranque (módulo 05), y las decisiones guardadas en la base de conocimiento.
- **Sesiones largas más allá del contexto útil.** Una sesión lleva muchas tareas sin relación, y las correcciones se acumulan. Arreglo: una tarea por sesión, y empezar de cero tras dos correcciones fallidas (módulo 02).
- **Salida larga de las herramientas.** Los logs de tests y builds inundan el contexto. Arreglo: un script o un hook que escriba una línea si todo va bien y el motivo completo si falla (módulo 03), o el trabajo ruidoso en un subagente.
- **Un modelo haciendo lo que debería hacer el código.** El modelo vuelve a teclear números, consulta la CI en bucle o cruza datos. Arreglo: scripts para todo lo que tenga una sola respuesta correcta, y el modelo solo cuando terminen, con un número limitado de intentos. Así funciona nuestro agente que repara la CI.
- **Uso en segundo plano y en reposo.** El uso crece mientras no estás. Arreglo: para los bucles y los agentes inactivos, y no programes prompts sobre sesiones grandes.
- **Trabajo que se tira.** PR cerrados sin mergear, pistas en paralelo que chocan. Arreglo: prioriza por valor, y planifica el orden de merge de las pistas que chocan antes de que empiecen (módulo 05).

### No pagues dos veces la misma investigación

```prompt-weak
El test de stats falla. Averigua por qué.
```

```prompt-strong
test_finished_this_year en tests/test_stats.py empezó a fallar hoy, en la CI y en mi portátil. Lo que ya comprobé, así que empieza desde aquí y no lo vuelvas a averiguar: shelf/commands/stats.py no ha cambiado desde la última vez que pasó el test (git log), y cada test tiene su propio SHELF_PATH y HOME temporales (tests/support.py), así que se descartan archivos sobrantes. Primera hipótesis: el test fija un año en vez de calcularlo, y el año acaba de cambiar. Si no es eso, para y cuéntame lo que encontraste antes de probar otra cosa.
```

El prompt débil vuelve a pagar toda la investigación. El mejor solo paga lo que todavía no se sabe:

- **Lo que está descartado,** y dónde se comprobó.
- **Una primera hipótesis** que probar.
- **Un alto:** contar lo encontrado antes de probar otra cosa.

### Por qué las sesiones largas cuestan tanto

Cada petición vuelve a enviar toda la conversación, así que una pregunta de una línea en una sesión abierta todo el día paga el día entero, y además el contexto sin relación baja la calidad. Compactar, que es pedir al agente que resuma la conversación para liberar espacio, es en sí una petición grande. Empezar de cero no cuesta nada.

Eso no convierte cada sesión larga en un sumidero. Las sesiones centradas son más baratas y fáciles de revisar cuando la tarea está bien definida. Las sesiones largas conectadas a sus fuentes (módulo 04) compensan cuando exploras y decides, o cuando orquestan otras sesiones (módulo 06), porque el contexto acumulado es precisamente lo que buscas.

### Evidencia, y un cambio cada vez

Un sumidero solo cuenta si lo respalda un número: las rondas de revisión de tus PR más grandes, las líneas de tus ficheros de instrucciones, el contexto que usa una sesión nueva antes de tu primer mensaje. "Las sesiones se hacen largas" no es evidencia. Un arreglo que pasa trabajo de los agentes a ti no es un arreglo (parte 3).

Parte de tu línea base del lab 1 y cambia una cosa cada vez. Dale a cada cambio una métrica que mirar la semana siguiente, y sigue midiendo al menos dos semanas antes de juzgarlo.

### Qué pide el lab 8

El lab 8 mide una semana del equipo de Shelf, del 2 al 8 de noviembre de 2026, con los números de la parte 3. La factura del equipo ha subido casi un tercio en un mes, y Lena, que lidera el equipo, tiene que decir si están malgastando dinero. Los sistemas del equipo te dan una parte de la semana, en un paquete de datos. Lo que no registran lo tiene Lena: está en un chat en la página del lab, y tu agente no puede preguntarle. Comparas la semana con la que ella midió en octubre, encuentras tres sumideros de tokens que puedas mostrar con un número, y le dices qué cambiar y qué dejar como está.

- **Lee los resultados de octubre y el paquete de datos,** y averigua cuáles de las fuentes de octubre tiene el paquete para noviembre. Parte 3.
- **Cuenta los PR mergeados y los PR cerrados sin mergear,** con un comando, no a ojo. Parte 3.
- **Pide a una sesión nueva que clasifique el retrabajo,** con el seguimiento como evidencia de cada PR con retrabajo. Comprueba tú al menos dos de sus clasificaciones. Parte 3.
- **Reúne el gasto en IA,** cada línea con su fuente, prorrateado a la semana, y apunta el margen del plan. Partes 2 y 3.
- **Saca los minutos humanos** de una muestra cronometrada. Partes 3 y 5.
- **Calcula el coste por PR mergeado, la tasa de retrabajo, el coste por PR mergeado neto y los minutos,** y pon las dos semanas lado a lado. Parte 3.
- **Encuentra tres sumideros** a partir de la evidencia, cada uno con un número, un cambio y una métrica para la semana siguiente, y escribe tu respuesta a Lena. Parte 5.
- **Entrega un pull request** con los dos archivos de resultados.

Está hecho cuando cada recuento, cada línea de gasto y cada cifra de minutos tienen su fuente, los números por unidad muestran su fórmula, las dos semanas están lado a lado, cada uno de los tres sumideros tiene un número, un cambio y una métrica, y tu respuesta dice si la semana fue mejor o peor, qué cambiar primero y qué dejar como está. Los números del equipo son inventados, así que pueden ser públicos. Cuando ejecutes el mismo método con tu propia semana, tu gasto es privado: nunca va a un repositorio público.

### Ideas clave

- Respalda cada sumidero con un número.
- Cambia una cosa cada vez.

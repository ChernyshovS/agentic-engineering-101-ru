---
title: "Laboratorio 2 — Un agente, bien usado"
module: 2
kind: lab
minutes: 60
level: foundation
last_reviewed: 2026-12-10
---

# Laboratorio 2 — Un agente, bien usado

## Objetivo

Una lectora que usa Shelf te envía una petición de cuatro frases y su estantería. Tú la conviertes en un comando, `shelf next`, que ella pueda usar de verdad. Escribir el código es la parte fácil: el agente lo hace en minutos. Tu trabajo es descubrir qué necesita ella, decidir y guiar a un solo agente por explorar → conversar → planificar → construir → verificar → hacer commit. Lo que cuenta es lo que responde el comando con su estantería y cómo hablaste con el agente.

Los vídeos y la lectura siguen [S3](../../../practice/issues/es.md), el comando de estadísticas. Este laboratorio te da una petición distinta, así que las decisiones son tuyas.

Mientras trabajas, lleva un **registro de correcciones**: una línea cada vez que tengas que corregir al agente. El pull request es el resultado visible, pero el registro es el verdadero producto de este laboratorio. Cada corrección te dice algo que faltaba: contexto, una comprobación, una decisión o una pregunta mejor. El [módulo 4](../04-context-is-infrastructure/README.md#la-memoria-y-el-camino-de-promoción) muestra adónde van esas líneas después.

## Antes de empezar

- Tienes tu propia copia del proyecto de prácticas del [laboratorio 0](../00-start-here/lab.md), y `python3 -m unittest` pasa en `main`. Si Python 3 se llama `python` en tu máquina, usa ese nombre en todo el laboratorio.
- Parte de un `main` actualizado, en un worktree nuevo, con una carpeta para esta petición:

  ```sh
  cd ~/code/shelf
  git fetch origin
  git worktree add --no-track -b next-book ../shelf-next origin/main
  cd ../shelf-next
  mkdir -p issues/next-book
  ```

### La petición

Una lectora que usa Shelf todos los días, y que no programa, te envía esto:

> When I finish a book, I never know which one is next. Can Shelf tell me what to read now? I guess the one that's been waiting the longest. Here's my shelf.

(En español: "Cuando termino un libro, nunca sé cuál toca después. ¿Puede Shelf decirme qué leer ahora? Supongo que el que lleva más tiempo esperando. Aquí está mi estantería.") Esa es toda la petición, y se queda en inglés para que coincida con lo que ve el agente. Créala como issue en tu repositorio de Shelf con [`gh issue create`](https://cli.github.com/manual/gh_issue_create), para que el agente pueda leerla, y anota su número:

```sh
gh issue create --title "What do I read next?" --body "When I finish a book, I never know which one is next. Can Shelf tell me what to read now? I guess the one that's been waiting the longest. Here's my shelf."
```

Guarda su estantería, [reader-shelf.json](../../../practice/fixtures/reader-shelf.json), como `issues/next-book/reader-shelf.json` en el worktree. No la cambies.

### La lectora

La lectora está en **Ask the reader** (Pregunta a la lectora), en la página de este laboratorio en la Academy, justo encima de la entrega.

- Solo responde lo que le preguntas. No te cuenta nada por su cuenta.
- No programa. Pregúntale por sus libros y cómo lee, no por el código.
- Tu agente no puede hablar con ella. Si necesitas algo de ella, se lo preguntas tú.

Hay cosas que solo ella sabe. El agente no puede leerlas en el repositorio, así que, si no se las dices, las supondrá. Lo que suponga se verá en lo que el comando responde con su estantería.

Si sigues el curso sin la Academy, pide a alguien que haga de lectora. Antes de empezar, esa persona lee la petición y su estantería, y decide en privado cómo respondería a lo que la petición deja abierto. Después responde solo lo que le preguntes.

### Qué va en el pull request

| Archivo | Quién lo escribe | Límite |
|---|---|---|
| `issues/next-book/messages.md` | Tú. Pega, no reescribas | 2.600 caracteres |
| `issues/next-book/plan.md` | Tú, con tus palabras | 2.600 caracteres |
| `issues/next-book/reader-shelf.json` | Dado. Sin cambios | |
| `shelf/commands/next.py` | El agente | |
| `tests/test_next.py` | El agente | |

Quien revise tu entrega lee estos archivos, no la descripción del pull request ni los mensajes de commit. Lee primero el principio de cada archivo, así que los límites mantienen a la vista lo que importa. Mídelos con `wc -m`.

Crea ahora tus dos archivos, con estos encabezados (se quedan en inglés, igual que el resto del material de la lectora). `messages.md` guarda tus mensajes al agente en cuatro momentos, pegados tal como los escribiste, sin pulirlos. Si enviaste varios en un mismo momento, pega el que más importó. Tu repositorio es público, así que quita todo lo privado antes de pegar.

```markdown
# Messages

## 1. Getting started
## 2. Deciding
## 3. Correcting the plan
## 4. The order to build
```

Tus preguntas a la lectora y sus respuestas no van en `messages.md`. La Academy guarda esa conversación y la envía con tu entrega.

`plan.md` guarda tu decisión y lo que salió de ella:

```markdown
# next-book

## 1. My rule
## 2. The alternative I rejected
## 3. What it should answer (written before building)
## 4. What came out
```

### Tu registro de correcciones y tu sesión

- Crea `corrections.md` en tus notas (no en el repositorio):

  ```markdown
  | # | Fase | Qué corregí | Qué faltaba | Qué lo habría evitado |
  |---|---|---|---|---|
  ```

  "Qué faltaba" es una de estas opciones: **contexto** (el agente no podía saberlo), **verificación** (podía comprobarlo y no lo hizo), **decisión** (una elección de producto que nadie había tomado), **instrucción** (lo sabía y lo ignoró) o **modelo** (un error sin más).

- Abre una sesión en el worktree (`claude` o `codex`). Usa el modelo más potente al que tengas acceso.

**En tu propio repositorio:** elige una funcionalidad pequeña que alguien haya pedido en pocas frases, donde el comportamiento correcto dependa de cosas que solo esa persona sabe. Asegúrate de poder hacerle preguntas y de que el repositorio tenga tests que el agente pueda ejecutar. Todo lo que sigue vale cambiando los nombres de Shelf por los tuyos.

## Pasos

En este laboratorio no hay mensajes que copiar. Escribirlos forma parte del reto: di poco para descubrir, sé preciso para entregar. Cada paso dice qué tiene que conseguir tu mensaje y cuándo debe parar el agente.

### 1. Explorar (10 minutos)

Mira primero su estantería:

```sh
SHELF_PATH=issues/next-book/reader-shelf.json python3 -m shelf list
```

Abre también el archivo. Las fechas están ahí, y `list` no las muestra.

Después envía el mensaje 1. Cuéntale al agente el problema, no los pasos. Tu mensaje debe conseguir que lea la issue y el código que necesita, y que te diga qué deja abierto la petición. No debe construir nada todavía.

Si el agente te pregunta algo que el código responde, contesta "Read more code to answer your own questions." (Lee más código para responder tus propias preguntas.) y anótalo como corrección. Si te pregunta algo que solo sabe la lectora, eso no es una corrección. Llévalo al paso 2.

**Punto de control:** sabes cuántos libros tiene, el estado de cada uno y qué guarda Shelf de cada libro. `git status` muestra cambios solo dentro de `issues/`.

### 2. Conversar (10 minutos)

Todo lo que dependa de ella, pregúntaselo a ella. Puedes pedirle al agente opciones y sus pros y contras, pero la elección es tuya.

Después envía el mensaje 2: dile al agente lo que decidiste. Escribe tu regla y la alternativa que descartaste en las secciones 1 y 2 de `plan.md`.

**Punto de control:** las secciones 1 y 2 de `plan.md` están escritas, y `git status` sigue mostrando cambios solo dentro de `issues/`.

### 3. Planificar (10 minutos)

Antes de leer ningún plan, calcula a mano las tres respuestas que debería dar `shelf next` con su estantería: hoy, después de que ella termine el libro que responde, y después de que termine el siguiente. El paso 5 ejecuta exactamente eso. Escribe las tres respuestas en la sección 3 de `plan.md`.

Pídele al agente su plan, corto, y léelo contra tu regla. Corrígelo con mensajes de una frase y anota cada corrección. La que más importó es el mensaje 3.

> [!TIP]
> Si tu agente tiene modo plan (consulta los [modos de permisos](https://code.claude.com/docs/en/permission-modes) de Claude Code, o el modo plan en [las buenas prácticas de Codex](https://learn.chatgpt.com/guides/best-practices)), prueba los pasos 1–3 en ese modo y compáralo con la conversación. Apunta cuál *te* mantuvo revisando la intención en lugar del código.

**Punto de control:** el plan del agente hace lo que dice tu regla y solo añade `shelf/commands/next.py` y `tests/test_next.py`.

### 4. Construir (10 minutos)

Tú dices cuándo construir. Ese es el mensaje 4. Debe conseguir que el agente escriba primero los tests y te enseñe cómo fallan, después escriba el código y después ejecute toda la batería con `python3 -m unittest`. Pide la salida tal cual, no un resumen. Para cualquier ejecución manual del comando, el agente apunta `SHELF_PATH` a un archivo temporal.

Déjalo trabajar y vuelve cuando informe. Después comprueba tú el alcance:

```sh
git status
git diff --stat
```

Los archivos nuevos aparecen en `git status`, y los cambios en archivos existentes en `git diff --stat`. Solo deben aparecer `issues/` y los dos archivos nuevos del plan.

Si corriges dos veces el mismo problema y sigue mal, ve al paso 8.

**Punto de control:** viste fallar los tests nuevos y `python3 -m unittest` termina en `OK`.

### 5. Verificar con su estantería (7 minutos)

Trabaja sobre una copia. Ejecuta `shelf next`. Termina el libro que responde y vuelve a ejecutar `shelf next`. Hazlo dos veces. Sustituye `ID` por el número de ese libro cada vez:

```sh
cp issues/next-book/reader-shelf.json /tmp/next-book.json
SHELF_PATH=/tmp/next-book.json python3 -m shelf next
SHELF_PATH=/tmp/next-book.json python3 -m shelf finish ID
SHELF_PATH=/tmp/next-book.json python3 -m shelf next
SHELF_PATH=/tmp/next-book.json python3 -m shelf finish ID
SHELF_PATH=/tmp/next-book.json python3 -m shelf next
```

Compara con la sección 3 de `plan.md`. Si difieren, averigua quién se equivocó: tu cuenta, tu regla o el código. Pega los comandos y su salida en la sección 4. De los tests, basta el final de cada ejecución: la que falló y la que pasó.

**Punto de control:** has visto la salida real del comando con su estantería y coincide con la sección 3, o la sección 4 explica por qué no.

### 6. Pide una mirada retrospectiva (3 minutos)

```text
Ahora que lo has construido, ¿qué habrías hecho de otra manera?
```

Decide para cada sugerencia: hacerla ahora (si es pequeña y cabe en el alcance), abrir una issue de seguimiento con `gh issue create` o descartarla. No dejes que la retrospectiva haga crecer el pull request.

**Punto de control:** cada sugerencia tiene una decisión.

### 7. Haz commit y abre el pull request (5 minutos)

Comprueba que tus dos archivos caben:

```sh
wc -m issues/next-book/messages.md issues/next-book/plan.md
```

Pídele al agente que haga commit de los cinco archivos, haga push de la rama y abra un pull request contra `main` en tu repositorio de Shelf que cierre la issue. Después comprueba:

```sh
git diff --stat origin/main
gh pr view
```

Deja el pull request abierto hasta que revisen tu entrega. Entonces haz merge. Ningún laboratorio posterior depende de él.

**Punto de control:** `gh pr view` muestra el pull request y `git diff --stat origin/main` lista solo los cinco archivos.

### 8. Si dos correcciones fallaron: empieza de nuevo (opcional, 10 minutos)

Si en algún momento corregiste al agente dos veces sobre el mismo problema y seguía mal, para y practica el reinicio:

```text
Para. Resume en 10 puntos como máximo lo que hemos aprendido: restricciones
que encontramos, enfoques que fallaron y por qué. No cambies ningún archivo.
```

Copia los puntos. Descarta el trabajo y crea un worktree limpio. Los dos comandos `mv` conservan tu carpeta `issues/`, con su estantería y tus dos archivos:

```bash
mv ../shelf-next/issues ../next-book-issues
cd ~/code/shelf
git worktree remove --force ../shelf-next
git branch -D next-book
git worktree add --no-track -b next-book ../shelf-next origin/main
mv ../next-book-issues ../shelf-next/issues
cd ../shelf-next
```

Abre ahí una sesión nueva. Empiézala con los puntos, tus decisiones del paso 2 y "primero el plan, después espera". Anota el reinicio como corrección. Cuenta como un éxito.

**Punto de control:** la sesión nueva ha producido un plan aceptable con menos correcciones que la primera.

### 9. Clasifica tu registro de correcciones (5 minutos)

Para cada fila, rellena "Qué lo habría evitado":

- una línea en el archivo de instrucciones (**contexto** o **instrucción**) → [módulo 04](../04-context-is-infrastructure/README.md),
- una comprobación que el agente ejecuta por su cuenta (**verificación**) → [módulo 03](../03-close-the-loop/README.md),
- una pregunta mejor durante la conversación (**decisión**) → este módulo,
- nada: era una cuestión de criterio genuina.

**Punto de control:** cada fila tiene fase, causa y forma de evitarlo.

## Cómo saber que has terminado

- [ ] Vi fallar los tests nuevos y después `python3 -m unittest` termina en `OK`.
- [ ] `messages.md` tiene mis mensajes en los cuatro momentos, pegados tal como los escribí, y no pasa de 2.600 caracteres.
- [ ] `plan.md` tiene sus cuatro secciones, con la salida real pegada, y no pasa de 2.600 caracteres.
- [ ] `git diff --stat origin/main` lista solo los cinco archivos del pull request.
- [ ] `corrections.md` tiene una fila por corrección, cada una con fase, causa y forma de evitarlo.

Pega la URL del pull request en **Link to your work** (Enlace a tu trabajo). Tu conversación con la lectora se guarda con tu entrega, así que no hace falta que la pegues. En **What did you learn?** (¿Qué aprendiste?), escribe dos o tres frases: qué te dijo ella que cambió el comando y qué habría respondido el comando si no le hubieras preguntado. Tienes 600 caracteres.

## Reflexiona

- **¿Dónde se concentraron las correcciones?** ¿Al conversar y planificar, o al construir y verificar? Cuanto antes llega una corrección, más barata sale.
- **¿Qué causa dominó?** Muchas filas de "contexto" significan que tu repositorio necesita mejores instrucciones. Muchas de "verificación", que el agente necesita mejores comprobaciones. Muchas de "decisión", que estás delegando elecciones que te corresponden.
- **¿Cuál fue tu mensaje más largo?** ¿Estaba supliendo un contexto que la sesión ya debería haber tenido?
- **¿Encontró el agente las preguntas abiertas, o las encontraste tú?** Si fuiste tú, ¿qué habría necesitado para encontrarlas por su cuenta?

## Para ir más allá

- **Haz S3 con el mismo ciclo.** Crea S3 a partir del [catálogo de issues de prácticas](../../../practice/issues/es.md): `gh issue create --title "S3: Mostrar estadísticas de lectura" --body-file -`, pega su cuerpo y termina con Ctrl+D. Recorre los mismos pasos en su propio worktree (`git worktree add --no-track -b s3-stats ../shelf-s3 origin/main`) y compara los dos registros de correcciones.
- **Dibuja el sistema.** Pide un `docs/architecture.md` con un diagrama de flujo en Mermaid de cómo llega un comando al archivo y un diagrama de secuencia de `shelf finish`, citando archivos y líneas. Encuentra algo que esté mal o poco claro y corrígelo en una frase. No edites tú el documento.
- **Pruébalo en tu propio repositorio.** Toma una petición pequeña de alguien que use algo que mantienes. Pregúntale lo que solo él sabe, conserva los mismos `messages.md` y `plan.md`, y compara lo que construiste con lo que habrías construido sin preguntar.

Para incluir una de estas ampliaciones en tu entrega, añade una frase sobre ella en **What did you learn?**. Para S3, di cómo se comparan los dos registros de correcciones. Para tu propio repositorio, di qué te contó la persona y cómo cambió lo que construiste.

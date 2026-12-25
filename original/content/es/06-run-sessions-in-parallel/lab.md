---
title: "Laboratorio 6 — Tres pistas a la vez"
module: 6
kind: lab
minutes: 75
level: intermediate
last_reviewed: 2026-12-14
---

# Laboratorio 6 — Tres pistas a la vez

## Objetivo

Ejecuta a la vez las tres pistas de trabajo (tracks) que planificaste en el laboratorio 5, cada una en su propio worktree, con sus propios datos y su propia vista previa, y haz merge de ellas en el orden que decidiste. Los agentes escriben el código. Tú decides qué necesita cada sesión, en qué orden y qué hacer cuando una pista estorba a otra. Lena, que lidera Shelf esta semana, está en el chat de esta página: lo que las issues y los arranques dejan abierto lo resuelves con ella.

Cada pista tiene una vista previa pequeña, como el servidor de desarrollo de una aplicación web, y una comprobación que se ejecuta antes de su pull request. Las dos escriben en un registro de ejecución compartido. Al final entregas ese registro junto con un breve informe de cómo corrieron las tres pistas. El registro muestra qué se ejecutó dónde y cuándo, así que puedes ver si tus pistas corrieron de verdad a la vez y sin pisarse.

## Antes de empezar

- **Laboratorio 5 mergeado en `main`:** `kb/tracks.md`, `kb/decisions/D-0001-storage-change-order.md` y `kb/kickoffs/` con `a.md`, `c1.md` y `c2.md`.
- **El asistente de pistas (track helper) en `main`.** Copia [`practice/lab-06/track.py`](../../../practice/lab-06/track.py) a `tools/track.py` en tu repositorio de Shelf, haz commit en `main` y push, antes de crear ningún worktree. Así todas las pistas tienen la misma copia. No la cambies durante el laboratorio.
- **Espacio en pantalla para seis paneles:** un agente y una terminal normal por pista. Sirven los paneles divididos de tu terminal, tmux o una terminal que entienda de agentes (consulta el [módulo 06](README.md#gestionar-muchas-sesiones)).
- **Notificaciones activadas** en tu agente o en tu terminal, para que te avise una sesión que termina o necesita algo.
- **Un archivo de notas** fuera del repositorio, por ejemplo `~/lab6-notes.md`. Al final copiarás al repositorio lo que importe.
- **Unos 75 minutos.** La mayor parte es tiempo de los agentes. Tu trabajo son las decisiones.

### Lena

Lena lidera el equipo de Shelf, como en el laboratorio 3. Está en **Ask Lena** (Pregúntale a Lena), en la página de este laboratorio en la Academy, justo encima de la entrega.

- Sabe qué ha decidido hoy el equipo que todavía no está escrito en ningún sitio. Solo responde a lo que le preguntes, y con brevedad.
- Haz una pregunta por mensaje, con pocas palabras.
- Tus sesiones no pueden hablar con ella. Cuando una sesión necesita algo que solo el equipo puede resolver, se lo preguntas tú a Lena y se lo cuentas a la sesión. No dejes que un agente use el chat por ti.
- La Academy guarda tu conversación con ella y la envía junto con tu entrega.

Si sigues el curso sin la Academy, pídele a un compañero que haga de Lena. Antes de empezar, esa persona decide en privado una regla que una issue deja abierta, un cambio en el plan y qué puertos usan las máquinas de tu equipo, y solo responde a lo que le preguntes.

**En tu propio repositorio:** elige tres pistas de tu propia descomposición, con al menos una pareja que tenga un orden de merge planificado. Lleva las preguntas abiertas a un compañero real y registra sus respuestas del mismo modo. Usa tu propio servidor de desarrollo en lugar de la vista previa, y lleva un registro de ejecución igual: una línea por cada arranque, parada y comprobación previa al PR, con hora, worktree, rama, puerto y ubicación de los datos.

## Pasos

### 1. Pon el plan en pantalla (2 minutos)

Escribe al principio de tus notas el orden de merge de `D-0001`, y debajo esta cabecera:

```text
time | session | what it needed | my minutes | could the kickoff have avoided it?
```

(hora | sesión | qué necesitaba | mis minutos | ¿lo habría evitado el prompt de arranque?)

Coloca los paneles en el mismo orden: arriba, la pista que hace merge primero.

**Punto de control:** el orden de tus notas coincide con `kb/tracks.md` y con `D-0001`.

### 2. Crea tres worktrees (5 minutos)

```bash
cd ~/code/shelf
git fetch origin
git worktree add --no-track -b s5-remove ../shelf-a origin/main
git worktree add --no-track -b c1-tags ../shelf-c1 origin/main
git worktree add --no-track -b c2-file-version ../shelf-c2 origin/main
git worktree list
```

Usa los nombres de rama de tus prompts de arranque. La pista A usa la rama de su primera issue.

**Punto de control:** `git worktree list` muestra cuatro entradas, cada una en su propia rama, y `tools/track.py` existe en los tres worktrees.

### 3. Arranca los datos y la vista previa de cada pista (10 minutos)

En la **terminal normal** de cada pista, desde su worktree:

```bash
mkdir -p ~/shelf-lab-data
export SHELF_PATH=~/shelf-lab-data/c1.json     # a.json, c2.json en las otras
python tools/track.py serve &
python tools/track.py check
```

La vista previa sigue ejecutándose en segundo plano en esa terminal durante toda la pista. `jobs` la muestra y `kill %1` la detiene. Solo esa terminal la arrancó, así que solo esa terminal la detiene.

Arranca las tres antes de seguir.

**Fíjate en:** una comprobación que falla antes de haber cambiado nada de código. Ese fallo no tiene que ver con el código. Averigua qué están compartiendo las pistas antes de cambiar nada, y arréglalo para esta pista sin detener nada de lo que haya arrancado otra pista. El [módulo](README.md#aislar-recursos-no-solo-archivos) explica cómo. Lena sabe qué puertos usan las máquinas de tu equipo. Si cambias cómo arranca una pista, escríbelo también en el archivo de arranque (kickoff) de esa pista, para que la sesión use la misma configuración.

**Punto de control:** con las tres vistas previas en marcha, `python tools/track.py check` pasa en los tres worktrees, y cada vista previa muestra su propia rama: `curl -s http://127.0.0.1:<port>/ | head -1`.

### 4. Lanza las sesiones (10 minutos)

En el **panel del agente** de cada pista, arranca el agente desde el worktree con el mismo entorno que su terminal normal, y ponle a la sesión el nombre de la pista:

```bash
cd ~/code/shelf-c1
export SHELF_PATH=~/shelf-lab-data/c1.json
claude -n c1-tags        # o: codex
```

Pega el prompt de arranque de la pista y añade:

```text
Ejecuta python tools/track.py check antes de abrir el pull request y pega
su salida en el PR. No detengas ni reinicies ningún proceso que no hayas
arrancado tú: las otras pistas ejecutan sus propias vistas previas en esta
máquina.
Antes de cambiar nada, cuéntame en cinco puntos qué vas a hacer primero y
qué archivos vas a tocar. Luego espera mi visto bueno.
```

**Fíjate en:** en cada plan de cinco puntos, los archivos que pertenecen a otra pista. Si no estás seguro de quién es un archivo, pregúntale a Lena. Corrige el plan antes de dar el visto bueno.

**Punto de control:** tres sesiones con nombre, cada una esperando con un plan. Apunta en tus notas el nombre o el ID de cada sesión.

### 5. Atiende las sesiones por turnos (25 a 40 minutos)

Da el visto bueno a los planes de arriba abajo. Después, hasta que cada pista tenga un PR abierto:

1. **No mires los flujos de salida.** Si nada te necesita, prepara las comprobaciones del merge o no hagas nada.
2. **Cuando llegue una notificación,** termina la decisión que estás tomando y ve a la sesión *más alta* que esté esperando, no a la que avisó la última.
3. **Anota cada interacción** en una línea, con la cabecera del paso 1.
4. **Resuélvelo una vez y haz que se quede.** Si una sesión pregunta algo que la issue y el prompt de arranque no resuelven, no dejes que adivine ni adivines por ella: pregúntale a Lena. Dale a la sesión su respuesta y añádela después al archivo de arranque de esa pista en tu checkout principal.
5. **Mantén a las sesiones en su carril.** Ninguna sesión detiene procesos que no arrancó, edita el worktree de otra pista ni hace push a `main`.
6. **Una comprobación que falla en una pista mientras las otras siguen en marcha** puede deberse al cambio o a otra pista. Pídele a la sesión que la ejecute de nuevo y decide cuál de las dos es antes de que nadie cambie la comprobación o el código.

**Punto de control:** un PR abierto por cada issue de las tres pistas, cada uno con un `track.py check` que pasa en su descripción.

### 6. Haz merge en el orden planificado (15 minutos)

Antes del primer merge, pregúntale a Lena si el plan sigue en pie para cada pista. Después, para cada PR que ella siga queriendo mergeado, en el orden de `D-0001`: en la terminal normal de esa pista, `gh pr diff <number> --name-only`, luego `python tools/track.py check`, luego `gh pr merge <number> --squash`.

Cuando la primera pista de almacenamiento haya hecho merge, dile a la otra sesión solo esto:

```text
<C1 o C2> ha hecho merge en main.
```

Su prompt de arranque ya dice qué hacer. Fíjate en si lo hace. Si no lo hace, pídele que haga merge de `origin/main` en su rama (sin rebase y sin force-push), que explique cada conflicto frente a tu decisión antes de resolverlo y que ejecute la comprobación de compatibilidad de su prompt de arranque.

**Punto de control:** cada PR que Lena quiere mergeado aparece como `MERGED`, en el orden planificado, cualquier PR que te pidió retener sigue abierto, y el PR de la segunda pista de almacenamiento incluye la salida de la comprobación de compatibilidad de su prompt de arranque.

### 7. Comprueba `main` y limpia (10 minutos)

```bash
cd ~/code/shelf
git pull
python -m unittest
git log --oneline -8
```

Ejecuta una vez más, en `main`, la comprobación de compatibilidad del prompt de arranque de la segunda pista. Después, en la terminal normal de cada pista, detén su vista previa con `kill %1`. Desde tu checkout principal, elimina los worktrees cuyos PR han hecho merge, junto con sus ramas. Conserva el worktree de un PR que siga abierto (`git worktree remove`, `git branch -D`, `git worktree prune`).

**Punto de control:** los tests pasan en `main`, la comprobación de compatibilidad pasa en `main`, y `git worktree list` muestra solo tu checkout principal y el worktree de cualquier PR que siga abierto.

### 8. Entrega el informe (5 minutos)

En una rama `lab-6-record` creada desde un `main` recién actualizado:

- Copia el registro de ejecución tal cual: `cp ~/shelf-lab-data/runs.jsonl kb/runs/lab-06.jsonl`.
- Añade a `kb/tracks.md` una sección **Lab 6: how it ran** (Laboratorio 6: cómo fue), con tus propias palabras y en menos de 2.500 caracteres, empezando por la tabla:
  - cada pista con sus números de PR, el orden en que hicieron merge y cualquier PR que quedara abierto y por qué;
  - todo lo que estorbó a una pista, cómo supiste que no era el cambio y qué hiciste;
  - cuando dos sesiones te necesitaron a la vez, a cuál atendiste primero y por qué;
  - la comprobación de compatibilidad en `main`, con su salida;
  - la tabla de tus notas del paso 1.
- Haz commit de los cambios que hiciste en los prompts de arranque durante el laboratorio, con las respuestas de Lena, si todavía no están en `main`.

Abre un pull request contra tu propio `main` y envía su URL en la Academy.

## Cómo saber que has terminado

- [ ] Los PR de las tres pistas han hecho merge en el orden de `D-0001`, salvo los que Lena me pidió retener.
- [ ] `python -m unittest` y la comprobación de compatibilidad de la segunda pista pasan en un `main` actualizado.
- [ ] Mi registro de ejecución muestra las tres vistas previas funcionando a la vez, cada una en su propia rama, con su propio puerto y sus propios datos.
- [ ] Cada interacción con una sesión es una línea de mis notas, y cada respuesta que necesitó una sesión, incluidas las de Lena, está en su archivo de arranque.
- [ ] `git worktree list` muestra solo mi checkout principal y cualquier worktree cuyo PR siga abierto.
- [ ] Mi PR del informe tiene el registro de ejecución tal cual, la sección "how it ran" y los cambios en los prompts de arranque.

## Reflexiona

En la Academy, en menos de 600 caracteres: qué sesión esperó más por ti y por qué, y cuántas de tus interacciones habría evitado un prompt de arranque mejor. ¿Llevarías cinco pistas mañana? ¿Qué tendría que cumplirse antes?

## Para ir más allá

- **Automatiza lo aburrido.** Escribe `tools/new-track.sh` (o un comando `setup`) que cree un worktree desde un `origin/main` recién actualizado con `--no-track`, le dé a la pista su propio puerto y su propio archivo de datos, y una limpieza que se niegue a eliminar un worktree cuyo PR no ha hecho merge. Úsalo en al menos una pista, de modo que el registro de ejecución lo muestre, e inclúyelo en tu PR del informe.
- **Haz un traspaso a mitad de pista.** Para a mitad de camino la sesión de la segunda pista de almacenamiento, pídele que escriba un paquete de traspaso ([módulo 05](../05-decompose-into-tracks/README.md#paquetes-de-traspaso)) y termina la pista desde una sesión nueva que solo reciba ese paquete. En el informe, cuenta qué recuperó la sesión nueva y qué se le escapó.
- **Una cuarta línea.** Ejecuta la pista A como subagente lanzado desde una sesión de planificación, o añade una sesión en segundo plano que no escriba código (una revisión de un PR abierto, o una investigación para S7). Compara lo que pudiste ver y reconducir con las otras pistas.

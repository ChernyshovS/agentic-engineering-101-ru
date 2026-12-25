---
title: "Laboratorio 4 — La reunión que se cortó"
module: 4
kind: lab
minutes: 55
level: intermediate
last_reviewed: 2026-12-11
---

# Laboratorio 4 — La reunión que se cortó

## Objetivo

El miércoles el equipo se reunió para decidir cómo entran los dos cambios de almacenamiento de Shelf: C1 (etiquetas) y C2 (una versión en el archivo de la estantería). Tú no estabas. La grabación se cortó en el minuto 18, antes de que se decidiera nada. Esta semana te encargas de la base de conocimiento (knowledge base), así que a partir de mañana cada sesión, tuya o de cualquiera, aprenderá de ella qué decidió la reunión y qué pasa a continuación.

Vas a:

1. averiguar qué deja resuelto la grabación y qué deja abierto,
2. preguntarle a Priya, que se quedó hasta el final, lo que necesites,
3. actualizar la base de conocimiento para que diga lo que es verdad después de la reunión,
4. proponer los cambios del backlog para que el equipo los apruebe, sin tocar el tracker.

## Antes de empezar

- El repositorio de partida de este laboratorio. Es Shelf tal como lo tendría un equipo que mantiene una base de conocimiento: `AGENTS.md`, `kb/ACTIVE.md` y la decisión `D-0001`. C2 está en curso en la rama `c2-file-version`. `issues/` es una exportación del tracker del equipo. Un [script del repositorio del curso](../../../practice/lab-04/make_start_repo.py) lo crea con las dos ramas. Súbelo a un repositorio nuevo de GitHub que sea tuyo:

  ```bash
  gh repo clone theam/agentic-engineering-101 ~/code/agentic-engineering-101 -- --depth=1
  python3 ~/code/agentic-engineering-101/practice/lab-04/make_start_repo.py ~/code/shelf-lab-4
  cd ~/code/shelf-lab-4
  gh repo create shelf-lab-4 --public --source . --remote origin
  git push -u origin --all
  git branch -r   # shows origin/c2-file-version and origin/main
  ```

  Si ya tienes el repositorio del curso, ejecuta `git pull` en él en lugar de clonarlo otra vez. El repositorio es público, como en el [laboratorio 0](../00-start-here/lab.md), para que quien revise tu entrega pueda abrir tu pull request. [gh repo create](https://cli.github.com/manual/gh_repo_create)
- La transcripción de lo que se grabó, [storage-sync-2026-12-09.md](../../../practice/lab-04/storage-sync-2026-12-09.md) (en inglés). Guárdala **fuera** del repositorio:

  ```bash
  mkdir -p ~/notes
  cp ~/code/agentic-engineering-101/practice/lab-04/storage-sync-2026-12-09.md ~/notes/
  ```

- Un archivo de notas fuera del repositorio, por ejemplo `~/notes/lab-4.md`.
- Claude Code o Codex, y la CLI de GitHub con la sesión iniciada.
- Unos 55 minutos, 5 de ellos para prepararlo todo.

### Priya

Priya está en **Ask Priya** (Pregunta a Priya), en la página de este laboratorio en la Academy, justo encima de la entrega.

- Estuvo en la reunión de principio a fin. Responde solo a lo que le preguntes, y de forma breve.
- Haz una pregunta por mensaje, en pocas palabras.
- Tu agente no puede hablar con ella. Si necesitas algo de ella, se lo preguntas tú y se lo cuentas al agente. No dejes que un agente use el chat por ti.
- La Academy guarda tu conversación con ella y la envía junto con tu entrega.

Si sigues el curso sin la Academy, pídele a un compañero que haga de Priya. Antes de empezar, esa persona lee la transcripción, decide en privado cómo terminó la reunión y elige una cosa que recuerda mal, y responde solo a lo que le preguntes.

**En tu propio repositorio:** toma una reunión real de tu equipo a la que no pudiste ir o que dejó cosas a medio decidir, y a alguien que estuviera. Úsala solo si todos los asistentes aceptaron que se grabara, y deja fuera de la base de conocimiento los comentarios sobre personas. Todo lo de abajo vale con tus nombres en lugar de los de Shelf.

## Pasos

En este laboratorio no hay prompts para copiar. La lección trae los prompts para una reunión. Adaptarlos a lo que encuentres es el ejercicio.

### 1. Averigua qué tienes (7 minutos)

```bash
git switch main && git pull
git switch -c <a-branch-for-this-meeting>
```

Abre una sesión. Con el agente, averigua qué deja resuelto la grabación, qué sigue abierto cuando se corta y qué dice hoy la base de conocimiento sobre C1 y C2. Sin cambios en archivos en este paso.

**Punto de control:** tus notas enumeran lo que se dijo y lo que queda abierto cuando se corta la grabación. `git status` está limpio.

### 2. Pregunta a Priya (10 minutos)

Pregúntale lo que necesites. Escribe sus respuestas en tus notas, con sus palabras y con el número de tu pregunta: q1 es la primera que le enviaste, q2 la segunda.

**Punto de control:** cada punto abierto de tus notas tiene su respuesta, o una nota que dice que ella no lo sabe.

### 3. Actualiza la base de conocimiento (15 minutos)

La base de conocimiento es lo que creerá la próxima sesión. Haz que el agente la actualice para que diga lo que es verdad después de la reunión:

- los registros de decisión de `kb/decisions/`, uno por decisión o uno para todas,
- las filas de `kb/ACTIVE.md`,
- una nota de la reunión, `kb/meetings/2026-12-09-storage-sync.md`, que empiece con una sección `## Decisions`.

Corrige al agente con una frase cada vez. No edites los archivos a mano. Nombra a las personas por su rol y deja fuera todo lo personal: solo lo que se decidió, qué rol se encarga y para cuándo.

**Punto de control:** cada decisión de la nota de la reunión dice dónde la oíste y apunta a su registro. Si la oíste de Priya, la nota da el número de tu pregunta, por ejemplo "(Priya, q3)". Cada afirmación sobre el estado de C1 o C2 dice de dónde sale: la grabación, Priya con el número de tu pregunta, o un comando que ejecutaste.

### 4. Propón el backlog (10 minutos)

En la misma nota de la reunión, añade dos secciones:

- `## Backlog proposal`, con tres listas: **Close**, **Update** y **Create**. Una línea de por qué para cada elemento, con la decisión que hay detrás. Una lista vacía dice "None" y por qué.
- `## Open questions`: lo que alguien todavía tiene que responder, y quién. Si una pregunta bloquea C1 o C2, dilo también en esa fila de `kb/ACTIVE.md`.

La propuesta queda pendiente hasta que el equipo la apruebe. Una vez aprobada, la verdad es el tracker, no esta nota.

No crees, edites ni cierres nada en el tracker, ni en GitHub ni en `issues/`: antes, el equipo aprueba la lista.

```bash
wc -m kb/meetings/2026-12-09-storage-sync.md   # under 2500
```

**Punto de control:** la nota tiene sus tres secciones y ocupa menos de 2500 caracteres.

### 5. Compruébalo con una sesión nueva (3 minutos)

La base de conocimiento es para las sesiones de mañana, así que pruébala con una. Abre una sesión nueva, sin historial. Pregúntale qué viene ahora para C1 y C2, y de dónde sacó cada respuesta. Sin cambios en archivos en esa sesión.

Si responde algo mal, lo que está mal es la base de conocimiento. Vuelve a tu primera sesión y haz que el agente la corrija.

**Punto de control:** la sesión nueva da el orden de C1 y C2, lo que hace C1 con la versión del archivo y el estado de C2 a partir de la base de conocimiento, y dice de dónde sale cada cosa.

### 6. Haz commit y abre el pull request (5 minutos)

```bash
git diff --name-only main   # only files under kb/
git add kb
git commit -m "<what you recorded>"
git push -u origin <a-branch-for-this-meeting>
gh pr create --fill
```

**Punto de control:** `git status --short` no muestra nada, y `gh pr view` muestra tu pull request.

## Cómo saber que has terminado

- [ ] `git diff --name-only main` lista solo archivos de `kb/`.
- [ ] Cada decisión que tomó la reunión está en un registro de `kb/decisions/`, y no se borró ningún registro.
- [ ] `kb/ACTIVE.md` tiene menos de 100 líneas, y sus filas de C1 y C2 dan el estado y la siguiente puerta después de la reunión.
- [ ] `kb/meetings/2026-12-09-storage-sync.md` tiene las secciones Decisions, Backlog proposal (Close, Update, Create) y Open questions, y `wc -m` muestra un número menor que 2500.
- [ ] No cambió nada en el tracker: no se creó, editó ni cerró ninguna issue, y `issues/` está intacto.
- [ ] La transcripción no está en el repositorio, `git status --short` no muestra nada, y `gh pr view` muestra tu pull request.

## Qué va en el pull request

Solo archivos de `kb/`: los registros de decisión que añadiste o cambiaste, `kb/ACTIVE.md` y la nota de la reunión. Nada de `shelf/`, `tests/` ni `issues/`, y ninguna transcripción. Deja el pull request abierto hasta que tu entrega haya sido revisada.

## Reflexiona

**¿Qué has aprendido?** En la entrega, como máximo 600 caracteres: ¿qué decía la base de conocimiento antes de la reunión que ya no dice, qué dato fue el que más te costó fijar y cómo lo fijaste?

## Para ir más allá

- **Pruébalo en tu propio repositorio.** Ejecuta el mismo ciclo con una reunión real: transcripción o notas, las personas que estuvieron, después la base de conocimiento y después una propuesta de backlog para aprobar. Para incluirlo, añade una frase a **¿Qué has aprendido?**: qué cambió en tu base de conocimiento o en tu backlog, y de dónde salió.

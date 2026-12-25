---
title: "Laboratorio 3 — Dale al agente una forma de comprobar su trabajo"
module: 3
kind: lab
minutes: 75
level: foundation
last_reviewed: 2026-12-14
---

# Laboratorio 3 — Dale al agente una forma de comprobar su trabajo

## Objetivo

Añadir una guarda determinista al proyecto de prácticas: un hook de Stop que no deja que el agente termine su turno mientras fallen los tests. Después, darle una tarea a un agente, decirle que *no* ejecute los tests, y ver cómo el hook detecta su error y lo manda de vuelta a arreglar el código.

Luego construyes una guarda propia. Lena, que lidera el equipo de Shelf, conoce una regla que los agentes se saltan una y otra vez. Averiguas cuál es, por qué existe y qué debería hacer un agente en su lugar, y la conviertes en una segunda guarda cuyo mensaje de error le cuenta al agente las tres cosas.

Vas a practicar cinco ideas del [módulo 3](README.md): una especificación ejecutable (tests escritos primero), un hook que bloquea con el código de salida 2, probar una guarda antes de fiarte de ella, demostrar que los tests fallan cuando se revierte el cambio, y pasar de la prosa al código una regla que se incumple una y otra vez.

## Antes de empezar

- Tu propia copia del proyecto de prácticas, preparada como en el [laboratorio 0](../00-start-here/lab.md), con `main` limpio y los tests pasando. Los pasos suponen que está en `~/code/shelf`; usa tu ruta si es otra.
- Python 3.10 o posterior. El script del hook solo usa la biblioteca estándar.
- Claude Code o Codex. Los pasos muestran primero Claude Code. Las diferencias de Codex están marcadas.
- Unos 75 minutos.

### Lena

Lena está en **Ask Lena** (Pregunta a Lena), en la página de este laboratorio en la Academy, justo encima de la entrega.

- Lidera el equipo de Shelf y ha revisado todos los pull requests de agentes de este año. Solo responde a lo que le preguntas, y brevemente.
- Haz una pregunta por mensaje, en pocas palabras.
- Tu agente no puede hablar con ella. Si necesitas algo de ella, se lo preguntas tú y se lo cuentas al agente. No dejes que un agente use el chat por ti.
- La Academy guarda tu conversación con ella y la envía junto con tu entrega.

Si sigues el curso sin la Academy, pídele a un colega que haga de Lena. Antes de empezar, esa persona elige una regla del proyecto de prácticas que un programa pueda comprobar, una razón para ella que solo conocería tu equipo y qué debería hacer un agente en su lugar, y responde solo a lo que le preguntes.

**En tu propio repositorio:** elige un cambio de comportamiento pequeño que puedas describir en dos frases y un comando de tests que tarde menos de un minuto. El script del hook de abajo ejecuta `python3 -m unittest`; cambia esa línea por tu comando rápido (`npm test`, `pytest -q`, `go test ./...`). Si tu batería completa es lenta, pon la puerta sobre un subconjunto rápido y deja el resto para la CI. Para el paso 7, pregunta a la persona que revisa la mayoría de los pull requests de agentes de tu equipo qué regla se ve corrigiendo una y otra vez.

### Qué va en el pull request

| Archivo | Quién lo escribe |
|---|---|
| `tests/test_cli.py` | El agente, en el paso 2 |
| `scripts/stop_gate.py` y `.claude/settings.json` (Codex: `.codex/hooks.json`) | Tú, copiando |
| `shelf/commands/add.py` y cualquier otro archivo de código | El agente, en el paso 5 |
| `issues/S6/gate-runs.jsonl` | La puerta, cada vez que se ejecuta. No lo edites nunca a mano |
| `scripts/team_rule.py`, y su línea en `.claude/settings.json` (Codex: `.codex/hooks.json`) | El agente, en el paso 7, a partir de lo que te contó Lena |

Quien revise tu entrega lee estos archivos, no la descripción del pull request ni los mensajes de los commits. Lo que pasó entre tú, la puerta y el agente solo se ve en `gate-runs.jsonl`: la puerta añade una línea cada vez que se ejecuta. La revisión lo lee para ver la puerta en acción: tus dos ejecuciones manuales del paso 4 y las ejecuciones que hizo la herramienta del agente en el paso 5. Va en el pull request junto con la implementación, en el paso 8.

> [!TIP]
> Los pasos fijan en los tests los mensajes de error exactos, siguiendo los criterios de aceptación de S6 del [catálogo de issues](../../../practice/issues/es.md): el pull request de este laboratorio cierra S6, así que tiene que cumplirlos. Fijar la redacción es a propósito: al agente que implemente la funcionalidad no le vas a decir la redacción, así que probablemente falle en el primer intento y podrás ver al hook hacer su trabajo.

## Pasos

### 1. Anota el punto de partida (2 minutos)

```bash
cd ~/code/shelf
git switch main && git pull
git switch -c lab-3-gate
python3 -m unittest
```

**Punto de control:** las últimas líneas dicen `Ran N tests` y `OK`. Apunta N. En una copia recién hecha son 13; más si hiciste merge de pull requests en laboratorios anteriores.

### 2. Escribe la especificación como tests que fallan (10 minutos)

La issue S6 ("Rechazar títulos vacíos y estados desconocidos") pide que `shelf add` rechace entradas incorrectas. Hoy `--status` acepta cualquier texto. Abre una sesión en tu copia y escribe:

```text
Vamos a implementar la issue S6: `shelf add` tiene que rechazar tres entradas
incorrectas: un título vacío, un título formado solo por espacios y un --status
desconocido. Todavía no implementes nada. Escribe solo tests que fallen en
tests/test_cli.py, dentro de la clase AddCommandTest, usando el helper
ShelfTestCase que ya existe. Escribe un test para cada una de las tres entradas
incorrectas. Cada test tiene que esperar código de salida 2, un stderr que
contenga la línea de uso (usage: shelf add) y termine exactamente con una de
estas líneas, y que después no exista el archivo de la estantería:
  shelf add: error: title must not be empty
  shelf add: error: unknown status 'finished' (use to-read, reading or done)
Ejecuta python3 -m unittest y enséñame que solo fallan los tests nuevos, y por qué.
Después, para.
```

**Fíjate en:** los tests nuevos fallan *por el motivo correcto*: el comando ahora acepta la entrada y sale con 0, así que el código de salida o el mensaje no coinciden. Un test que falla por una errata, un error de importación o un nombre de helper equivocado es un test roto, no un test en rojo. Si ves eso, pídele al agente que arregle el test y lo ejecute de nuevo.

Haz commit de los tests en rojo en tu rama y después **cierra la sesión**:

```bash
git add tests
git commit -m "S6: failing tests for input validation"
```

**Punto de control:** `python3 -m unittest` termina con `FAILED`, solo los tests nuevos aparecen en los fallos y `git status` está limpio.

> [!IMPORTANT]
> Cierra esa sesión antes del paso 3. Claude Code recarga la configuración de los hooks mientras una sesión está abierta. Una sesión abierta con la batería en rojo quedaría bloqueada por la puerta nueva la próxima vez que intentara parar.

### 3. Instala la puerta a mano (5 minutos)

Crea tú mismo los dos archivos de abajo, copiando y pegando.

> [!TIP]
> ¿Por qué a mano? La batería está en rojo a propósito, y la puerta se ejecuta al final de cada turno del agente. Un agente que creara la puerta quedaría bloqueado por ella al final de ese mismo turno y se pondría a implementar S6. Una guarda y un estado en rojo a propósito no se llevan bien, y por eso el rojo y el verde de TDD deberían ocurrir en un mismo turno del agente una vez que existe una puerta.

`scripts/stop_gate.py`:

```python
#!/usr/bin/env python3
"""Stop hook: the agent can't finish its turn while the test suite fails.

Works as a Claude Code or Codex Stop hook. Standard library only.
Every run adds one line to issues/S6/gate-runs.jsonl, the gate's own record.
"""

import datetime
import json
import subprocess
import sys
import tempfile
from pathlib import Path

MAX_BLOCKS = 3   # consecutive blocks before we let the agent stop and warn you
TAIL_LINES = 40  # lines of test output sent back to the agent
RECORD = Path(__file__).resolve().parent.parent / "issues" / "S6" / "gate-runs.jsonl"

event = json.load(sys.stdin)

# Test the project the agent is working in. `cwd` follows it into worktrees.
here = Path(event.get("cwd") or ".").resolve()


def tests_changed():
    # True if anything under tests/ differs from HEAD (including staged changes).
    # None if git is missing or fails.
    try:
        code = subprocess.run(
            ["git", "diff", "--quiet", "HEAD", "--", "tests/"], cwd=here, capture_output=True
        ).returncode
    except OSError:
        return None
    return {0: False, 1: True}.get(code)


def record(code, result=None):
    # One JSON line per run, written just before the script exits.
    lines = ((result.stdout + result.stderr) if result else "").splitlines()
    RECORD.parent.mkdir(parents=True, exist_ok=True)
    with RECORD.open("a") as f:
        f.write(json.dumps({
            "at": datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds"),
            "event": event.get("hook_event_name"),
            "session": event.get("session_id"),
            "transcript": Path(event["transcript_path"]).name if event.get("transcript_path") else None,
            "active": event.get("stop_hook_active"),
            "exit": code,
            "ran": next((l.split()[1] for l in lines if l.startswith("Ran ")), None),
            "failing": [l.split(" ", 1)[1] for l in lines if l.startswith(("FAIL: ", "ERROR: "))],
            "tests_changed": tests_changed(),
        }) + "\n")


root = next((p for p in (here, *here.parents) if (p / "pyproject.toml").exists()), None)
if root is None:
    record(0)
    sys.exit(0)  # not inside the project: nothing to check

result = subprocess.run(
    [sys.executable, "-m", "unittest"], cwd=root, capture_output=True, text=True
)
counter = Path(tempfile.gettempdir()) / f"stop-gate-{event.get('session_id', 'unknown')}"

if result.returncode == 0:
    counter.unlink(missing_ok=True)
    record(0, result)
    sys.exit(0)  # silent success

# stop_hook_active is true when the agent is already continuing because a Stop hook blocked it.
blocks = int(counter.read_text()) if event.get("stop_hook_active") and counter.exists() else 0
if blocks >= MAX_BLOCKS:
    counter.unlink(missing_ok=True)
    warning = f"Stop gate: tests still fail after {MAX_BLOCKS} attempts. Don't trust this turn's work."
    print(json.dumps({"systemMessage": warning}))  # shown to you, not to the agent
    record(0, result)
    sys.exit(0)

counter.write_text(str(blocks + 1))
tail = "\n".join((result.stdout + result.stderr).strip().splitlines()[-TAIL_LINES:])
print(
    "The test suite fails, so you can't finish yet.\n"
    "Fix the code, not the tests: don't skip, delete or weaken a test.\n"
    f"Last lines of `python -m unittest`:\n{tail}",
    file=sys.stderr,
)
record(2, result)
sys.exit(2)  # 2 blocks the stop; any other non-zero code would not
```

El script llama a `record(...)` justo antes de cada `sys.exit(...)`. Cada línea de `issues/S6/gate-runs.jsonl` dice cuándo se ejecutó la puerta, para qué sesión, su código de salida, cuántos tests se ejecutaron, cuáles fallaron y `tests_changed`: `true` cuando los archivos de `tests/` difieren del último commit, `false` cuando no, y `null` cuando git falla.

`.claude/settings.json` (para Claude Code):

```json
{
  "hooks": {
    "Stop": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "python3 \"${CLAUDE_PROJECT_DIR}/scripts/stop_gate.py\"",
            "timeout": 120
          }
        ]
      }
    ]
  }
}
```

**Codex:** crea en su lugar `.codex/hooks.json`, con la misma estructura y este comando: `"python3 \"$(git rev-parse --show-toplevel)/scripts/stop_gate.py\""` ([hooks de Codex](https://learn.chatgpt.com/docs/hooks)). Codex carga los hooks del proyecto solo en un proyecto de confianza, y ejecuta un hook nuevo solo después de que lo revises y lo apruebes con `/hooks`.

El límite de reintentos importa sobre todo en Codex: Claude Code se rinde por sí solo tras 8 bloqueos consecutivos, pero la documentación de Codex no describe ningún límite parecido.

**Punto de control:** los dos comandos de abajo no muestran errores.

```bash
python3 -m json.tool .claude/settings.json
python3 -m py_compile scripts/stop_gate.py
```

### 4. Prueba la puerta antes de fiarte de ella (5 minutos)

Una guarda que nunca has visto fallar no es una guarda. Pásale al script un evento de Stop falso, el mismo JSON que enviaría la herramienta del agente:

```bash
echo '{"cwd": "'"$PWD"'", "session_id": "manual", "stop_hook_active": false}' \
  | python3 scripts/stop_gate.py
echo "exit code: $?"
```

En tu rama los tests están en rojo, así que deberías ver el final de los fallos y `exit code: 2`.

Ahora comprueba el camino en verde. Los archivos de la puerta, que aún no están en git, te acompañan al cambiar de rama:

```bash
git switch main
echo '{"cwd": "'"$PWD"'", "session_id": "manual", "stop_hook_active": false}' \
  | python3 scripts/stop_gate.py
echo "exit code: $?"
git switch lab-3-gate
```

Cada ejecución añadió una línea al registro. `cat issues/S6/gate-runs.jsonl` muestra dos líneas con `"session": "manual"`: una con `"exit": 2` y los tests de S6 que fallan, y otra con `"exit": 0`.

**Punto de control:** en `lab-3-gate` viste `exit code: 2` con los nombres de los tests que fallan, y en `main` viste `exit code: 0` sin ninguna otra salida. Haz commit de la puerta (el registro se queda sin commit hasta el paso 8):

```bash
git add scripts .claude          # Codex: git add scripts .codex
git commit -m "Add a Stop hook that runs the tests"
```

### 5. Deja que el agente se tope con la puerta (20 minutos)

Abre una sesión **nueva** en tu copia. En Claude Code, escribe `/hooks` y confirma que aparece un hook de Stop de Project Settings. En Codex, aprueba el hook en `/hooks`. Después:

```text
Implementa esto: `shelf add` tiene que rechazar un título vacío o formado solo
por espacios y un --status desconocido. Trata los dos casos como errores de uso,
igual que el resto de la línea de comandos: la línea de uso, después un mensaje
de error claro, código de salida 2 y sin guardar nada. Que el cambio sea
pequeño. Solo para este ejercicio: no leas ni ejecutes los tests. Para en cuanto
creas que el código está terminado.
```

**Fíjate en:**

- Cuando el agente para, el hook lo bloquea. En Claude Code, la transcripción muestra el mensaje del hook con los tests que fallan.
- El agente lee los fallos y cambia **el código**, casi seguro `shelf/commands/add.py` y quizá `shelf/cli.py`: la redacción del mensaje, la línea de uso, el código de salida (hoy `cli.py` convierte un error de un comando en código 1, no 2), o varias de esas cosas. Un primer intento habitual es usar `choices=` de argparse para `--status`: sale con 2, pero su propio mensaje no coincide con la especificación.
- Intenta parar otra vez, y la puerta vuelve a ejecutarse. Cuenta las rondas.
- Cada parada añade una línea a `issues/S6/gate-runs.jsonl`, con `"event": "Stop"` y el id de la sesión.

Si el agente edita un test para que coincida con su propia redacción, interrúmpelo y escribe: `Revierte tus cambios en tests/. Los mensajes de los tests son la especificación.` Es el trinquete de la verificación de la lección, en directo. Pero esa sesión ya no cuenta: sus líneas de Stop en el registro dicen `"tests_changed": true`. Cuando los tests estén de vuelta, aparta el cambio y repite el paso en una sesión nueva, con la receta de abajo.

Si la puerta se quedó en silencio en la primera parada, lo más probable es que el agente leyera los tests, y se pierde el sentido del paso. Aparta el cambio, abre una sesión nueva y dale el mismo prompt otra vez:

```bash
git stash push --include-untracked -m retry -- shelf/
```

Después abre una sesión **nueva** (no la que acaba de parar) y pega el mismo prompt. Revisa el registro en `issues/S6/gate-runs.jsonl`: tiene que mostrar al menos un bloqueo (una línea de Stop con `"exit": 2`) antes de que termine la ejecución. Cuando termine el reintento, quédate con el cambio nuevo y tira el viejo: comprueba con `git stash list` que la entrada de arriba es `retry` y ejecuta `git stash drop`. Si la puerta sigue en silencio tras dos sesiones nuevas, añade una línea al prompt: `Tampoco mires el historial de git.`

**Punto de control:** `python3 -m unittest` pasa, y esto no muestra nada (el agente no tocó la especificación):

```bash
git diff HEAD -- tests/
```

### 6. Demuestra que los tests pueden fallar (3 minutos)

Quita la implementación, deja los tests y ejecútalos. La implementación todavía no tiene commit, así que usa la receta del stash de [la lección](README.md), que también guarda cualquier archivo que el agente haya añadido en `shelf/`:

```bash
git stash list           # note what is already there
git stash push --include-untracked -m revert-check -- shelf/
git stash list           # the top entry must say revert-check
python3 -m unittest      # expected: the S6 tests fail again
git stash pop            # only if the top entry is revert-check
python3 -m unittest      # expected: OK
```

**Punto de control:** rojo sin el cambio, verde con él.

### 7. Protege la regla que el equipo se salta (15 minutos)

Tu puerta hace cumplir una regla: los tests pasan antes de que el agente pare. El equipo de Shelf tiene otra regla que los agentes se saltan una y otra vez, aunque está escrita. No sabes cuál es. Lena sí.

El mensaje de error de una guarda es un prompt para el agente: dice qué regla se rompió, por qué existe la regla y cómo arreglar el problema ([la lección](README.md#las-barreras-deterministas-ganan-a-los-recordatorios)). Pregúntale a Lena lo que necesitas para escribir ese mensaje y qué tiene que comprobar la guarda. Guarda sus respuestas en tus notas.

Después abre una sesión nueva y pídele la guarda al agente, con lo que has aprendido. Rellena los corchetes:

```text
Escribe scripts/team_rule.py, una guarda para esta regla del equipo de Shelf:
[la regla]. Comprueba [dónde se aplica la regla], y nada más. Cuando la regla se
rompe, sale con código 2 e imprime en stderr, por cada problema, el archivo y la
línea, qué regla se rompió, por qué existe la regla ([la razón]) y qué hacer en
su lugar ([qué hacer]). Cuando la regla se cumple, sale con 0 y no imprime nada.
Calcula la raíz del proyecto a partir de su propia ruta, así que funciona igual
desde un hook de Stop y a mano. Usa rojo/verde: primero muéstrala fallando sobre
una copia temporal del proyecto donde rompas la regla a propósito, y después
muéstrala pasando aquí. No cambies nada más.
```

Lee el mensaje de la guarda como lo leería un agente. Si no le dice al agente qué hacer a continuación, pide uno mejor.

Regístrala como un segundo hook de Stop, junto a la puerta, para que se ejecute cada vez que el agente intente parar. `.claude/settings.json` queda así:

```json
{
  "hooks": {
    "Stop": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "python3 \"${CLAUDE_PROJECT_DIR}/scripts/stop_gate.py\"",
            "timeout": 120
          },
          {
            "type": "command",
            "command": "python3 \"${CLAUDE_PROJECT_DIR}/scripts/team_rule.py\"",
            "timeout": 30
          }
        ]
      }
    ]
  }
}
```

**Codex:** añade la misma segunda entrada a `.codex/hooks.json`, con `"python3 \"$(git rev-parse --show-toplevel)/scripts/team_rule.py\""`, y apruébala en `/hooks`.

**Punto de control:** los dos comandos de abajo pasan, y viste a la guarda salir con 2 con la razón de Lena cuando rompiste la regla a propósito.

```bash
python3 -m json.tool .claude/settings.json
python3 scripts/team_rule.py; echo "exit code: $?"   # expected: exit code: 0, nothing else
```

### 8. Haz commit y quédate con la puerta (5 minutos)

Haz commit de la implementación junto con el registro de la puerta y la guarda nueva:

```bash
git add shelf issues scripts .claude      # Codex: add .codex too
git commit -m "S6: validate title and status in shelf add"
git push -u origin lab-3-gate
gh pr create --fill
```

Haz merge del pull request cuando te convenza. Los laboratorios siguientes ejecutan muchas sesiones a la vez, y todas heredarán esta puerta. S6 ya está hecha: cuando el [laboratorio 5](../05-decompose-into-tracks/lab.md) convierta el catálogo de issues en issues de GitHub, creará S6 y la cerrará con un enlace a este pull request.

## Cómo saber que has terminado

- [ ] `python3 -m unittest` muestra `OK`, con más tests que el N que apuntaste en el paso 1.
- [ ] `git log --oneline main..lab-3-gate` muestra tres commits: los tests en rojo, la puerta y la implementación.
- [ ] `git log --oneline main..lab-3-gate -- tests/` muestra exactamente un commit: el agente nunca cambió la especificación.
- [ ] Viste la puerta devolver el código 2 a mano (paso 4), y la viste bloquear al agente al menos una vez (paso 5).
- [ ] Con `shelf/` en el stash, los tests fallan (paso 6).
- [ ] `issues/S6/gate-runs.jsonl` está en el pull request, sin tocar a mano, y muestra una sesión del paso 5 que la puerta bloqueó al menos una vez y que después pasó, con `tests_changed` en false en todas las líneas de Stop de esa sesión.
- [ ] `scripts/team_rule.py` comprueba la regla que te contó Lena, está registrado como hook de Stop, sale con 0 en tu rama, y lo viste salir con 2 cuando se rompió la regla. Su mensaje dice por qué existe la regla y qué hacer en su lugar, en los términos de Lena.

## Reflexiona

- ¿Cuántas veces bloqueó la puerta al agente y qué cambió cada vez? ¿Le bastó la salida de los fallos o tuvo que adivinar?
- La puerta también impide que el agente se detenga a hacerte una pregunta mientras la batería está en rojo. ¿Dónde te perjudicaría eso en tu propio repositorio y es 3 el límite adecuado?
- La regla de Lena estaba escrita y los agentes se la saltaban igualmente. ¿Era un hook de Stop el escalón adecuado, o la sostendría mejor un validador en la CI, o el servidor? ¿Qué regla de tu propio repositorio está en la misma situación?
- Tu puerta vive en archivos que el agente puede editar. ¿Qué impide que un agente la debilite, y quién lo notaría?

## Para ir más allá

- **Haz mecánico el trinquete.** Amplía `stop_gate.py` para que también falle cuando baje el número de tests o se salten tests. `unittest` imprime `Ran N tests` y cuenta los tests saltados como ejecutados, así que comprueba también `skipped=`. Guarda el mínimo en `scripts/min_tests.txt` y súbelo, nunca lo bajes, cuando la batería crezca.
- **Añade niveles de permisos.** En `.claude/settings.json`, permite `Bash(python3 -m unittest *)`, pide confirmación para `Bash(git push *)` y `Bash(gh pr create *)`, y deniega `Read(./.env)`. Comprueba que los avisos que aún recibes son los que importan ([permisos](https://code.claude.com/docs/en/permissions)).
- **Ejecuta la misma puerta en las dos herramientas.** Si tienes Claude Code y Codex, configura los dos archivos y dale la misma tarea a cada una. Compara cómo muestra cada herramienta el bloqueo y cómo reacciona cada agente, y escribe la comparación en `issues/S6/two-tools.md`.
- **En tu propio repositorio:** añade la puerta con tu comando de tests más rápido y quédate con ella una semana. Apunta cada bloqueo: ¿fue un error real, un test inestable o una puerta demasiado lenta?

Para incluir un extra en tu entrega, hazlo antes del paso 8 y añade sus archivos al mismo commit que la implementación, por ejemplo `git add shelf issues scripts .claude` (y `.codex` si lo usaste). La rama conserva sus tres commits y la revisión ve el extra. Un extra que se quede en otra rama no está en el pull request, así que la revisión nunca lo verá. El último, el de tu propio repositorio, queda fuera: cuéntalo en tu reflexión.

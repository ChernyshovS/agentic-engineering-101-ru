---
title: "Laboratorio 5 — De un backlog a pistas en paralelo"
module: 5
kind: lab
minutes: 50
level: intermediate
last_reviewed: 2026-12-14
---

# Laboratorio 5 — De un backlog a pistas en paralelo

## Objetivo

Dos cambios en Shelf parecen seguros por separado. Uno añade etiquetas a los libros. El otro versiona el archivo donde se guardan. ¿Puedes dejar que los dos equipos empiecen ya sin perder los libros de nadie cuando los cambios se encuentren? Sigue un libro a lo largo de tu plan y deja tres sesiones listas para el [laboratorio 6](../06-run-sessions-in-parallel/lab.md).

Shelf tiene una usuaria real que no está en el código: Nadia, que dirige un club de lectura y abrió S7. El código no te dice cómo usa Shelf, qué necesita su club ni qué es lo más importante para ella. Se lo preguntas, y tu plan usa lo que te responda.

## Antes de empezar

Usa tu [copia pública de práctica de Shelf](../../../practice/shelf/README.md) del laboratorio 0. El laboratorio 4 usó un repositorio de reuniones aparte. No lo toques. Puedes trabajar solo, con un agente de código, Git y la CLI de GitHub. Comprueba `gh repo view`, `gh auth status` y `git status`. Empieza desde un main limpio y al día. Ejecuta `git switch -c lab-5-plan`. Este es un PR de planificación. Deja el código de las funcionalidades para el laboratorio 6.

Guarda un archivo de notas fuera del repositorio, por ejemplo `~/notes/lab-5.md`.

### Nadia

Nadia está en **Ask Nadia**, en la página de este laboratorio en la Academy, justo encima de la entrega.

- Dirige un club de lectura que usa Shelf y abrió S7. Sabe cómo usa Shelf hoy, qué necesita el club y qué es lo más importante para ella. No conoce el código.
- Responde solo lo que le preguntes, y brevemente. Haz una pregunta por mensaje, en pocas palabras.
- Tu agente no puede hablar con ella. Si necesitas algo de ella, se lo preguntas tú y se lo cuentas al agente. No dejes que un agente use el chat por ti.
- La Academy guarda tu conversación con ella y la envía junto con tu entrega.

Si sigues el curso sin la Academy, pide a un colega que haga de Nadia. Antes de empezar, esa persona decide en privado cómo usa hoy lo que imprime Shelf, qué necesita el club de S7 y qué issue abierta necesita primero, y responde solo lo que le preguntes.

## Pasos

### 1. Encuentra la colisión (15 minutos)

Abre tu agente en la carpeta de Shelf. En la Academy, elige **Copy task for my agent** y pégala en la sesión. Incluye las descripciones de las nueve issues. Si lees en GitHub, pega el prompt y después el catálogo enlazado en el mismo mensaje.

```text
Usa las nueve issues de Shelf que figuran a continuación. Ejecuta gh repo view y muéstrame el propietario y el repositorio. Espera mi confirmación antes de crear o modificar issues.

Cuando confirme, lista las issues abiertas y cerradas. Busca cada ID del catálogo entre las issues existentes, incluidas las cerradas. Crea solo las que falten con gh issue create. Usa el título exacto y las secciones Problema, Criterios de aceptación, Archivos que probablemente cambian y Fuera de alcance. Escribe cada cuerpo en un archivo temporal y usa --body-file para conservar el Markdown. Deja vacíos los campos de etiquetas, responsables e hitos.

Si completé el laboratorio 3, pídeme la URL del pull request de S6. Cuando te la dé, enlázalo en un comentario y cierra S6 si sigue abierta. Si me salté el laboratorio 3, deja S6 como está.

Muéstrame una tabla con los nueve IDs, los números de issue, los títulos y los estados. Para ahí para que pueda comprobar el resultado.
```

[Nueve descripciones de issues de Shelf](../../../practice/issues/es.md "copy-task")

En la misma sesión, pregunta:

```text
Lee las issues abiertas, shelf/ y los tests. ¿Qué cambios podrían romperse
entre sí aunque Git los integre sin conflictos? Muestra un archivo y un
símbolo de cada lado. ¿Qué trabajo necesita que se responda antes una
pregunta?
Para antes de elegir un orden o escribir un plan.
```

**Punto de control:** Abre tú mismo el código. Encuentra dónde un libro se convierte en datos guardados y dónde se vuelve a leer. En `kb/tracks.md`, nombra un archivo y un símbolo, la suposición de la que dependen los dos cambios y un fallo que Git podría pasar por alto. Compartir un archivo no basta para explicar el riesgo.

El código no es lo único que depende de lo que Shelf imprime y guarda. Pregunta a Nadia lo que necesites saber sobre cómo usa Shelf hoy. Apunta sus respuestas en tus notas, con sus palabras, junto con el número de tu pregunta: q1 es la primera que le enviaste, q2 la segunda. Si un cambio rompiera algo de lo que ella depende, añádelo a los riesgos de `kb/tracks.md` y di qué tiene que pasar antes de que ese cambio haga merge.

### 2. Sigue un libro a través del cambio (10 minutos)

Tú decides qué cambio hace merge primero. Reutiliza una decisión existente en este repositorio si sigue siendo válida. Antes de pedirle al agente que escriba instrucciones, elige un libro e imagina a un usuario guardándolo **entre los dos merges**.

Añade tres líneas breves al plan, con tus propias palabras.

- **Entre los merges.** ¿Cómo queda este libro en disco después del primer cambio? Incluye el formato y los campos que importan.
- **Después de los dos.** ¿Qué debe leer la siguiente versión y qué debe escribir en el siguiente guardado? Indica un valor concreto que puedas comprobar.
- **Fallo.** ¿Qué verías si la segunda sesión mantuviera sin más su suposición original?

Pide a tu agente que ponga a prueba tu ejemplo. Corrige el plan si hace falta. No hace falta implementar nada ni ejecutar tests.

**Punto de control:** Quien lea tu ejemplo puede saber si un libro sobrevivió a la transición, aunque los dos cambios pasen sus propios tests.

### 3. Decide qué puede empezar a la vez (15 minutos)

Registra tu orden, la fecha, el motivo y la obligación de la segunda pista en `kb/decisions/D-0001-storage-change-order.md`. Reutiliza un registro existente si procede. Repite el orden y el motivo en `kb/tracks.md`. Con tu aprobación, haz que el agente enlace la decisión y añada coordinación a C1 y C2. Vuelve a leer las dos issues con `gh issue view`.

En el plan, asigna cada pista de trabajo (track) a los archivos que afecta. Distingue los archivos compartidos de un formato de datos compartido. Enumera qué puede empezar ya, qué tiene que hacer merge primero y por qué.

Dos cosas de este paso dependen de Nadia, no del código:

- **Valor.** La pista A ejecuta sus issues una tras otra, así que su orden es una decisión de prioridad. Averigua con Nadia qué es lo más importante para ella y cuándo, y ordena A por valor, no por comodidad.
- **S7.** Es una petición suya. Pregúntale lo que necesites para decidir cuál es la primera porción de S7. Registra su respuesta, qué cambiaría esa porción (comandos, y si cambia el formato del archivo de la estantería) y a qué pista tiene que esperar. No la implementes.

Todo lo que el plan tome de Nadia cita el número de tu pregunta, por ejemplo "(Nadia, q2)".

- **A** se ocupa de S4 y S5 en secuencia, además de cualquier S1, S2, S3 o S6 que siga abierta. Un PR por issue. Reutiliza los PR pendientes y deja cerrado lo que ya está cerrado. A hace merge primero.
- **B** toma C1, las etiquetas.
- **C** toma C2, las versiones del archivo.

**Punto de control:** Las tres pueden empezar en worktrees separados. Dos personas que lean el plan deberían estar de acuerdo en qué pista se integra la última y qué debe comprobar.

### 4. Prepara los tres arranques (10 minutos)

Pide a tu agente que redacte `kb/kickoffs/a.md`, `kb/kickoffs/c1.md` y `kb/kickoffs/c2.md`. Cada uno necesita un objetivo, una primera comprobación, límites, un worktree y un `SHELF_PATH` propios, y un final observable. Los dos prompts de almacenamiento tienen que coincidir en tu orden. Dale al segundo la comprobación concreta del paso 2.

Lee ese segundo prompt por sí solo. ¿Mantendría intacto tu libro? Arregla todo lo que siga abierto a interpretación. Si ya funciona, déjalo como está.

**Punto de control:** Añade al área de preparación solo tus archivos de planificación. Ejecuta `git diff --cached` y revisa el plan y los tres prompts. Haz commit, push y abre un pull request público contra el main de tu propio Shelf. Envía la URL del PR en Academy. Déjalo disponible para revisión y haz merge del plan antes de empezar el laboratorio 6.

## Cómo saber que has terminado

- [ ] Las nueve issues existen una sola vez cada una, y C1 y C2 apuntan a la misma decisión.
- [ ] Mi plan nombra un contrato compartido, un lugar del código y un libro concreto antes y después del segundo merge.
- [ ] El plan separa el orden de arranque del orden de merge, asigna archivos a pistas y ordena la pista A según lo que Nadia necesita primero.
- [ ] El plan recoge la respuesta de Nadia sobre S7 y qué cambia y de qué depende su primera porción.
- [ ] Todo lo que el plan toma de Nadia cita el número de mi pregunta.
- [ ] Mi PR público de planificación incluye tres archivos de arranque. La última pista puede comprobar la compatibilidad a partir de sus instrucciones.

## Reflexiona

En la Academy, nombra el orden que elegiste, una consecuencia de invertirlo y por qué aceptas ese equilibrio. Después nombra una respuesta de Nadia que cambió tu plan, y qué cambió. Máximo 600 caracteres.

## Para ir más allá

- **Escribe la primera porción de S7 como una issue.** En tu PR, añade `kb/issues/s7-first-slice.md`: el cuerpo de una issue autónoma para la porción que se deduce de la respuesta de Nadia, con problema, evidencia, esbozo de la solución, criterios de aceptación, fuera de alcance y coordinación con la pista de la que depende. Deja la implementación en pausa.
- **Prueba un paquete de traspaso.** Separa hechos verificados, creencias y preguntas abiertas. Dale a una sesión nueva solo tu prompt de arranque. Incluye el paquete y una nota breve sobre lo que la sesión recuperó o se dejó y cómo lo comprobaste.

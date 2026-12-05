# CONTENIDO — Portfolio v2

> Todo el texto y los archivos de la web, slot por slot. Lo escribe Pablo, sin grill.
> Los slots salen de [`SECCIONES.md`](SECCIONES.md): si falta o sobra uno, se corrige allá primero.

**Cómo llenarlo:**
- Reemplaza cada `⟨por escribir⟩`. Para ver lo que falta, busca `⟨` en el archivo.
- **El copy va en inglés** ([BRIEF](BRIEF.md#4-idioma)). Las notas para ti siguen en español.
- Cada slot trae su límite práctico y el link a la regla. **Si un texto no cabe, se acorta el texto, no el diseño.**
- Lo que ya está escrito (Work (3), Replay, ✓ Do…) se decidió en SECCIONES. Si quieres cambiarlo, se cambia allá.

**Voz (Pablo, 2026-10-17):**
- **Decir lo que algo hace, directo.** Nada de «no hace X, hace Y» ni «X, not Y». **Por qué:** es la muletilla más reconocible del texto hecho con IA, y gasta media frase en algo que no pasó.
- **Nada encima del titular.** La sección empieza con su titular-tesis; la etiqueta corta vive solo en el índice lateral. **Por qué:** una etiqueta encima del titular es un eyebrow ([Nunca](REFERENCIAS.md#nunca)), y la limpieza es la regla.
- **Solo afirmar lo que es cierto y se puede decir en público.** **Por qué:** cada frase la tienes que sostener en una entrevista.

## Estado

| Página | Estado |
|---|---|
| Antes de escribir | listo |
| Global (nav, CTA, metadatos) | datos listos · faltan frase del CTA y metadatos |
| Home | pendiente |
| 404 | pendiente |
| Agentes (entra en v2.1) | texto en borrador ✎ · faltan imágenes y vídeo · Gaia en construcción |
| Design System | texto en borrador ✎ · faltan una cadena de tokens, imágenes y vídeo |
| MeLi benefits-engine | texto en borrador ✎ · faltan imágenes y vídeo |
| RappiCard | texto en borrador ✎ · faltan imágenes y vídeo |

**Mandan los 4 case studies** ([BRIEF](BRIEF.md#9-plan-de-lanzamiento)): cada uno cierra su contenido antes de pasar al siguiente.

---

## 0. Antes de escribir

Dos decisiones que el BRIEF dejó abiertas y que condicionan el resto.

- **Hilo del storytelling** ([BRIEF](BRIEF.md#7-primera-impresión-y-tono)): condiciona el hero y el About, así que va antes de la home. **el punto de inflexión** (layoff en Mercado Libre → diseñar con IA en RappiPay). Decidido el 2026-10-18; cómo se cuenta, en el BRIEF.
- **Material de MeLi** ([BRIEF](BRIEF.md#11-riesgos-abiertos)): qué capturas y qué métricas se pueden mostrar, y quién lo confirmó: **todo**, las capturas y la cifra de +10 días. Confirmado (Pablo, 2026-10-17).

---

## 1. Global

### Nav · [regla](SECCIONES.md#2-nav)

- **Nombre (desktop y tablet):** Pablo Perea Bohórquez
- **Nombre en móvil:** el mismo, salvo que con los tres items no quepa en 327 px a 16 px. **No cabe:** con el nombre completo la nav mide 379 px (medido en Helvetica Neue). En móvil va **Pablo Perea** (296 px).
- **Items:** Work (3) · About · Contact

### CTA (cierra todas las páginas) · [regla](SECCIONES.md#7-cta-final-footer-global)

- **Frase (link `mailto:`):** ✎ Let's talk.
  Límite: corta. Va en Bold a 48 px en móvil, donde caben ~11 letras por línea: máximo 2 líneas.
- **Email:** pabloperea96@gmail.com
- **LinkedIn (URL):** https://www.linkedin.com/in/pablopereab/ · texto del link: LinkedIn
- **CV (archivo PDF):** [`docs/cv-en-2026.pdf`](cv-en-2026.pdf) · texto del link: CV

### Metadatos

No son slots de SECCIONES, pero la web los necesita: el título de la pestaña y lo que se ve al compartir el link.

- **Título de la home:** ⟨por escribir⟩ · el de cada case study es «nombre del proyecto — tu nombre»
- **Descripción para compartir (~150 caracteres):** ⟨por escribir⟩
- **Imagen para compartir (1200×630):** ⟨por escribir⟩

---

## 2. Home

### Entrada: el saludo · [regla](SECCIONES.md#5-entrada-el-saludo)

- **Saludo:** ✎ Hi, I'm Pablo.
  Límite: 1–3 palabras. Si la web carga rápido, dura medio segundo: tiene que leerse de un vistazo.

### Hero · [regla](SECCIONES.md#3-hero-de-la-home)

- **Frase:** I design products people grow into, and help the teams behind them grow too. *(elegida por Pablo el 2026-10-18 entre otras 20 opciones: habla del valor y deja fuera la IA y las palabras. Medida: 4 líneas a 1280 y en móvil, 3 a 1440 y en tablet, igual en Inter. A 1280 la última línea queda con una sola palabra, «too.»; se resuelve al construir con `text-wrap: balance`)*
  Límite: ~12–16 palabras, 3–4 líneas en desktop. El primer proyecto de la lista tiene que verse sin scroll a 1440×900 y a 375×812.

### Lista de trabajo · [regla](SECCIONES.md#4-lista-de-trabajo)

Estos nombres y fichas son también el titular y la ficha de cada case study, y su bloque de «siguiente proyecto». Se escriben solo aquí.
Límite del nombre: 1–2 líneas en todos los breakpoints. Medido en Helvetica Neue el 2026-10-17: caben ~30 letras por línea a 48 px en desktop y ~15 a 40 px en tablet, que es el más estrecho.

| # | Nombre en la web | Rol | Empresa | Año | Vídeo 4:3 (o imagen fija) |
|---|---|---|---|---|---|
| 1 | Gaia: end-to-end feature builder *(Superagente + skills de diseño)* | Product Designer | RappiPay | 2026 | ⟨por escribir⟩ |
| 2 | Design System *(Rediseño del Design System)* | Product Designer | RappiPay | 2026 | ⟨por escribir⟩ |
| 3 | Seller Stock Incentives *(Benefits-engine)* | UX Designer / Content Designer | Mercado Libre | 2025 | ⟨por escribir⟩ |
| 4 | RappiCard Secured *(RappiCard)* | Product Designer | RappiPay | 2026 | ⟨por escribir⟩ |

Los roles salen del [CV](cv-en-2026.pdf), que es lo que abre el recruiter: tienen que decir lo mismo.
«Gaia» es público (Pablo, 2026-10-17). «Superagent» salió del nombre para que entre en 2 líneas en tablet: va en la primera tesis del case study.
En cursiva va el nombre de trabajo del [BRIEF](BRIEF.md#6-trabajo-que-se-muestra), como referencia: no sale en la web.

### About · [regla](SECCIONES.md#6-about)

- **Notas de Pablo para el About (en bruto, 2026-10-18; privadas, no se publican tal cual):**
  - **El equipo.** Al llegar a RappiPay, diseño bajaba las pantallas que le pedían y no participaba en construir el producto; archivos sin estructura, mala documentación. Desde entonces: participación activa del equipo, visibilizar el trabajo, estándares, templates, vínculo con desarrollo, y persuadir a quienes deciden (dark mode). Hoy diseño tiene voz y participa en las decisiones. «De las experiencias más enriquecedoras.»
  - **El punto de inflexión.** Con el ascenso de la IA, Pablo quedó en el layoff de Mercado Libre (enero de 2026), con el susto que eso trae. RappiPay le dio la oportunidad (abril de 2026): ahí implementó IA para potenciar su trabajo y pasó del contenido al diseño, cerca de producto. Se paró y siguió aprendiendo. Le da miedo contarlo y quiere cambiar eso.
  - **Lo que sigue.** Acercarse a los datos y los números, y participar en la conversación de profitability.
- **Primera frase (en grande):** ✎ In January 2026 I was laid off. Months later I was designing the AI my team works with. *(medido: 4 líneas a 1280 y en móvil, 3 a 1440 y en tablet)*
  Límite: igual que el hero, 3–4 líneas en desktop. Es la bio empezando fuerte, no un título.
- **Bio:** 2–3 párrafos en primera persona, con humor. Va después de la primera frase, así que no repite el layoff.

  ✎ I studied psychology, then literature, and spent my first working years writing: brand concepts, naming and voice for more than ten brands. Words turned out to be good training for design. Most of an interface is sentences.

  ✎ At Mercado Libre I spent three years as a UX and content designer for Fulfillment, working for sellers across Latin America, China and the United States. When I joined RappiPay, design mostly delivered the screens it was asked for. Today we take part in product decisions, with our own design system, shared standards and an agent that handles the paperwork. I'm also a partner at Binalogue's Colombia chapter, which keeps me close to the business side of the work.

  I'll always be looking for the next big challenge that will drive my creativity and my skills to create experiences worth living and interacting with. *(de Pablo, 2026-10-18. Se queda así: Pablo lo prefiere aunque «looking for the next big challenge» roce la regla de no dar señal de open to work.)*

- **Trayectoria** (una línea por etapa: empresa · rol · años, de la más reciente a la más antigua):

  | Empresa | Rol | Años |
  |---|---|---|
  | RappiPay | Product Designer | 2026 |
  | Binalogue | Partner — Colombia chapter | 2026 |
  | Mercado Libre | UX Designer / Content Designer | 2022–2026 |
  | Lavalentina Design | Copywriter & Brand Designer | 2022 |

  **Ojo:** el CV todavía no tiene la etapa de Partner (solo Junior Copywriter, 2021). Hay que sumarla al CV para que la web y el PDF digan lo mismo.

  Cómo se dice «en paralelo» en la línea de Binalogue: ⟨por escribir⟩

---

## 3. 404 · [regla](SECCIONES.md#404)

- **Frase (en grande):** ⟨por escribir⟩
- **Texto del link a la lista de trabajo:** ⟨por escribir⟩

---

## 4. Case studies

Los cuatro usan la [plantilla](SECCIONES.md#8-plantilla-de-case-study). El titular y la ficha salen de la [lista de trabajo de la home](#2-home); «siguiente proyecto» y el CTA se arman solos.

**Cada sección del cuerpo** lleva:
- **Titular-tesis:** con él empieza la sección; no lleva nada encima.
- **En el índice:** 1–2 palabras. Solo aparece en el índice lateral (desktop), nunca en la página.
- **Titular-tesis (cómo escribirlo):** afirma algo («Sellers kept stock 10 days longer»), nunca «Process» ni «Results».
- **Texto:** en párrafos cortos. La columna mide ~380 px.
- **Imágenes** ([regla](SECCIONES.md#imágenes-del-cuerpo)), una línea por imagen: archivo · texto alternativo · pie (opcional) · captura clara (sí/no, lleva borde) · a sangre (sí/no, máximo una por case study y solo horizontal).

Para sumar una sección, copia un bloque de sección entero.

**El texto alternativo (alt)** no está en SECCIONES, pero cada imagen lo necesita para quien usa lector de pantalla. Dice lo que la imagen muestra, no lo repite el pie.

### 4.1 Agentes · [variante](SECCIONES.md#9-variante-case-study-de-agentes)

- **Imagen del hero:** ⟨por escribir⟩ · horizontal, con el centro limpio (el titular va abajo a la izquierda y la nav arriba)
- **Cifra estrella:** ninguna. El tiempo de discovery es una estimación que varía según la iniciativa; el resultado se cuenta como cambio cualitativo en el cierre (Pablo, 2026-10-17).

> ✎ = propuesta de Claude a partir de las notas de Pablo (2026-10-17). Sale la marca cuando Pablo la aprueba o la reescribe.

**Notas de Pablo (en bruto, 2026-10-17)**
- Frustraciones: equipos pequeños, con sobrecarga, ineficiencia, reprocesos e incoherencias; y había que agregar valor más rápido ante el aumento de neobancos en Colombia y el mundo.
- Fricciones: documentos para la aprobación de legal, CX y demás; análisis de investigaciones, planificación de hipótesis y prototipos para tests; flujos, referentes y benchmarks página por página, captura por captura; formatos que no se correspondían entre sí y todo desagregado.
- Qué es Gaia: la analogía es «un Claude a la medida de RappiPay», como el que todo el mundo usa para sus cosas, pero para sacar iniciativas. **No está construido sobre Claude**: en la web no se nombra Claude. Tiene el conocimiento de la compañía (dominios, reglas, código, diseños). Centraliza y agiliza la creación de features, del discovery al desarrollo. Potencia a las personas, no las reemplaza.
- Rol: skills y agentes para las etapas de discovery y sus casos de uso; el user flow de todo el pipeline hasta la entrega del PRD y el diseño a desarrollo; el UX de la plataforma según ese pipeline.

**Overview**
- Pregunta-titular: ✎ What if a small team could move at neobank speed?
- Respuesta (2–3 frases): ✎ Gaia is RappiPay's internal AI assistant for building features. It knows the company's domains, rules, code and designs, and carries an initiative from discovery to development. It takes on the slowest, most repetitive work, so the team spends its time on decisions.
- En el índice: ✎ Overview

**1. Frustración en primera persona**
- Titular-tesis: ✎ We were too few people for the speed the market asked for
- Texto: ✎ Our product teams are small. Every new initiative fell on the same few people, who had to research, write, design and document it, and the overload showed up as rework and deliverables that contradicted each other. Meanwhile, new neobanks kept launching in Colombia and everywhere else. We needed to add value faster without burning the team out.
- Imágenes: ⟨por escribir⟩
- En el índice: ✎ Problem

**2. Las fricciones concretas**
- Titular-tesis: ✎ Most of discovery went into assembling the base
- Texto: ✎ Before anyone could make a product decision, someone had to build the base: documents for legal and CX approval, research plans and hypotheses, prototypes for user tests, flows, and benchmarks captured one screen at a time. Every format came from a different place and none of them fit together, so keeping it all in order took as long as the work itself.
- Imágenes: ⟨por escribir⟩
- En el índice: ✎ Friction

**3. La decisión clave (por qué X y no Y)**
- Notas de Pablo (en bruto): checkpoints con humano para que el criterio, la decisión y la creatividad queden del lado del equipo. Al principio se quería delegar al agente todo lo posible; se revirtió porque el discovery y el diseño piden menos determinismo, más heterogeneidad, ruptura de ideas y discusión: hacer producto. Costo aceptado: más tiempo de discovery y diseño, justificado porque lo que sale es genuino y no guiado por resultados genéricos de IA.
- Titular-tesis: ✎ Every decision still passes through a designer
- Texto: ✎ At first, the plan was to hand the agent as much of the work as possible. We reversed it. Agentic development rewards determinism, and discovery and design need the opposite: different perspectives, ideas that break the frame, and arguments that end in a decision. So Gaia runs the repeatable stages, and the team owns the checkpoints where we validate, decide and add context. That makes discovery and design slower than handing everything to the agent. We accept the cost because it keeps the work original.
- Imágenes: ⟨por escribir⟩
- En el índice: ✎ Decision

**4. Qué hace el agente por dentro**
- Notas de Pablo (en bruto): caso de ejemplo, bolsillos compartidos con otras personas. Fue una iniciativa real que se descartó, así que se puede usar; el hallazgo del paso 5 es inventado y Pablo lo aprobó (2026-10-17). **Cuando haya una iniciativa entera hecha con Gaia, reemplaza a este caso.** Gaia ayuda a definir el problema, revisa la base de conocimiento (research previo, CX, mercado), ayuda a escribir una solución, corre benchmark de producto y de diseño, triangula y dice si hay que ajustar o pivotear, extrae las hipótesis que el benchmark no resuelve y, en paralelo, plantea un happy path y wireframes. Si el equipo decide testear: prototipo y papeleo de la metodología; después analiza las entrevistas que hace el equipo y propone ajustes al flujo. Sigue el Hi Fi para desarrollo, hasta code review y salida. Más de 15 skills de discovery, research y diseño; entre ellas product-benchmark, design-benchmark, hypothesis-writer, value-prop-builder, interview-analysis, emergent-category-creation, user-flow-diagram, ux-copy, translation y documentation (nombres reales, se pueden mostrar). Entrega final: un PRD con enlaces al research, Figma y lo demás que necesita desarrollo.
- Titular-tesis: ✎ Gaia carries an initiative from a question to a PRD
- Texto: ✎ Take a typical request: letting people share a pocket with others. Gaia helps whoever leads the initiative define the problem, pulls what RappiPay already knows from past research and CX, and drafts a first solution. It runs a product benchmark and a design benchmark, triangulates them and flags whether to adjust or pivot. Whatever the benchmarks can't answer becomes a hypothesis for research, while a first happy path and wireframes take shape in parallel. If the team decides to test, Gaia prepares the prototype and the paperwork, then helps analyze the interviews the team runs and proposes changes to the flow. The final deliverable is a PRD that links the research, the Figma files and everything development needs. It all runs on more than 15 skills for discovery, research and design.
- **Simulación** ([regla](SECCIONES.md#simulación-guionizada)): 4–6 pasos. Guion representativo, sin datos reales de RappiPay. Cubre el arranque del caso, hasta el primer checkpoint; el recorrido completo lo cuenta el texto.

  | Paso | Qué se ve | Texto |
  |---|---|---|
  | 1 | Pedido | ✎ I want people to be able to share a pocket with friends or family. Where do we start? |
  | 2 | Razonamiento | ✎ First, the problem. Who already shares money, and what goes wrong when they do? Checking past pocket research and CX reports. |
  | 3 | Skill que elige | ✎ Running product-benchmark: how shared pockets and joint accounts work in other fintechs. |
  | 4 | Skill que elige | ✎ Running design-benchmark: how they handle inviting someone, permissions and leaving a shared pocket. |
  | 5 | Resultado | ✎ Ran value-prop-builder and hypothesis-writer. The market supports the idea; permissions are where it gets hard. Three hypotheses for research, and a first happy path from user-flow-diagram. |
  | 6 | Checkpoint | ✎ Your call: keep the direction, adjust it, or pivot? |

  - Aviso de que el guion es representativo: ✎ A representative scenario. It contains no real RappiPay data.
  - Links: Replay · Next step (con movimiento reducido)
- En el índice: ✎ How it works

**5. Cierre con una idea**
- Notas de Pablo (en bruto): gracias a las skills y a dejar de perder tiempo en documentación y papeleo, los diseñadores dedican más tiempo a pensar las pantallas y la experiencia, y a subir el estándar de los entregables.
- Titular-tesis: ✎ The time we saved went back into the screens
- Texto: ✎ With skills handling the documentation and the paperwork, the designers on the team spend that time on what people actually use: the screens, the experience, and the standard of what we hand off.
- En el índice: ✎ Outcome

### 4.2 Design System · [variante](SECCIONES.md#10-variante-case-study-de-design-system)

- **Imagen del hero:** ⟨por escribir⟩
- **Cifra estrella:** ninguna; el resultado es cualitativo.

**Notas de Pablo (en bruto, 2026-10-17)**
- Contexto: RappiPay es otra compañía, pero vive dentro de la app de Rappi: una app dentro de otra. El sistema de diseño era compartido con Rappi, cuya audiencia, funcionalidades y propósito son muy distintos. Por eso se independizaron.
- Rol: empezó apoyando la creación de componentes y pasó a liderar el sistema, de los colores a los componentes. Con otros 2 diseñadores en Figma, y de la mano con el equipo de desarrollo (Flutter y SDUI) para que no haya lost in translation de Figma a código.
- Alcance: todo. Tokens, guidelines, documentación, componentes, Figma y el sitio web del sistema (en proceso).
- Principios: diseño atómico, con Material 3 y HIG como referentes. Resolver la desconexión entre diseño y desarrollo: reuniones semanales de avances y alineación. Documentación de cómo construir pantallas y frames en Figma para que un agente las lea y entienda. «La versión 8 del desorden es la versión 1 de la sincronía, la escalabilidad y la consistencia.» Un back to basics.
- Tokens: una sola librería de primitivos de la que salen todos los semánticos. Ej.: indigo-500 → color/brand.
- Do/Don't: nombres distintos para lo mismo en pantallas diferentes; publicidad sin control (siempre visible, sin poder quitarla); tipografías fuera del sistema.
- Banco: en papel RappiPay no es un banco; trabaja para serlo y tiene que actuar como uno, porque es lo que esperan sus usuarios. En la web no se le llama banco; decir que trabaja para serlo sí se puede (Pablo, 2026-10-17).
- Dark mode: al inicio no se quería (no gastar tiempo ni energía). Pablo bajó propuestas, se testearon y gustaron; desarrollo, producto y diseño están onboard. Aún no está construido. En la web, contado sin culpables (no se menciona a la líder).
- Estándares: librerías de uso interno para documentar y referenciar elementos, pantallas y comportamientos; templates de archivos de proceso y de handoff; más vínculo con desarrollo para escuchar sus dolores.
- Arquitectura de información: el mayor dolor, nunca se había hecho. Pablo impulsó documentar todo en Excel, organizar, definir reglas y patrones. En curso: va como «lo que sigue».
- Resultado: un sistema para las necesidades y oportunidades de RappiPay como banco; procesos estandarizados y patrones más predecibles entre vistas.

**Overview**
- Pregunta-titular: ✎ How do you make a fintech feel like a bank inside a delivery app?
- Respuesta (2–3 frases): ✎ RappiPay is a separate company that lives inside the Rappi app, and it shared Rappi's design system, made for a different audience, different features and a different purpose. RappiPay is working toward becoming a bank, and its users already expect it to act like one. So we built our own system: one set of tokens, components and guidelines, made with engineering to meet that standard.
- En el índice: ✎ Overview

**Principios** (3–4, cada uno es una sección)

| # | Titular-tesis | Texto | Imágenes | En el índice |
|---|---|---|---|---|
| 1 | ✎ Everything starts from one library of primitives | ✎ We went back to basics with atomic design, using Material 3 and Apple's HIG as references for what a financial product needs. A single library of primitives feeds every semantic token, and every component is built from those tokens. Every value on screen traces back to it. | ⟨por escribir⟩ | ✎ Foundations |
| 2 | ✎ Figma and code describe the same component | ✎ I led the system with two other designers, side by side with the engineers who implement it in Flutter and server-driven UI. Weekly reviews with engineering settled each open question before it reached a screen, and every component is built in Figma the way it's built in code, so nothing gets lost in translation. We also set the standards around it: internal libraries to document and reference elements, screens and behaviors, and templates for process and handoff files. | ⟨por escribir⟩ | ✎ Engineering |
| 3 | ✎ Screens are built so an agent can read them | ✎ We documented how to build frames and screens in Figma so that an AI agent can read and understand them. The same structure that makes a file legible to an agent makes it predictable for the next designer. | ⟨por escribir⟩ | ✎ Agents |

**Tokens**
- Titular-tesis: ✎ Each color has one source and one meaning
- Texto: ✎ Primitives hold the raw values. Semantic tokens give them a meaning in RappiPay's product, and components only use semantic tokens. Changing the brand means changing one reference.
- Ejemplos del diagrama, una cadena por fila:

  | Primitivo | Semántico | Uso |
  |---|---|---|
  | indigo-500 | color/brand | Background gradients, checkboxes, radio buttons and simple interactions |
  | ⟨por escribir⟩ | ⟨por escribir⟩ | ⟨por escribir⟩ |

- En el índice: ✎ Tokens

**Do / Don't**
- Titular-tesis: ✎ Three rules that fixed the most common mistakes
- Pares (las etiquetas «✓ Do» y «✕ Don't» ya están):

  | # | Imagen Do | Por qué | Imagen Don't | Por qué |
  |---|---|---|---|---|
  | 1 | ⟨por escribir⟩ *(un nombre para cada cosa, en todas las pantallas)* | ✎ People learn a word once and recognize it everywhere. | ⟨por escribir⟩ *(la misma cosa con nombres distintos)* | ✎ Each new name makes people wonder whether it's a different feature. |
  | 2 | ⟨por escribir⟩ *(una promoción que se puede cerrar)* | ✎ People stay in control of what they see. | ⟨por escribir⟩ *(una promoción fija, sin forma de cerrarla)* | ✎ A financial app that takes control away loses trust. |
  | 3 | ⟨por escribir⟩ *(solo los estilos de texto del sistema)* | ✎ Text looks and behaves the same across the app. | ⟨por escribir⟩ *(una tipografía de fuera del sistema)* | ✎ Every exception makes the app feel like several apps. |

  El ejemplo incorrecto tiene que verse incorrecto por su contenido: no hay verde ni rojo que lo marque.
- En el índice: ✎ Do and don't

**Decisión clave: dark mode**
- Titular-tesis: ✎ We tested dark mode before anyone agreed to it
- Texto: ✎ Dark mode wasn't in the initial plan: it looked like time and energy the team didn't have. I put together proposals for how we could build it on the new tokens, we tested them, and they landed. Design, product and engineering are now on board, and it's on the roadmap.
- Imágenes: ⟨por escribir⟩ *(las propuestas o el test)*
- En el índice: ✎ Dark mode

**Cierre**
- Titular-tesis: ✎ Version 8 of the mess became version 1 of the system
- Texto: ✎ We started from scattered files and little documentation. RappiPay now has a design system built for its own needs and opportunities as a financial product. Processes are standardized, patterns are predictable across views, and design and engineering work from the same source. Next comes the information architecture: documenting every screen, defining rules and setting patterns, so the app is as consistent as the system behind it. The documentation site is in progress.
- En el índice: ✎ Outcome

### 4.3 MeLi benefits-engine · [regla](SECCIONES.md#11-meli-benefits-engine-y-rappicard)

- **Imagen del hero:** ⟨por escribir⟩
- **Cifra estrella:** +10 días de stock almacenado frente al grupo control, en un mes (sección 3). Medida en la POC; se puede mostrar ([Antes de escribir](#0-antes-de-escribir)).

**Notas de Pablo y fuente (2026-10-18)**
- Fuente: los frames «poc» del [archivo de Figma del portafolio](https://www.figma.com/design/9dEa793dvEy5mYv1ZNCyWy/?node-id=1-10124) (poc-1 a poc-12), una presentación en español.
- Problema: los productos más vendidos de Full tenían tiempos de entrega y costos de envío muy altos por falta de stock. Quebrar stock en productos que se venden o se proyecta que se venderán bien significa ventas perdidas cada día, para el vendedor y para MeLi, que no puede distribuirlo donde habrá demanda.
- Vendedores: enviaban stock para pocas semanas y preferían varios envíos al mes en vez de uno grande que asegurara cobertura nacional.
- Por qué Brasil: más de 5 bodegas, de los países que más facturan, y muy baja cobertura de demanda.
- POC: octubre de 2024 (lanzamiento 4 oct, seguimientos 13 y 21, cierre 4 nov). Universo: 12.6k vendedores, 69k productos, 15M de unidades. KPI: días de stock almacenado. Comunicación por mail, WhatsApp y push.
- Grupos: 1 almacenamiento gratis (4 meses) · 2 exoneración de cargos por stock antiguo · 3 retiro gratis de lo no vendido · 4 todos los beneficios · 5 solo la propuesta de valor · control sin comunicación.
- Resultados (días de stock): control 10 · propuesta de valor 19 (+9) · cargos por stock antiguo 20 (+10) · retiro gratis 20.6 (+10.6) · almacenamiento gratis 20.8 (+10.8) · todos 21 (+11). Promedio +10. El beneficio más atractivo fue el almacenamiento gratis.
- Decisión: tras la POC se empezó por implementar el beneficio de cargos por stock antiguo, aunque fuera el más difícil.
- Decisión, porqué: estrategia de producto. Venían nuevas iniciativas, y justo al terminar la POC era cuando había más tiempo para hacer la más difícil.
- Rol: plan de comunicación y piezas enviadas a los vendedores; además, el impacto en la vista de cargos por stock antiguo (qué stock tiene beneficios por haber enviado lo pedido). De esa vista no hay material.
- Año: la POC fue en octubre de 2024 y el motor salió en 2025; la ficha dice 2025 (Pablo, 2026-10-18).
- Conclusión: por la efectividad del plan de comunicación se implementó un motor de beneficios para productos estrella en toda la experiencia de Full, de la planificación de envíos a la gestión del stock almacenado.

**Overview**
- Pregunta-titular: ✎ How do you get sellers to stock up for a whole country?
- Respuesta (2–3 frases): ✎ Fulfillment's best sellers kept running out of stock in Brazil, which pushed delivery times and shipping costs up. We ran a one-month proof of concept that offered sellers operating benefits in exchange for sending more stock, and its results became a benefits engine across the Fulfillment experience.
- En el índice: ✎ Overview

**1. El problema**
- Titular-tesis: ✎ Best sellers ran out exactly where demand was
- Texto: ✎ Sellers sent stock for a few weeks at a time, in several small shipments a month. Best-selling products ran out, and Mercado Libre had no units to distribute to the regions where demand would come. That meant longer deliveries, higher shipping costs and lost sales every day, for sellers and for Mercado Libre. Brazil had the sharpest case: more than five warehouses, some of the highest revenue in the region, and very low demand coverage.
- Imágenes: poc-3 y poc-4 como referencia (https://www.figma.com/design/9dEa793dvEy5mYv1ZNCyWy/?node-id=1-10708) · alt y pie ⟨por escribir⟩
- En el índice: ✎ Problem

**2. El experimento**
- Titular-tesis: ✎ We tested four benefits and one message against a control group
- Texto: ✎ In October 2024 we ran a proof of concept with 12.6k sellers, 69k products and 15M units in Brazil. Each group got a different offer: free storage for four months, waived charges for old stock, free removal of unsold units, all three together, or only the value proposition, which explained how distributing stock across the country helps them sell. A control group received nothing. I designed the communication plan and the pieces we sent: for a month, email, WhatsApp and push notifications told sellers what to do, how to send the stock and what they would get.
- Imágenes: poc-7 (grupos) y poc-8 (plan de comunicación) (https://www.figma.com/design/9dEa793dvEy5mYv1ZNCyWy/?node-id=1-10733) · alt y pie ⟨por escribir⟩
- En el índice: ✎ Experiment

**3. El resultado (cifra estrella, sube a rol Hero)**
- Titular-tesis: ✎ Sellers kept 10 more days of stock than the control group
- Texto: ✎ The control group stayed at 10 days of stored stock. Every group that heard from us roughly doubled it, from 19 days with the message alone to 21 with every benefit combined. The message alone brought 9 of those days: explaining why mattered almost as much as the incentive.
- Imágenes: poc-11 (resultados por grupo) (https://www.figma.com/design/9dEa793dvEy5mYv1ZNCyWy/?node-id=1-10823) · alt y pie ⟨por escribir⟩
- En el índice: ✎ Result

**4. La decisión clave**
- Titular-tesis: ✎ We started with the hardest benefit to build
- Texto: ✎ All four benefits landed within a day of each other, so the choice came down to timing. New initiatives were coming to the roadmap, and right after the proof of concept was the moment we had the most room to take on the hardest one: waived charges for old stock. So we built it first, while we had the time.
- Imágenes: ⟨por escribir⟩
- En el índice: ✎ Decision

**5. Cierre**
- Titular-tesis: ✎ A one-month test became a benefits engine
- Texto: ✎ Mercado Libre built a benefits engine for star products across the whole Fulfillment experience, from shipment planning to managing stored stock. I designed its first appearance: the old-stock charges view, which shows sellers which units earned a benefit for sending the requested stock.
- Imágenes: ninguna. Pablo diseñó la vista de cargos por stock antiguo, pero no tiene el material y no lo puede pedir: va solo en texto.
- En el índice: ✎ Outcome

### 4.4 RappiCard · [regla](SECCIONES.md#11-meli-benefits-engine-y-rappicard)

- **Imagen del hero:** ⟨por escribir⟩
- **Cifra estrella:** ninguna todavía: la tarjeta no ha salido. Cuando salga, la candidata es cuántas de las personas rechazadas consiguen la tarjeta y cuántas se gradúan.

**Notas de Pablo (en bruto, 2026-10-18)**
- Alcance: solo el onboarding y el módulo de graduación. La adaptación del resto del ciclo de vida fue muy básica y no entra.
- Problema: rechazaban al menos 80.000 clientes que pedían la RappiCard, por no tener historial o tenerlo malo; «perder el 80% de los clientes que aplicaban» era un dolor que había que revertir cuanto antes. No había alternativa.
- Cómo funciona: la persona deposita una garantía como respaldo en caso de no pago. El dinero se congela mientras la tarjeta esté vigente, y el monto depositado es el cupo.
- Retos: 1) explicar claramente depósito y cupo; 2) se necesita cuenta de ahorros para abrir la tarjeta: si no la tiene, la apertura va embebida para hacer todo en un solo flujo; 3) un módulo pedagógico menos elemental y superficial que los de la competencia, pero lo bastante genérico para la diversidad de perfiles.
- Cifra exacta: se rechazaba el 87% de las solicitudes, más de 85.000 clientes potenciales (Pablo, 2026-10-18).
- El módulo pedagógico y el módulo de graduación son lo mismo.
- Graduación: motor de riesgos interno propio y un sistema de evaluación frecuente. Año 1: evaluación a los 8 meses (visión de cómo va, se notifica) y a los 12 (se gradúa a RappiCard Clásica o sigue en RappiCard Garantizada). Si no se gradúa, se reevalúa cada 6 meses.
- Rol: con Producto diseñaron la solución y el sistema de evaluación. Pablo hizo el módulo end-to-end: discovery (cómo funciona el módulo), diseño y ejecución de todas las piezas, y handoff a Desarrollo.
- Estado: la primera tarjeta no ha salido; se terminan los desarrollos. Se puede mostrar todo, del onboarding al módulo de graduación.
- Overview (Pablo, 2026-12-05): resume el proyecto entero y no repite las cifras de Problem. Tarjeta para construir o fortalecer el historial; mismos beneficios que la Clásica (0 cuota de manejo, cashback), cupo respaldado por un depósito y módulo pedagógico. Su trabajo: la lógica del ciclo de vida, de la activación a ganar la Clásica con mejor puntaje.

**Overview**
- Pregunta-titular: ✎ How do you give a credit card to people with no credit history?
- Respuesta (4 frases, Pablo 2026-12-05): ✎ The secured RappiCard is a credit card for people who need to build or strengthen their credit history. It keeps the benefits of the Classic RappiCard, no handling fee and cashback, with a limit backed by a deposit and a module that teaches how to use credit well. I designed its lifecycle, from activation to the point where a stronger credit score earns the Classic card. I owned that module end to end, from discovery to the handoff to engineering.
- En el índice: ✎ Overview

**1. El problema**
- Titular-tesis: ✎ We were turning away 87% of the people who applied
- Texto: ✎ Every applicant without a credit history, or with a poor one, got a no. That added up to more than 85,000 potential customers, and the business needed to reverse it as soon as possible.
- Imágenes: ⟨por escribir⟩
- En el índice: ✎ Problem

**2. Cómo funciona**
- Titular-tesis: ✎ The deposit is the credit limit
- Texto (dos párrafos lado a lado, Pablo 2026-12-05): ✎ Secured cards are how banks lend to people they can't assess yet. The deposit takes the risk off the bank, and every on-time payment builds the history the person was missing.
  ✎ You deposit $500.000, and it stays frozen while the card is active. The card gets a limit of that same amount. You use it and pay the bill every month, and the deposit isn't touched. After a stretch of on-time payments, the bank returns the deposit and the limit stops depending on it.
- Imágenes: ninguna. Explica la mecánica de cualquier tarjeta garantizada, no las pantallas de RappiPay (Pablo, 2026-12-05). La cifra aparece una sola vez.
- En el índice: ✎ How it works

**5. Cierre con una idea**
- Notas de Pablo (en bruto): gracias a las skills y a dejar de perder tiempo en documentación y papeleo, los diseñadores dedican más tiempo a pensar las pantallas y la experiencia, y a subir el estándar de los entregables.
- Titular-tesis: ✎ The time we saved went back into the screens
- Texto: ✎ With skills handling the documentation and the paperwork, the designers on the team spend that time on what people actually use: the screens, the experience, and the standard of what we hand off.
- En el índice: ✎ Outcome

### 4.2 Design System · [variante](SECCIONES.md#10-variante-case-study-de-design-system)

- **Imagen del hero:** ⟨por escribir⟩
- **Cifra estrella:** ninguna; el resultado es cualitativo.

**Notas de Pablo (en bruto, 2026-10-17)**
- Contexto: RappiPay es otra compañía, pero vive dentro de la app de Rappi: una app dentro de otra. El sistema de diseño era compartido con Rappi, cuya audiencia, funcionalidades y propósito son muy distintos. Por eso se independizaron.
- Rol: empezó apoyando la creación de componentes y pasó a liderar el sistema, de los colores a los componentes. Con otros 2 diseñadores en Figma, y de la mano con el equipo de desarrollo (Flutter y SDUI) para que no haya lost in translation de Figma a código.
- Alcance: todo. Tokens, guidelines, documentación, componentes, Figma y el sitio web del sistema (en proceso).
- Principios: diseño atómico, con Material 3 y HIG como referentes. Resolver la desconexión entre diseño y desarrollo: reuniones semanales de avances y alineación. Documentación de cómo construir pantallas y frames en Figma para que un agente las lea y entienda. «La versión 8 del desorden es la versión 1 de la sincronía, la escalabilidad y la consistencia.» Un back to basics.
- Tokens: una sola librería de primitivos de la que salen todos los semánticos. Ej.: indigo-500 → color/brand.
- Do/Don't: nombres distintos para lo mismo en pantallas diferentes; publicidad sin control (siempre visible, sin poder quitarla); tipografías fuera del sistema.
- Banco: en papel RappiPay no es un banco; trabaja para serlo y tiene que actuar como uno, porque es lo que esperan sus usuarios. En la web no se le llama banco; decir que trabaja para serlo sí se puede (Pablo, 2026-10-17).
- Dark mode: al inicio no se quería (no gastar tiempo ni energía). Pablo bajó propuestas, se testearon y gustaron; desarrollo, producto y diseño están onboard. Aún no está construido. En la web, contado sin culpables (no se menciona a la líder).
- Estándares: librerías de uso interno para documentar y referenciar elementos, pantallas y comportamientos; templates de archivos de proceso y de handoff; más vínculo con desarrollo para escuchar sus dolores.
- Arquitectura de información: el mayor dolor, nunca se había hecho. Pablo impulsó documentar todo en Excel, organizar, definir reglas y patrones. En curso: va como «lo que sigue».
- Resultado: un sistema para las necesidades y oportunidades de RappiPay como banco; procesos estandarizados y patrones más predecibles entre vistas.

**Overview**
- Pregunta-titular: ✎ How do you make a fintech feel like a bank inside a delivery app?
- Respuesta (2–3 frases): ✎ RappiPay is a separate company that lives inside the Rappi app, and it shared Rappi's design system, made for a different audience, different features and a different purpose. RappiPay is working toward becoming a bank, and its users already expect it to act like one. So we built our own system: one set of tokens, components and guidelines, made with engineering to meet that standard.
- En el índice: ✎ Overview

**Principios** (3–4, cada uno es una sección)

| # | Titular-tesis | Texto | Imágenes | En el índice |
|---|---|---|---|---|
| 1 | ✎ Everything starts from one library of primitives | ✎ We went back to basics with atomic design, using Material 3 and Apple's HIG as references for what a financial product needs. A single library of primitives feeds every semantic token, and every component is built from those tokens. Every value on screen traces back to it. | ⟨por escribir⟩ | ✎ Foundations |
| 2 | ✎ Figma and code describe the same component | ✎ I led the system with two other designers, side by side with the engineers who implement it in Flutter and server-driven UI. Weekly reviews with engineering settled each open question before it reached a screen, and every component is built in Figma the way it's built in code, so nothing gets lost in translation. We also set the standards around it: internal libraries to document and reference elements, screens and behaviors, and templates for process and handoff files. | ⟨por escribir⟩ | ✎ Engineering |
| 3 | ✎ Screens are built so an agent can read them | ✎ We documented how to build frames and screens in Figma so that an AI agent can read and understand them. The same structure that makes a file legible to an agent makes it predictable for the next designer. | ⟨por escribir⟩ | ✎ Agents |

**Tokens**
- Titular-tesis: ✎ Each color has one source and one meaning
- Texto: ✎ Primitives hold the raw values. Semantic tokens give them a meaning in RappiPay's product, and components only use semantic tokens. Changing the brand means changing one reference.
- Ejemplos del diagrama, una cadena por fila:

  | Primitivo | Semántico | Uso |
  |---|---|---|
  | indigo-500 | color/brand | Background gradients, checkboxes, radio buttons and simple interactions |
  | ⟨por escribir⟩ | ⟨por escribir⟩ | ⟨por escribir⟩ |

- En el índice: ✎ Tokens

**Do / Don't**
- Titular-tesis: ✎ Three rules that fixed the most common mistakes
- Pares (las etiquetas «✓ Do» y «✕ Don't» ya están):

  | # | Imagen Do | Por qué | Imagen Don't | Por qué |
  |---|---|---|---|---|
  | 1 | ⟨por escribir⟩ *(un nombre para cada cosa, en todas las pantallas)* | ✎ People learn a word once and recognize it everywhere. | ⟨por escribir⟩ *(la misma cosa con nombres distintos)* | ✎ Each new name makes people wonder whether it's a different feature. |
  | 2 | ⟨por escribir⟩ *(una promoción que se puede cerrar)* | ✎ People stay in control of what they see. | ⟨por escribir⟩ *(una promoción fija, sin forma de cerrarla)* | ✎ A financial app that takes control away loses trust. |
  | 3 | ⟨por escribir⟩ *(solo los estilos de texto del sistema)* | ✎ Text looks and behaves the same across the app. | ⟨por escribir⟩ *(una tipografía de fuera del sistema)* | ✎ Every exception makes the app feel like several apps. |

  El ejemplo incorrecto tiene que verse incorrecto por su contenido: no hay verde ni rojo que lo marque.
- En el índice: ✎ Do and don't

**Decisión clave: dark mode**
- Titular-tesis: ✎ We tested dark mode before anyone agreed to it
- Texto: ✎ Dark mode wasn't in the initial plan: it looked like time and energy the team didn't have. I put together proposals for how we could build it on the new tokens, we tested them, and they landed. Design, product and engineering are now on board, and it's on the roadmap.
- Imágenes: ⟨por escribir⟩ *(las propuestas o el test)*
- En el índice: ✎ Dark mode

**Cierre**
- Titular-tesis: ✎ Version 8 of the mess became version 1 of the system
- Texto: ✎ We started from scattered files and little documentation. RappiPay now has a design system built for its own needs and opportunities as a financial product. Processes are standardized, patterns are predictable across views, and design and engineering work from the same source. Next comes the information architecture: documenting every screen, defining rules and setting patterns, so the app is as consistent as the system behind it. The documentation site is in progress.
- En el índice: ✎ Outcome

### 4.3 MeLi benefits-engine · [regla](SECCIONES.md#11-meli-benefits-engine-y-rappicard)

- **Imagen del hero:** ⟨por escribir⟩
- **Cifra estrella:** +10 días de stock almacenado frente al grupo control, en un mes (sección 3). Medida en la POC; se puede mostrar ([Antes de escribir](#0-antes-de-escribir)).

**Notas de Pablo y fuente (2026-10-18)**
- Fuente: los frames «poc» del [archivo de Figma del portafolio](https://www.figma.com/design/9dEa793dvEy5mYv1ZNCyWy/?node-id=1-10124) (poc-1 a poc-12), una presentación en español.
- Problema: los productos más vendidos de Full tenían tiempos de entrega y costos de envío muy altos por falta de stock. Quebrar stock en productos que se venden o se proyecta que se venderán bien significa ventas perdidas cada día, para el vendedor y para MeLi, que no puede distribuirlo donde habrá demanda.
- Vendedores: enviaban stock para pocas semanas y preferían varios envíos al mes en vez de uno grande que asegurara cobertura nacional.
- Por qué Brasil: más de 5 bodegas, de los países que más facturan, y muy baja cobertura de demanda.
- POC: octubre de 2024 (lanzamiento 4 oct, seguimientos 13 y 21, cierre 4 nov). Universo: 12.6k vendedores, 69k productos, 15M de unidades. KPI: días de stock almacenado. Comunicación por mail, WhatsApp y push.
- Grupos: 1 almacenamiento gratis (4 meses) · 2 exoneración de cargos por stock antiguo · 3 retiro gratis de lo no vendido · 4 todos los beneficios · 5 solo la propuesta de valor · control sin comunicación.
- Resultados (días de stock): control 10 · propuesta de valor 19 (+9) · cargos por stock antiguo 20 (+10) · retiro gratis 20.6 (+10.6) · almacenamiento gratis 20.8 (+10.8) · todos 21 (+11). Promedio +10. El beneficio más atractivo fue el almacenamiento gratis.
- Decisión: tras la POC se empezó por implementar el beneficio de cargos por stock antiguo, aunque fuera el más difícil.
- Decisión, porqué: estrategia de producto. Venían nuevas iniciativas, y justo al terminar la POC era cuando había más tiempo para hacer la más difícil.
- Rol: plan de comunicación y piezas enviadas a los vendedores; además, el impacto en la vista de cargos por stock antiguo (qué stock tiene beneficios por haber enviado lo pedido). De esa vista no hay material.
- Año: la POC fue en octubre de 2024 y el motor salió en 2025; la ficha dice 2025 (Pablo, 2026-10-18).
- Conclusión: por la efectividad del plan de comunicación se implementó un motor de beneficios para productos estrella en toda la experiencia de Full, de la planificación de envíos a la gestión del stock almacenado.

**Overview**
- Pregunta-titular: ✎ How do you get sellers to stock up for a whole country?
- Respuesta (2–3 frases): ✎ Fulfillment's best sellers kept running out of stock in Brazil, which pushed delivery times and shipping costs up. We ran a one-month proof of concept that offered sellers operating benefits in exchange for sending more stock, and its results became a benefits engine across the Fulfillment experience.
- En el índice: ✎ Overview

**1. El problema**
- Titular-tesis: ✎ Best sellers ran out exactly where demand was
- Texto: ✎ Sellers sent stock for a few weeks at a time, in several small shipments a month. Best-selling products ran out, and Mercado Libre had no units to distribute to the regions where demand would come. That meant longer deliveries, higher shipping costs and lost sales every day, for sellers and for Mercado Libre. Brazil had the sharpest case: more than five warehouses, some of the highest revenue in the region, and very low demand coverage.
- Imágenes: poc-3 y poc-4 como referencia (https://www.figma.com/design/9dEa793dvEy5mYv1ZNCyWy/?node-id=1-10708) · alt y pie ⟨por escribir⟩
- En el índice: ✎ Problem

**2. El experimento**
- Titular-tesis: ✎ We tested four benefits and one message against a control group
- Texto: ✎ In October 2024 we ran a proof of concept with 12.6k sellers, 69k products and 15M units in Brazil. Each group got a different offer: free storage for four months, waived charges for old stock, free removal of unsold units, all three together, or only the value proposition, which explained how distributing stock across the country helps them sell. A control group received nothing. I designed the communication plan and the pieces we sent: for a month, email, WhatsApp and push notifications told sellers what to do, how to send the stock and what they would get.
- Imágenes: poc-7 (grupos) y poc-8 (plan de comunicación) (https://www.figma.com/design/9dEa793dvEy5mYv1ZNCyWy/?node-id=1-10733) · alt y pie ⟨por escribir⟩
- En el índice: ✎ Experiment

**3. El resultado (cifra estrella, sube a rol Hero)**
- Titular-tesis: ✎ Sellers kept 10 more days of stock than the control group
- Texto: ✎ The control group stayed at 10 days of stored stock. Every group that heard from us roughly doubled it, from 19 days with the message alone to 21 with every benefit combined. The message alone brought 9 of those days: explaining why mattered almost as much as the incentive.
- Imágenes: poc-11 (resultados por grupo) (https://www.figma.com/design/9dEa793dvEy5mYv1ZNCyWy/?node-id=1-10823) · alt y pie ⟨por escribir⟩
- En el índice: ✎ Result

**4. La decisión clave**
- Titular-tesis: ✎ We started with the hardest benefit to build
- Texto: ✎ All four benefits landed within a day of each other, so the choice came down to timing. New initiatives were coming to the roadmap, and right after the proof of concept was the moment we had the most room to take on the hardest one: waived charges for old stock. So we built it first, while we had the time.
- Imágenes: ⟨por escribir⟩
- En el índice: ✎ Decision

**5. Cierre**
- Titular-tesis: ✎ A one-month test became a benefits engine
- Texto: ✎ Mercado Libre built a benefits engine for star products across the whole Fulfillment experience, from shipment planning to managing stored stock. I designed its first appearance: the old-stock charges view, which shows sellers which units earned a benefit for sending the requested stock.
- Imágenes: ninguna. Pablo diseñó la vista de cargos por stock antiguo, pero no tiene el material y no lo puede pedir: va solo en texto.
- En el índice: ✎ Outcome

### 4.4 RappiCard · [regla](SECCIONES.md#11-meli-benefits-engine-y-rappicard)

- **Imagen del hero:** ⟨por escribir⟩
- **Cifra estrella:** ninguna todavía: la tarjeta no ha salido. Cuando salga, la candidata es cuántas de las personas rechazadas consiguen la tarjeta y cuántas se gradúan.

**Notas de Pablo (en bruto, 2026-10-18)**
- Alcance: solo el onboarding y el módulo de graduación. La adaptación del resto del ciclo de vida fue muy básica y no entra.
- Problema: rechazaban al menos 80.000 clientes que pedían la RappiCard, por no tener historial o tenerlo malo; «perder el 80% de los clientes que aplicaban» era un dolor que había que revertir cuanto antes. No había alternativa.
- Cómo funciona: la persona deposita una garantía como respaldo en caso de no pago. El dinero se congela mientras la tarjeta esté vigente, y el monto depositado es el cupo.
- Retos: 1) explicar claramente depósito y cupo; 2) se necesita cuenta de ahorros para abrir la tarjeta: si no la tiene, la apertura va embebida para hacer todo en un solo flujo; 3) un módulo pedagógico menos elemental y superficial que los de la competencia, pero lo bastante genérico para la diversidad de perfiles.
- Cifra exacta: se rechazaba el 87% de las solicitudes, más de 85.000 clientes potenciales (Pablo, 2026-10-18).
- El módulo pedagógico y el módulo de graduación son lo mismo.
- Graduación: motor de riesgos interno propio y un sistema de evaluación frecuente. Año 1: evaluación a los 8 meses (visión de cómo va, se notifica) y a los 12 (se gradúa a RappiCard Clásica o sigue en RappiCard Garantizada). Si no se gradúa, se reevalúa cada 6 meses.
- Rol: con Producto diseñaron la solución y el sistema de evaluación. Pablo hizo el módulo end-to-end: discovery (cómo funciona el módulo), diseño y ejecución de todas las piezas, y handoff a Desarrollo.
- Estado: la primera tarjeta no ha salido; se terminan los desarrollos. Se puede mostrar todo, del onboarding al módulo de graduación.
- Overview (Pablo, 2026-12-05): resume el proyecto entero y no repite las cifras de Problem. Tarjeta para construir o fortalecer el historial; mismos beneficios que la Clásica (0 cuota de manejo, cashback), cupo respaldado por un depósito y módulo pedagógico. Su trabajo: la lógica del ciclo de vida, de la activación a ganar la Clásica con mejor puntaje.

**Overview**
- Pregunta-titular: ✎ How do you give a credit card to people with no credit history?
- Respuesta (4 frases, Pablo 2026-12-05): ✎ The secured RappiCard is a credit card for people who need to build or strengthen their credit history. It keeps the benefits of the Classic RappiCard, no handling fee and cashback, with a limit backed by a deposit and a module that teaches how to use credit well. I designed its lifecycle, from activation to the point where a stronger credit score earns the Classic card. I owned that module end to end, from discovery to the handoff to engineering.
- En el índice: ✎ Overview

**1. El problema**
- Titular-tesis: ✎ We were turning away 87% of the people who applied
- Texto: ✎ Every applicant without a credit history, or with a poor one, got a no. That added up to more than 85,000 potential customers, and the business needed to reverse it as soon as possible.
- Imágenes: ⟨por escribir⟩
- En el índice: ✎ Problem

**2. Cómo funciona**
- Titular-tesis: ✎ The deposit is the credit limit
- Texto: ✎ Secured cards are how banks lend to people they can't assess yet. The deposit takes the risk off the bank, and every on-time payment builds the history the person was missing.
- Imágenes: ninguna. Explica la mecánica de cualquier tarjeta garantizada, no las pantallas de RappiPay (Pablo, 2026-12-05). Va una lista de 4 frases sin etiquetas ni numerales; la cifra aparece una sola vez, dentro de la primera frase:
  - ✎ You deposit $500.000, and it stays frozen while the card is active.
  - ✎ The card gets a limit of that same amount.
  - ✎ You use it and pay the bill every month. The deposit isn't touched.
  - ✎ After a stretch of on-time payments, the bank returns the deposit and the limit stops depending on it.
- En el índice: ✎ How it works

**3. Un solo flujo**
- Titular-tesis: ✎ Opening a savings account happens inside the card flow
- Texto: ✎ The card requires a savings account. People without one would have had to leave, open it somewhere else and come back. We embedded the account opening in the onboarding, so the whole process happens in one flow.
- Imágenes: ⟨por escribir⟩
- En el índice: ✎ Onboarding

**4. El módulo de graduación**
- Titular-tesis: ✎ Credit education deep enough to matter, broad enough for everyone
- Texto: ✎ Credit education in competing apps tends to stay basic. We designed a module that goes further into how credit works and what it takes to graduate, and kept it general enough for the wide range of people who apply.
- Imágenes: ⟨por escribir⟩
- En el índice: ✎ Learning

**5. La graduación**
- Titular-tesis: ✎ Graduation runs on a schedule cardholders can see
- Texto: ✎ RappiPay built its own risk engine for the card, and together with Product we designed a system of frequent reviews around it. In the first year, each cardholder is reviewed at eight months and told how they're doing. At twelve months, a second review decides whether they move up to the Classic RappiCard. Those who don't keep the secured card and are reviewed again every six months.
- Imágenes: ⟨por escribir⟩
- En el índice: ✎ Graduation

**6. Cierre**
- Titular-tesis: ✎ Ready for its first cardholders
- Texto: ✎ Development is wrapping up, and the first secured RappiCards haven't gone out yet. The result to watch is how many of those 85,000 people get a card, and how many graduate. *(actualizar cuando salga la tarjeta)*
- Imágenes: ⟨por escribir⟩
- En el índice: ✎ Outcome

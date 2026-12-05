# REFERENCIAS — Portfolio v2

> Qué tomar de cada referencia, sección por sección, y qué no tomar nunca.
> Los valores medidos (tipografía, color, easing, retícula) están en [`referencias/EXTRACCIONES.md`](referencias/EXTRACCIONES.md).
> Construido mediante grill el 2026-10-10. Se valida contra [`BRIEF.md`](BRIEF.md).

---

## Principio rector

**Matthieu Givelet es la base de todo** (estructura, tipografía, ritmo, calma).
**Mijo Bello aparece en un solo momento humano** (su idea de un color propio), no como estilo global. Sin su collage: el About es solo texto ([SECCIONES](SECCIONES.md#6-about), 2026-10-11).

Esto traduce el brief: *un paso por delante* (Givelet) + *cercano y humano* (Bello), sin que la web parezca dos webs.

---

## Por sección

### Global — sensación, tipografía, color
| Tomar | De |
|---|---|
| Calma tipográfica, mucho espacio en blanco y negativo | Givelet |
| **Una sola familia grotesca neutra**; jerarquía por tamaño, no por peso | Givelet (1 peso), Araújo (1 peso) |
| Escala corta: 4–5 tamaños como máximo | Givelet (51.8 / 22.3 / 18 / 11.5 px) |
| Monocromo casi puro como base | Givelet, Atmar, Araújo |
| Tracking negativo en tamaños display | Atmar, Pamidor |

**No tomar:** el tiempo de carga de Givelet; el lila de Hayler y State of AI.
**Pendiente para `DESIGN.md`:** fuente exacta y par de colores.

### Navegación
| Tomar | De |
|---|---|
| Nav mínima, texto plano | Givelet, Araújo |
| Contadores entre paréntesis si aportan — "Work (4)" | Givelet, Araújo |
| **Índice de secciones fijo** en los case studies largos | State of AI Design |

### Hero de la home
**Modelo: una sola frase grande y tipográfica, con mucho aire y sin imágenes.** El primer case study asoma justo debajo.

| Tomar | De |
|---|---|
| Un único texto de hero, editorial y directo | Araújo ("Building websites and products worth using") |
| Composición y espacio | Givelet |

**No tomar:** imágenes que rotan (demasiado rápido en Araújo, demasiado lento en Givelet).
**La frase la define Pablo** (storytelling abierto, ver `BRIEF.md` §7).

### Lista de trabajo en la home
**Se prueban dos variantes durante la construcción:**

| Variante | Referencia | Qué es |
|---|---|---|
| **A** | Pamidor | Card por proyecto: nombre grande (~60 px) + ficha ROLE / TIMELINE / YEAR / TEAM + disciplinas |
| **B** | Pianetti | Cuadrícula de vídeos 4:5, cada uno propio del proyecto; título y disciplina debajo |

- **Variante B en móvil:** sin hover, el vídeo se reproduce al entrar en pantalla.
- **Coste de B:** producir un vídeo corto por case study.
- **No tomar:** previews pequeñas que se desplazan (Atmar); thumbnail pequeño en la esquina (Pianetti); títulos de proyecto pequeños (Pianetti).

### Case study
**Esqueleto:**

1. **Hero** — imagen a sangre + titular abajo a la izquierda, en blanco. *(Araújo)*
2. **Ficha** — empresa, rol, año. *(Pamidor, Araújo)* Timeline y equipo salieron el 2026-10-11 ([SECCIONES](SECCIONES.md#ficha)).
3. **Overview** — una pregunta-titular + respuesta corta y directa. Sin eyebrows. *(Hayler)*
4. **Cuerpo con titulares-tesis** — cada sección afirma algo ("Sellers kept stock 10 days longer"), nunca "Process" o "Results". *(State of AI Design)*
5. **Columnas de texto estrechas** — 340–430 px, cuerpo de 16–18 px. *(Araújo, State of AI, Hayler)*
6. **Siguiente proyecto** — grande, al cierre. *(Atmar)*

**Case study de Agentes — narrativa adicional** *(Pixel Agent)*:
frustración en primera persona → las fricciones concretas → una cita que lo condensa → la decisión de diseño clave (por qué X y no Y) → qué hace el agente por dentro → cierre con una idea.
Con **una simulación guionizada e interactiva** (ver Movimiento).

**Métricas:**
- La métrica vive **dentro del titular-tesis**, como frase.
- **Máximo una cifra grande** por case study, y solo si es real y significativa. *(State of AI)*
- Sin métrica, el resultado se cuenta como **cambio cualitativo**: qué pueden hacer ahora las personas que antes no podían. *(Araújo)*
- **Nunca** tarjetas de KPI tipo "+40% ↑". *(anti: Product.inc)*

**Case study de Design System** — presentación inspirada en Material 3, Apple HIG, Polaris, Carbon y Atlassian: principios antes que componentes; tokens explicados visualmente; ejemplos de uso correcto e incorrecto.

**No tomar:** overview recargado (Atmar); poco contexto por proyecto (Givelet).

#### Ritmo del cuerpo (2026-12-05)
El esqueleto de arriba no dice cómo componer un cuerpo largo lleno de pantallas. El primer case study (RappiCard) salió plano por eso: siete veces titular → párrafo → fila de 3 pantallas, siempre en el mismo ancho y sobre el mismo fondo. Se midieron seis case studies a 1440 px (anchos, columnas, fondos) y solo entra lo que aparece en **dos o más**.

1. **El ancho de la imagen cambia de sección en sección.** Robinhood: 1392 · 1156 · 684 + 684 · 449. Moneda: 1400 · 869 · 427. Rise: 1312 · 787 · 638. *(Metalab, Araújo, Pamidor)* **Por qué:** el cambio de escala marca el paso de una idea a otra. Con un solo ancho, todo pesa igual y nada destaca.
2. **El texto va al lado de la imagen, no encima.** Moneda pone las pantallas a la izquierda y el texto en una columna fija a la derecha; BforBank alterna texto e imagen en zigzag; Rise pone la imagen en la mitad derecha con el texto a la izquierda; Metalab pone el cuerpo en una columna de 212 px junto a la imagen. *(Araújo, Designit, Pamidor, Metalab)* **Por qué:** se lee la frase mirando la pantalla de la que habla, y la página deja de ser una sola columna.
3. **Una banda a sangre de otro color para un bloque de producto.** Rise mete los dashboards en una banda casi negra; Hayler enmarca cada imagen en una banda gris a sangre; Moneda corta con una banda negra de 900. *(Pamidor, Hayler, Araújo)* **Por qué:** cambia el ritmo sin añadir nada, y separa «esto es el producto» del relato.
4. **Las pantallas van dentro de un marco, no sueltas.** Moneda pone cada pantalla flotando en un rectángulo gris claro con aire alrededor; Hayler mete la imagen en una banda con margen. *(Araújo, Hayler)* **Por qué:** una captura suelta sobre fondo blanco se confunde con la página; el marco le da su sitio y permite cambiar de tamaño sin que se note el recorte.
5. **Una fila que desborda la retícula** para mostrar muchas pantallas de una vez (Robinhood, Headspace y Rise tienen una tira horizontal). *(Metalab, Pamidor, Hayler)* **Por qué:** enseña la amplitud del trabajo en un solo gesto. **Sin** el desplazamiento automático (regla de Movimiento: solo se mueve lo que cuenta algo); una fila fija o con scroll horizontal manual.
6. **La frase grande cambia de lado.** Metalab alterna sus frases de 40 px entre la columna 3 y la mitad derecha; Hayler intercala frases de 80 px a todo el ancho entre bloques de imagen. *(Metalab, Hayler)* **Por qué:** rompe la línea de lectura fija sin cambiar de tipografía.

**Colores:** las bandas y los marcos usan los tokens que ya existen (`--color-accent-bg` y `--color-surface`), sin tokens nuevos.
**No tomar:** el cuerpo de 32 px de BforBank (rompe las columnas estrechas); las tiras que se mueven solas (Metalab, Pamidor); fotos de manos con el teléfono (Moneda): no hay foto real del producto y una de stock sería slop.

**Explicar una mecánica en pasos (2026-12-05).** Para la banda de RappiCard se miraron fintechs que explican tarjetas garantizadas (Self, Discover, Capital One, Nu México, Stori, Mercado Pago, Apple Card) y sitios de producto con oficio (Stripe Capital, Wise, Apple, Linear, Ramp, Mercury, Arc, Vercel, Metalab). Las dos búsquedas coinciden:
- **Un ejemplo concreto con una cifra** (Self, Stripe Capital). **Por qué:** el ejemplo demuestra la mecánica; el texto solo la nombra. **En este portfolio:** la cifra aparece una sola vez y dentro de una frase ([SECCIONES §8](SECCIONES.md#cuerpo)); repetirla en cada paso es ruido (Pablo, 2026-12-05).
- **Pasos separados por líneas finas, sin cajas** (Self, Wise, Stripe). **Por qué:** se lee de corrido y no se confunde con una grilla de beneficios.
- **El último paso dice qué deja de ser verdad** (Stori: «para que el límite no dependa del dinero reservado»; Nu). **Por qué:** es el clímax natural de graduarse.
- **Bento, no para pasos:** sirve para afirmaciones en paralelo y rompe el orden de una secuencia. El de Apple funciona porque cada tile hace una sola afirmación, cambia de tamaño y tiene fotografía detrás; las copias con tiles iguales son «métricas en tarjetas genéricas» ([Nunca](#nunca)).

**No tomar:** ícono + título + línea gris en 3 columnas, repetido igual que los beneficios (Discover, Self); números en círculos o placas de color (Self, Capital One); carruseles que esconden pasos (Nu); pasos del trámite en vez de la mecánica (Mercado Pago); cifras sueltas sin relación entre sí (Stori); una etiqueta pequeña encima de cada paso (es un eyebrow, [Nunca](#nunca)); una columna de montos sueltos; numerales.

### About — el momento humano
**Par de colores propio + voz.** *(Mijo Bello, Pamidor)*

- Voz en primera persona con humor, al estilo de la bio de Pamidor.
- **Sin collage ni foto (Pablo, 2026-10-11):** solo texto. El recorrido no lineal se ordena con una trayectoria en texto ([SECCIONES](SECCIONES.md#6-about)).

**No tomar de Mijo Bello:** sus etiquetas pequeñas en mayúsculas con tracking (son eyebrows).

### CTA final
**Composición:** fondo con el mismo par de colores que About *(Buck)* + una frase enorme y tipográfica que es el propio link al email, de unos 140 px *(Atmar, "Reach me out")*.

- LinkedIn y CV, discretos debajo.
- Sin formulario y sin botones.
- **Sin hora local.**

---

## Movimiento

**Referencia: State of AI Design. Regla única: solo se mueve lo que cuenta algo.**

| Qué | Cómo |
|---|---|
| Revelar información (cifras, pasos de la simulación del agente, diagramas del DS) | Un solo easing: `cubic-bezier(0.22, 1, 0.36, 1)` a 0.9 s, con stagger de unos 60 ms |
| Links | Subrayado animado a 0.2 s |
| Orientación en textos largos | Índice de secciones fijo |
| Scroll | Nativo. **Sin Lenis** |
| Accesibilidad | `prefers-reduced-motion` respetado |

**No:** animaciones de entrada decorativas en títulos o imágenes; la paleta multicolor de sus gráficos (los datos usan tu par de colores).

---

## Arquitectura

| Fase | Páginas |
|---|---|
| **v2.0** | Home (hero → trabajo → About → CTA) + una página por case study |
| **Después** | Archive: campañas de agencia, Binalogue y los prototipos conceptuales de la v1 |

About vive dentro de la home, no como página aparte.

---

## Nunca

Sale de las anti-referencias (detalle en `EXTRACCIONES.md`):

- **Eyebrows** — etiquetas pequeñas en mayúsculas encima de los títulos. *(Sibal, GMX, Mijo Bello)*
- **Notas o etiquetas en all caps con tracking.** *(Sibal)*
- **Microinteracciones en todo.** Pocas y con intención. *(Sibal, Jlern)*
- **Interacciones hipercomplejas** que exigen aprender a usar la web. *(Crystallize, Esther Wong)*
- **Texturas animadas** (niebla, grano en movimiento). *(GMX)*
- **Música.** *(Esther Wong)*
- **Métricas en tarjetas genéricas.** *(Product.inc)*
- **Layout sin punto de entrada claro.** *(Jlern)*
- **Lila o violeta** como acento.
- **Slop visual:** web que no es responsive, que se ve "hecha con IA". *(Pixel Agent)*

---

## Índice de referencias

| # | Web | Rol |
|---|---|---|
| 1 | [Matthieu Givelet](https://matthieugivelet.com/) | ⭐ Base global |
| 2 | [Arian Atmar](https://www.arianatmar.com/) | List View, CTA, siguiente proyecto |
| 3 | [Cristiana Araújo](https://www.cristianaaraujo.com/) | Hero de una frase, hero de case study, resultados sin métricas |
| 4 | [Julien Pianetti](https://www.julienpianetti.com/) | Variante B de la lista de trabajo |
| 5 | [Pamidor](https://pamidordesign.co/) | Variante A de la lista de trabajo, ficha, voz de la bio |
| 6 | [Hayler](https://demo.clapat-templates.com/hayler/project02.html) | Overview con pregunta-titular |
| 7 | [Buck](https://buck.co/) | CTA con fondo de color |
| 8 | [Mijo Bello](https://mijobello.com/) | ⭐ Momento humano: collage y color |
| 9 | [State of AI Design](https://stateofaidesign.com/chapters/tools) | ⭐ Movimiento, titulares-tesis, cifras |
| 10 | [Pixel Agent](https://bryangarage.dev/pixelagent) | Narrativa del case study de Agentes (solo narrativa) |
| 11 | Material 3, Apple HIG, Polaris, Carbon, Atlassian | Presentación del Design System |
| 12 | [Metalab](https://www.metalab.com/work/robinhood) (Robinhood, [Headspace](https://www.metalab.com/work/headspace)) | Ritmo del cuerpo: anchos que cambian, texto junto a la imagen, frase que cambia de lado |
| 13 | [Designit · BforBank](https://www.designit.com/work/bforbank) | Ritmo del cuerpo: texto e imagen en zigzag |

Para el ritmo del cuerpo también se midieron [Moneda](https://www.cristianaaraujo.com/work/moneda) (Araújo), [Rise](https://pamidordesign.co/work/rise) (Pamidor) y el proyecto de Hayler.

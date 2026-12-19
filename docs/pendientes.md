# Pendientes y textos provisionales

## Textos visibles que NO vienen del copy (requieren aprobación)
| Dónde | Texto provisional |
| --- | --- |
| Menú principal | Escuela · Talleres EmoActivo · Metodologías · Productos · Gestión del conocimiento · Consultoría · Nosotros · Contacto |
| Índice del Home | «En esta página» (los títulos del índice son los H2 literales del copy) |
| Escala del webinar | 0′ · 45′ · 65′ · 75′ · 80′ (decorativa, derivada de las duraciones del copy) |
| Pie de página | «Contacto», «Sitio», «Legal», «Cali · Bogotá · Medellín», «Política de privacidad», «Declaración de accesibilidad», «© 2026 Cesoft Colombia», «INN · Escuela de Innovación Cesoft Colombia» |
| Pie: contacto | WhatsApp +57 300 545 3177 · inn@cesoft.co (según los copys del 17-dic-2026; antes asistente@cesoft.co) |
| Accesibilidad | «Saltar al contenido», «Menú» |
| Alt logo (header y pie) | «INN, Escuela de Innovación Cesoft Colombia» |
| Alt foto hero | «Grupo de personas dibujando flechas y diagramas sobre un pliego de papel durante un taller» |
| Alt foto PersoNNa | «Participantes de un taller presencial riendo, abrazándose y moviéndose en círculo dentro de un salón» |
| Alt foto LiveOnLine | «Persona explicando una idea con las manos junto a un portátil durante una sesión» |

## Para consultar con el cliente / copywriter (sin tocar el copy)
1. **Franja de credibilidad:** dice «5 libros académicos», pero las fuentes dicen «cinco libros académicos registrados y un quinto en proceso editorial», y el mapa v7 dice «cinco títulos, cuatro en Amazon y el quinto en proceso editorial». ¿Son 5 o 4 + 1? La imagen de portadas del sitio actual muestra 5 portadas (dos son EGE).
2. **Participantes:** el copy dice 1.300; el mapa v7 (§4.1) decía «más de 1.000». Se respeta el copy (rev09 es posterior).
3. **Mapa v7 §4.4:** la keyword principal de /metodologias/ figura como «Habilidades blandas», pero la justificación habla de «co creación». Confirmar con la agencia.
4. «Café de CoCreación» aparece sin © en el copy, a diferencia de las demás metodologías. ¿Es intencional?
5. **Ronda 2 (rev10):** los ajustes de redacción hechos al aplicar los cambios del cliente, el microtexto «Aviso por correo…» y el botón «webinar»/«webinars» están en `cambios-rev10.md`.

## Recursos de marca en uso (originales en content/media/)
- `marca/inn-logo-hexagono.png` — **logo oficial (INN)**, en header, pie y JSON-LD desde 2026-12-10 (512 px, falta versión SVG y negativa)
- `marca/cesoft-logo-2026.png` — logo anterior de Cesoft Colombia; ya no se usa en el sitio
- `marca/inn-simbolo.png` y `marca/sello-22-anos.png` — tomados de cesoft.co
- `fotos/01-hero-taller-personna-gemini.jpg` — foto del hero **generada con Gemini** (provisional). Reemplazar por foto real de un taller PersoNNa cuando exista (ver A4)
- `fotos/02-personna-presencial-gemini.jpg` — **generada con Gemini** (provisional). Reemplazar por foto real (ver A4)
- `fotos/03-liveonline-cliente.jpg` — foto de LiveOnLine entregada por el cliente (original recuperado del Drive el 2026-12-17). Por el nombre del archivo viene de Unsplash (headway-5QgIuuBxKwM). La versión web está recortada para quitar un logo de terceros
- `editorial/libros-fredy-trujillo.png` — composición de portadas tomada de cesoft.co

Listado completo de imágenes necesarias: `imagenes-prompts.md`.

## Metodologías y Consultoría (2026-12-09)

### Textos de interfaz nuevos (requieren aprobación)
| Dónde | Texto |
| --- | --- |
| Índices de ambas páginas | «En esta página» |
| Fichas de metodologías sin logo | Número de la ficha dentro de un hexágono (03, 05, 10, 11, 12) |
| Alt de logos | «Logo de KMi evolution©», «Logo de MTCi©», «Logo de MAe©, Aprendizaje EmoActivo», «Logo de mIGI©» |
| Alt de portadas | «Portada de Innovación Sustentable©» (y «…, edición de tapa dura»), «Portada de EGE, Vol. 1: Gerencia esencial», «Portada de EGE, Vol. 2: Alta gerencia», «Portada de Marketing Estratégico» |
| Metodologías: sesión EmoActiva | Ilustración de mesas de 4 y 5 personas (sin texto). Reutiliza las fotos PersoNNa y LiveOnLine del Home |

### Para consultar con el cliente / copywriter (sin tocar el copy)
1. **Número de desarrollos:** Metodologías dice «veintitrés» / «23 desarrollos registrados»; Consultoría y el Home dicen «28 desarrollos». ¿Cuál es la cifra correcta, o son conceptos distintos (23 modelos y metodologías + 5 libros = 28)? Si es así, convendría decirlo igual en las tres páginas.
2. **/unidades-de-aprendizaje/:** el copy de Metodologías enlaza a esa ruta, que no está en el mapa v7. Por ahora es una página provisional (noindex).
3. **Destinos de los botones de Consultoría:** el copy no trae enlaces. Se usó «Agendar conversación consultiva» → /contacto/ y «Vea los Talleres EmoActivos» → /talleres-emoactivos/.
4. **Logos asignados por deducción:** el logo de Storytelling se usó para «Así es la historia©» y el de Blue Soft para «STPV©» (que usa el software Blue Soft©). Confirmar. Creación Sinéctica©, Design Feelin' Café©, WCC©, VER© y Programa NEO© no tienen logo en el material recibido.
5. **Portadas de Innovación Sustentable:** llegaron dos (amarilla y la del pájaro, «tapa dura»). ¿Cuál es el Vol. 1 y cuál el Vol. 2? También llegó una segunda versión de EGE Gerencia esencial por WhatsApp; se usó la otra. ¿Cuál es la definitiva?
6. **Libros:** el texto dice «Marketing Estratégico» en proceso editorial con la Universidad del Valle, y en la ficha aparece el año 2025. Confirmar que es correcto.

## Copys del 17-dic-2026 (6 páginas, v1/v2, sin marca de aprobado)

Originales `.docx` en `content/copy/originales/`; convertidos con `scripts/docx-a-md.py`, que comprueba que el texto sea idéntico.

### Para consultar con el cliente / copywriter (sin tocar el copy)
1. **Desarrollos registrados:** Nosotros desglosa 23 = 2 modelos + 2 maestras + 12 particulares + 2 formas de participación + 5 libros. Es decir, los libros ya están incluidos. Home y Consultoría dicen 28.
2. **Unidades de aprendizaje:** los copys nuevos dicen 32; el Home dice 34 (cambio pedido por el cliente el 27-nov).
3. **Correo:** los copys nuevos usan inn@cesoft.co y el pie ya se cambió a ese. El sitio anterior usaba asistente@cesoft.co: confirmar que inn@ está activo.
4. **Programa NEO©:** Productos dice que los módulos «se contratan como recorrido completo» y también que «se pueden contratar por separado».
5. **TiE©:** Unidades dice «14 a 18 horas»; en el Home el cliente pidió «14/18» y Metodologías dice «14 o 18».
6. **/talleres-emoactivos/:** el copy recibido trata solo del webinar gratuito, pero el menú dice «Talleres EmoActivo». Confirmar el nombre del menú.
7. **Libros:** Unidades dice «5 libros académicos publicados»; Nosotros aclara que cuatro circulan y el quinto está en proceso editorial.
8. **Lista de espera:** el formulario necesita definir a qué correo o sistema llegan los datos, y la política de privacidad publicada.
9. **Páginas legales:** /politicaprivacidad/ y /accessibility-statement/ están enlazadas en el pie (y en el formulario), pero no hay contenido entregado.

### Textos de interfaz nuevos (requieren aprobación)
| Dónde | Texto |
| --- | --- |
| Formulario de lista de espera | Aviso de prototipo: «Vista previa: este formulario todavía no envía datos.» (se quita al conectar el formulario) |
| Nosotros: equipo | Iniciales de cada persona dentro de un hexágono, hasta tener fotos |
| Pie de página | Se agregó «Unidades de aprendizaje» |
| Heros | Ilustraciones animadas sin texto: anillo de 80 minutos, panal de 32 celdas, red de ideas (PiRS©), doble circuito (KMi©) |

Estado de estas seis páginas en `site.config.mjs`: `revision` (noindex y fuera del sitemap). Al aprobarse, pasar a `aprobado` y actualizar `llms.txt`.

### Fotos del cliente en uso (Drive «Imágenes», 2026-12-18)
Generadas con IA por el cliente; se usan porque es lo que entregó. Originales en `content/media/fotos/*-cliente.png`.
| Espacio | Archivo del Drive |
| --- | --- |
| Consultoría · hero | Designer-(3).png (muestra el logo del Taller TiE en un documento) |
| Consultoría · coaching | Designer2.png |
| Unidades · ¿Qué es una unidad? | watermarked_img_18187612062098376336.png (solo 625 px: se ve suave en pantallas retina; el nombre indica marca de agua, no se ve ninguna) |
| Productos · innovación colectiva | Designer-(5).png |
| Gestión del conocimiento · ¿Qué es? | Designer-(11).png |

### Lista de espera conectada (2026-12-18)
- En WordPress el formulario de /talleres-emoactivos/ envía los datos por correo a **inn@cesoft.co** (Post SMTP, remitente inn@cesoft.co; «Responder a» = correo del inscrito). No se guardan en la base de datos. Antispam: campo trampa + tiempo mínimo de 3 s.
- Textos de interfaz nuevos (requieren aprobación):
  - Éxito: «Gracias. Recibimos sus datos: le escribiremos cuando abra la próxima edición.»
  - Error: «No pudimos enviar sus datos. Inténtelo de nuevo o escríbanos a inn@cesoft.co.»
- En el prototipo estático (GitHub Pages) el formulario sigue sin enviar y muestra el aviso de vista previa.

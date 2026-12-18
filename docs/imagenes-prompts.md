# Imágenes del sitio — qué se necesita y cómo producirlo

**Criterio de diseño:** nada que se vea «hecho con IA». La prioridad es siempre **foto real** de Cesoft (talleres, congresos, equipo). La IA solo como respaldo y con los prompts de abajo, que están escritos para imitar fotografía documental (no ilustración, no render).

Los espacios para fotos ya están en la maqueta: se ven como recuadros rayados con la etiqueta `FOTO · nombre-archivo.jpg`. Cuando llegue la imagen, se deja en `src/assets/img/fotos/` con ese nombre y se reemplaza el recuadro por la `<img>`.

## A. Lo que necesito del cliente (prioridad alta)

| # | Activo | Formato | Para qué |
| --- | --- | --- | --- |
| A1 | **Logo Cesoft en SVG** (o PNG de al menos 800 px de ancho) | SVG | El PNG actual mide 200×92: en pantallas retina y en el pie se ve justo |
| A2 | **Versión del logo en blanco** (negativo) | SVG/PNG | Para fondos azules (sección «Conversemos», futuras landings) |
| A3 | **Símbolo INN en SVG** (recibido PNG 512 px: `marca/inn-logo-hexagono.png`) | SVG | Ya se puede usar el PNG nuevo; el SVG sigue siendo ideal |
| A4 | **Fotos reales de talleres PersoNNa** (manteles de papel, dibujos, gente participando) | JPG original, sin filtros | Hero + tarjeta PersoNNa |
| A5 | **Capturas o fotos de una sesión LiveOnLine** (con autorización de los participantes) | JPG/PNG | Tarjeta LiveOnLine |
| A6 | **Fotos de congresos** (escenario, público) | JPG | Futuras landings /nosotros/ y /talleres-emoactivos/ |
| A7 | **Logos de organizaciones referentes** (Ecopetrol, Bancolombia, U. de los Andes, Celsia, Emcali), con permiso de uso | SVG | Franja de referentes |
| A8 | **Foto de Fredy Trujillo** (retrato profesional) | JPG | /nosotros/ |
| A9 | ✅ **Portadas de libros por separado** (recibidas el 2026-12-09, en `content/media/editorial/libros/`). Miden ~450×650 px: si existen más grandes, mejor | PNG | Hoy se usa la composición del sitio actual |

## B. Espacios reservados en el Home

| Archivo | Proporción / tamaño | Dónde |
| --- | --- | --- |
| `01-hero-taller-personna.jpg` | 4:5 · 1600×2000 | Hero, a la derecha del título — ✅ **puesta** (Gemini, 920×1150, provisional) |
| `02-personna-presencial.jpg` | 3:2 · 1500×1000 | Modalidad PersoNNa — ✅ **puesta** (Gemini, 1260×840, provisional) |
| `03-liveonline-virtual.jpg` | 3:2 · 1500×1000 | Modalidad LiveOnLine — ✅ **puesta** (foto del cliente, 2026-11-27) |
| `og-home.jpg` | 1200×630 | Vista previa al compartir en redes y WhatsApp |
| `04-consultoria-hero.jpg` | 4:5 · 1600×2000 | Consultoría: hero (prompt 04 abajo) |
| `05-coaching-ejecutivo.jpg` | 3:2 · 1500×1000 | Consultoría: coaching (prompt 05 abajo) |
| `06-unidades-taller.jpg` | 3:2 · 1500×1000 | Unidades de aprendizaje (prompt 06) |
| `07-innovacion-colectiva.jpg` | 3:2 · 1500×1000 | Productos (prompt 07) |
| `08-transferencia-conocimiento.jpg` | 3:2 · 1500×1000 | Gestión del conocimiento (prompt 08) |

## C. Prompts de respaldo (solo si no hay fotos reales)

Reglas para que **no parezca IA**:
- Pedir siempre «documentary / candid / 35mm film / natural imperfections». Evitar «stunning, ultra-detailed, 8k, cinematic».
- Nada de miradas a cámara ni sonrisas perfectas; gente en movimiento, con manos ocupadas.
- Descartar cualquier resultado con manos deformes, texto inventado en pizarras o piel de plástico.
- Retocar después: grano leve, bajar un poco la saturación y recortar de forma asimétrica.
- Paleta coherente con la marca: azul `#006699`, verde `#45A933`, toques de amarillo.

**01 — Hero (4:5)**
> Candid documentary photo, Colombian corporate workshop, five adults aged 30 to 60 leaning over a long table covered in white butcher paper, drawing arrows and circles with thick markers, one woman mid-laugh, hands in motion, slight motion blur, daylight from a large window, plain office room, a few blue and green markers scattered, shot on 35mm film, natural grain, muted colors, no one looking at the camera, no readable text --ar 4:5 --style raw

**02 — PersoNNa (3:2)**
> Documentary photo from behind a group in a workshop room in Bogotá, people standing in a loose circle holding hands-on paper drawings, a facilitator in his 60s gesturing mid-sentence, warm afternoon light, slightly cluttered room with chairs pushed aside, candid, 35mm, natural grain, no readable text, no logos --ar 3:2 --style raw

**03 — LiveOnLine (3:2)**
> Over-the-shoulder photo of a Colombian professional in her 40s at a home desk during a video call, laptop screen with a blurred grid of participants, she is telling a story with an open hand gesture, mug and notebook on desk, natural window light, ordinary apartment, candid, 35mm, natural grain, no readable text on screen --ar 3:2 --style raw

**OG — Redes (1.91:1)**
> Top-down documentary photo of a white paper tablecloth covered with hand-drawn diagrams, sticky notes in blue, green and yellow, several hands holding markers entering the frame from the edges, empty space on the left third, natural light, 35mm, grain --ar 1.91:1 --style raw

*(El texto del OG se superpone en diseño, nunca se genera dentro de la imagen.)*

## D. Prompts con referencia del Drive (2026-12-17)

En Gemini: adjuntar la imagen del Drive indicada y pegar el prompt. La referencia sirve para la situación, no para el estilo.

### 04 — Consultoría · hero
`04-consultoria-hero.jpg` · 4:5 vertical · referencia: `Designer-(11).png`

> A strategy consulting session. A consultant in her 50s, sleeves rolled up, leans over a table covered with printed sheets full of pen marks and hand-drawn diagrams, pointing at one spot with a marker. Two managers in their 40s lean in beside her; one is frowning in thought, the other is writing in a notebook. Half-empty coffee cups and loose papers. Seen from the corner of the table at eye level, hands and papers in focus, people in the upper two thirds. Vertical portrait orientation, 4:5 aspect ratio. Use the attached image only as a reference for the situation, not for its style: make a completely new photograph. Candid documentary photo, shot on a 35mm film camera, natural window light from one side, natural film grain, slightly muted realistic colors, real skin texture with imperfections, ordinary everyday clothes with wrinkles. Colombian people of different ages and skin tones. An ordinary, slightly worn office, not a luxury building. Nobody looks at the camera, no posed smiles, no readable text, no screens with graphics, no holograms, no icons, no plant walls, no skyline, no logos, no watermarks. It must look like an unedited press photo, not a stock photo, not a render.

### 05 — Consultoría · coaching
`05-coaching-ejecutivo.jpg` · 3:2 horizontal · referencia: `Designer-(3).png`

> An executive coaching conversation between two people sitting at the corner of a small wooden table by a window. A man in his 40s in a plain shirt talks with one hand open, searching for a word; a woman coach in her 50s listens, pen resting on a closed notebook. Two glasses of water, a jacket hanging on the chair. Seen from the side over an out-of-focus shoulder, 50mm lens, shallow depth of field. Horizontal orientation, 3:2 aspect ratio. Use the attached image only as a reference for the situation, not for its style: make a completely new photograph. Candid documentary photo, shot on a 35mm film camera, natural window light from one side, natural film grain, slightly muted realistic colors, real skin texture with imperfections, ordinary everyday clothes with wrinkles. Colombian people of different ages and skin tones. An ordinary, slightly worn office, not a luxury building. Nobody looks at the camera, no posed smiles, no readable text, no screens with graphics, no holograms, no icons, no plant walls, no skyline, no logos, no watermarks. It must look like an unedited press photo, not a stock photo, not a render.

### 06 — Unidades de aprendizaje · ¿Qué es una unidad?
`06-unidades-taller.jpg` · 3:2 horizontal · referencia: `watermarked_img_18187612062098376336.png`

> A training workshop in a plain classroom. Five adults around one table arrange handwritten paper cards and draw connections between them with markers; one woman stands and moves a card, another person laughs, a facilitator in his 60s crouches beside the table listening. Chairs out of place, backpacks on the floor. Slight motion blur on the hands. Seen from table height. Horizontal orientation, 3:2 aspect ratio. Use the attached image only as a reference for the situation, not for its style: make a completely new photograph. Candid documentary photo, shot on a 35mm film camera, natural window light from one side, natural film grain, slightly muted realistic colors, real skin texture with imperfections, ordinary everyday clothes with wrinkles. Colombian people of different ages and skin tones. An ordinary, slightly worn office, not a luxury building. Nobody looks at the camera, no posed smiles, no readable text, no screens with graphics, no holograms, no icons, no plant walls, no skyline, no logos, no watermarks. It must look like an unedited press photo, not a stock photo, not a render.

### 07 — Productos · innovación colectiva
`07-innovacion-colectiva.jpg` · 3:2 horizontal · referencia: `Designer-(5).png`

> People with different jobs from the same company sharing ideas: a warehouse worker in a work vest, an office employee, a delivery driver holding a helmet and an older supplier with a folder stand around a high table in a bright warehouse office. The worker explains something with both hands while the others listen; one adds a blank paper note to a wall full of colored notes. Horizontal orientation, 3:2 aspect ratio. Use the attached image only as a reference for the situation, not for its style: make a completely new photograph. Candid documentary photo, shot on a 35mm film camera, natural window light from one side, natural film grain, slightly muted realistic colors, real skin texture with imperfections, ordinary everyday clothes with wrinkles. Colombian people of different ages and skin tones. An ordinary, slightly worn office, not a luxury building. Nobody looks at the camera, no posed smiles, no readable text, no screens with graphics, no holograms, no icons, no plant walls, no skyline, no logos, no watermarks. It must look like an unedited press photo, not a stock photo, not a render.

### 08 — Gestión del conocimiento · ¿Qué es?
`08-transferencia-conocimiento.jpg` · 3:2 horizontal · referencia: `Designer2.png`

> Knowledge passing from one person to another at work. An experienced technician in his 60s, with reading glasses and worn hands, shows a young woman apprentice in her 20s how to adjust a machine part on a workbench; she holds an open notebook with a hand-drawn sketch. Tools, folders and a lamp around them, a small Colombian factory workshop in the background, out of focus. Close framing on hands and faces. Horizontal orientation, 3:2 aspect ratio. Use the attached image only as a reference for the situation, not for its style: make a completely new photograph. Candid documentary photo, shot on a 35mm film camera, natural window light from one side, natural film grain, slightly muted realistic colors, real skin texture with imperfections, ordinary everyday clothes with wrinkles. Colombian people of different ages and skin tones. An ordinary, slightly worn office, not a luxury building. Nobody looks at the camera, no posed smiles, no readable text, no screens with graphics, no holograms, no icons, no plant walls, no skyline, no logos, no watermarks. It must look like an unedited press photo, not a stock photo, not a render.

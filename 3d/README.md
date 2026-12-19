# Modelos 3D del catálogo

Simuladores interactivos de rodamientos hechos con la skill **Teardown** de Claude Code
(`npx skills add elvarofficial/teardown@teardown -g -y`). Cada uno es una sola página HTML sin conexión
(three.js incluido, ~750 KB) que el catálogo abre a pantalla completa desde `/medidas/[categoria]`.

## Estructura

| Carpeta | Para qué |
|---|---|
| `kit-balinera/` | Lo común a todos los modelos: `kin.js` (cinemática de rodamientos y formatos), `geo.js` (torneado de perfiles, caras de corte, textos grabados, materiales, modos aislar/corte/rayos X), `stage.js` (estudio y luces), `console.js` (paneles), `film.js` (recorrido automático y cotas) y `live.js` (la página interactiva). |
| `modelos/` | Una ficha por rodamiento: medidas reales, geometría, piezas, textos y etiquetas. |
| `<modelo>-live/` | Entrada de la página que va al sitio. |
| `<modelo>-film/` | El mismo recorrido como película, para revisar cuadros o grabar video. |

| Ficha | Página publicada | Categorías del catálogo |
|---|---|---|
| `rigido-6205` | `public/3d/rodamiento-6205.html` | rigido |
| `conico-30205` | `public/3d/rodamiento-30205.html` | conico, direccion |
| `dac-25520037` | `public/3d/balinera-dac25520037.html` | dac |
| `axial-51105` | `public/3d/rodamiento-51105.html` | axial |
| `agujas-hk1512` | `public/3d/rodamiento-hk1512.html` | agujas |
| `chumacera-ucp204` | `public/3d/chumacera-ucp204.html` | chumaceras |

Cada página tiene su póster (`.jpg` con el mismo nombre) para la tarjeta del catálogo.

## Compilar y publicar

Desde cualquier carpeta fuera del proyecto (la salida queda en `./teardown-out`):

```bash
SK=~/.claude/skills/teardown          # donde quedó instalada la skill
cd "$SK" && npm install && npx playwright install chromium   # solo la primera vez
node "$SK/sims/build.mjs" /ruta/a/la-balinera/3d/axial-51105-live
cp teardown-out/dist/axial-51105-live.html /ruta/a/la-balinera/public/3d/rodamiento-51105.html
```

Para revisar cuadros del recorrido:

```bash
node "$SK/sims/build.mjs" /ruta/a/la-balinera/3d/axial-51105-film
node "$SK/sims/capture.mjs" axial-51105-film --size 1600x900 --stills 1,6.5,15,23.5,27.5 --out teardown-out/hoja.png
node "$SK/sims/capture.mjs" axial-51105-film --size 1600x900 --still 0.3 --out teardown-out/poster.png
```

(La hoja de cuadros y el video necesitan `ffmpeg`; sin él, los cuadros sueltos quedan en `teardown-out/hoja-frames/`.
El póster es ese cuadro recortado de 470,120 a 1130,680.)

## Agregar otro modelo

1. Copia la ficha más parecida en `modelos/` y cambia medidas, perfiles, piezas y textos (`file` es el nombre de la página publicada).
2. Crea `<modelo>-live/main.js` y `<modelo>-film/main.js` (dos líneas, igual que los demás).
3. Revisa los cuadros, compila la página, cópiala con su póster a `public/3d/` y regístrala en `MODELOS_3D`
   dentro de `src/components/catalogo/CatalogoMedidas.tsx`.

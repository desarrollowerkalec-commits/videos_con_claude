#!/bin/bash
# Baja las fotos oficiales de los speakers a <carpeta>/remotion/public/fotos/ (uso: bajar-fotos.sh edicion-xxx)
# Requiere que summit.drea.com.ar esté permitido en la red del entorno. Vane usa las fotos que pasó Daniela (escenario.jpg).
set -e; D="$1/remotion/public/fotos"; mkdir -p "$D"; B=https://summit.drea.com.ar/assets
get(){ curl -sS -m 40 -L -o "$D/$2" "$B/$1"; }
get daniela-werkalec-color-fKTz68G7.jpg daniela.jpg
get fotos/10fa67c5-96d2-45a7-ad54-bb95a9890ff6-victor-olivari.jpg victor.jpg
get fotos/53a10397-d179-4bcb-9e79-abdbc33a8541-leo-larrea-velasco.jpeg leo.jpeg
get fotos/d55c7278-d7d4-45f9-8138-b7954e117af7-gustavo-ortola.jpeg gustavo.jpeg
get fotos/8fe4db5c-9367-44ef-bddc-19cb95433361-zeke-novarino.png zeke.png
get fotos/804c9f02-d994-4a88-99f4-d8c1f507a9b1-milagros-bressani.jpg milagros.jpg
get fotos/58a34b3b-4350-479f-ad45-40dae40ecaf4-marcos-lewis.jpg marcos.jpg
get fotos/b7eb3ee5-e5db-4cfe-a8ab-8fc9991f1d00-nelson-perdomo.jpg nelson.jpg
echo "fotos en $D"

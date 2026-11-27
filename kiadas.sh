#!/usr/bin/env bash
# Kiadás előkészítése: a teljes webhely fordítása, majd a PDF- és EPUB-fájlok bemásolása a kiadas/ mappába,
# hogy a GitHub-kiadás forráscsomagjával a Zenodo az olvasható könyvet is archiválja.
# Előtte frissítendő: a CITATION.cff (version, date-released) és a _shared/latex/preamble.tex \peverzio sora.
set -euo pipefail
cd "$(dirname "$0")"
./build.sh
mkdir -p kiadas
cp _site/kezikonyv/modellalapu-donteshozas.pdf kiadas/modellalapu-donteshozas-kezikonyv.pdf
cp _site/kezikonyv/modellalapu-donteshozas.epub kiadas/modellalapu-donteshozas-kezikonyv.epub
cp _site/gyakorlat/modellalapu-donteshozas-gyakorlat.pdf kiadas/modellalapu-donteshozas-gyakorlat.pdf
mkdir -p kiadas/munkafuzetek && cp gyakorlat/munkafuzetek/*.xlsx kiadas/munkafuzetek/
ls -la kiadas

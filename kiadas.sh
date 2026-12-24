#!/usr/bin/env bash
# Kiadás előkészítése: a teljes webhely fordítása, majd a PDF- és EPUB-fájlok bemásolása a kiadas/ mappába,
# hogy a GitHub-kiadás forráscsomagjával a Zenodo az olvasható könyvet is archiválja.
# Előtte frissítendő: a CITATION.cff (version, date-released) és a _shared/latex/preamble.tex \peverzio sora.
set -euo pipefail
cd "$(dirname "$0")"
./build.sh
python3 en/build.py site
mkdir -p kiadas
cp _site/kezikonyv/modellalapu-donteshozas.pdf kiadas/modellalapu-donteshozas-kezikonyv.pdf
cp _site/kezikonyv/modellalapu-donteshozas.epub kiadas/modellalapu-donteshozas-kezikonyv.epub
cp _site/gyakorlat/modellalapu-donteshozas-gyakorlat.pdf kiadas/modellalapu-donteshozas-gyakorlat.pdf
mkdir -p kiadas/munkafuzetek && cp gyakorlat/munkafuzetek/*.xlsx kiadas/munkafuzetek/
# angol kiadás
cp _site/en/handbook/model-based-decision-making.pdf kiadas/model-based-decision-making-handbook.pdf
cp _site/en/handbook/model-based-decision-making.epub kiadas/model-based-decision-making-handbook.epub
cp _site/en/practice/model-based-decision-making-practice.pdf kiadas/model-based-decision-making-practice.pdf
ls -la kiadas

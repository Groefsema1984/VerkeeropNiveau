#!/bin/sh
# Neemt alle filmpjes op met stem, liggend en staand (telefoon): sh film/maak-alle.sh [film-id ...]
#   -> media/film/<id>.mp4 en media/film/<id>-staand.mp4, plus beginbeeld (poster) <id>.jpg en <id>-staand.jpg
cd "$(dirname "$0")/.."
ids="$*"; [ -z "$ids" ] && ids=$(node -e "console.log(Object.keys(require('./film/films.js').FILMS).join(' '))")
for id in $ids; do
  p=film; case "$id" in gevaar-*) p=gevaar;; esac   # gevaarclips hebben een eigen pagina (film/gevaar.html)
  [ -n "$ALLEEN_STAAND" ] || { node film/opname.js "$p?film=$id" /tmp/film-$id.mp4 30 && node film/mix.js "$id" /tmp/film-$id.mp4 media/film/$id.mp4 && rm -f /tmp/film-$id.mp4 && ffmpeg -v error -y -ss 1.6 -i media/film/$id.mp4 -frames:v 1 -vf scale=960:-1 -q:v 5 media/film/$id.jpg; }
  node film/opname.js "$p?film=$id&staand=1" /tmp/film-$id-s.mp4 30 && node film/mix.js "$id" /tmp/film-$id-s.mp4 media/film/$id-staand.mp4 && rm -f /tmp/film-$id-s.mp4 && ffmpeg -v error -y -ss 1.6 -i media/film/$id-staand.mp4 -frames:v 1 -vf scale=540:-1 -q:v 5 media/film/$id-staand.jpg
done

#!/bin/sh
# Neemt alle filmpjes op met stem: sh film/maak-alle.sh [film-id ...]  -> media/film/<id>.mp4
cd "$(dirname "$0")/.."
ids="$*"; [ -z "$ids" ] && ids=$(node -e "console.log(Object.keys(require('./film/films.js').FILMS).join(' '))")
for id in $ids; do
  node film/opname.js "film?film=$id" /tmp/film-$id.mp4 30 && node film/mix.js "$id" /tmp/film-$id.mp4 media/film/$id.mp4 && rm -f /tmp/film-$id.mp4
done

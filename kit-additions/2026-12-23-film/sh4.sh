#!/bin/bash
# bash sh4.sh tag "t1,t2,..." cols width  -> sheet_tag.jpg (stills of lf4_film.js)
export NODE_PATH=$(npm root -g) W=1920 H=1080; rm -f st/${1}_*.jpg
CUES=cues_lf4.json TALK=talk_lf4.json node render10.cjs lf4_film.js still $2 st/${1}_ 2>&1 | grep -v '^$' | head -5
montage $(echo $2 | tr , '\n' | sed "s#.*#st/${1}_&.jpg#") -tile ${3:-4}x -geometry ${4:-480}x+3+3 sheet_$1.jpg

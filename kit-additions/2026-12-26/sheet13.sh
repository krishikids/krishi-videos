#!/bin/bash
# bash sheet13.sh film tag times cols width   (uses caps_/talk_ files when present)
export NODE_PATH=$(npm root -g);[ -f caps_$2.json ] && export CUES=caps_$2.json TALK=talk_$2.json;rm -f st_$2_*.jpg;node render13.cjs $1 still $3 st_$2_ && montage $(echo $3 | tr , '\n' | sed "s/.*/st_$2_&.jpg/") -tile ${4:-6}x -geometry ${5:-330}x+3+3 sheet_$2.jpg

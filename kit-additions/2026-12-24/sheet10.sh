#!/bin/bash
# bash sheet.sh film tag times cols width
export NODE_PATH=$(npm root -g);rm -f st_$2_*.jpg;node render10.cjs $1 still $3 st_$2_ && montage $(echo $3 | tr , '\n' | sed "s/.*/st_$2_&.jpg/") -tile ${4:-6}x -geometry ${5:-330}x+3+3 sheet_$2.jpg

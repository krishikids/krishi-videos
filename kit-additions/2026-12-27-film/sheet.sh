# bash sheet.sh "ids" "fracs" cols out
export NODE_PATH=$(npm root -g) CUES=cues8.json TALK=talk8.json; A=""; for i in $1; do for f in $2; do A="$A,$i:$f"; done; done; rm -f st/$4_q*; node r8.cjs shot "${A:1}" st/$4_q 2>&1 | head -20; montage st/$4_q*.jpg -tile ${3:-4}x -geometry 480x270+2+2 -quality 85 st/$4.jpg

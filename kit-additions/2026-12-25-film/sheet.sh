# bash sheet.sh "id id id" "f1 f2 f3" out
export NODE_PATH=$(npm root -g); A=""; for i in $1; do for f in $2; do A="$A,$i:$f"; done; done; rm -f st/q_*; node r7.cjs shot "${A:1}" st/q_ 2>&1 | head -20; n=$(echo $2|wc -w); montage st/q_*.jpg -tile ${3:-$n}x -geometry 640x360+3+3 -quality 85 st/${4:-sheet}.jpg

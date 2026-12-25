export NODE_PATH=/home/claude/.npm-global/lib/node_modules CUES=cues7.json TALK=talk7.json
for a in $(seq 0 1500 15108); do z=$((a+1500)); o=seg/p_$(printf %05d $a).mp4; [ -s $o ] || { FROM=$a TO=$z node r7.cjs full seg/tmp.mp4 | grep -E 'ERR|C ' ; mv seg/tmp.mp4 $o; }; done; echo DONE > seg/done

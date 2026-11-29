#!/bin/bash
# usage: newlife.sh <name> <bot> — flight build LIVE 64444069, harness F 2e01affc+dlgdom, debut «Dâng <tài>» pick (E 06:51Z)
L=$1; bot=$2; seed=$(( (RANDOM<<15|RANDOM) )); cd /home/user/out-f2; rm -rf profile-$L $L.ckpt.json
echo "$L bot=$bot seed=$seed harness=2e01affc+dlgdom pick=debut-Dang start=$(date -u +%H:%MZ)" >> lives.txt
setsid nohup bash -c "cd /home/user/wt/hf; until node dev/test/robot-rt.js https://thientran2711.github.io/cung-tuong-mong/ /home/user/out-f2 dev=ipad bot=$bot seed=$seed life=$L 'pick=^\\s*(Dâng \\S+|Dâng (điệu múa|khúc đàn) (cố quốc|thảo nguyên|Ba Tư)|Làm bài khéo tay|Thêu một mảnh khăn|Bắn cung trước điện|Pha một chén trà dâng lên)\\s*$' resume=1; do echo EXIT \$? \$(date -u +%H:%MZ); sleep 5; done" >> /home/user/out-f2/run-$L.log 2>&1 < /dev/null &

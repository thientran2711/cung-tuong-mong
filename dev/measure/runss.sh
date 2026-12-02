#!/bin/bash
# STORY-SPINE-B robot: N lives × 12 months per shard through runstory.sh (sens bot + instory + inss), origins rotated.
# usage: runss.sh <game.html> <shard> <lives> [origins]   out: $OUT/story_<shard>.json ; summary: node dev/measure/ss-sum.js $OUT/story_*.json
M=$(cd "$(dirname "$0")" && pwd)
mkdir -p ${OUT:-/tmp/story}; sed -e 's#instory.js XJS#instory.js,inss.js XJS#' -e "s#^M=.*#M=$M#" $M/runstory.sh > ${OUT:-/tmp/story}/.runstory_ss_$2.sh
YRSTOP=1 bash ${OUT:-/tmp/story}/.runstory_ss_$2.sh "$1" "$2" "$3" 99 "${4:-tt dtq muoi cn nc td ch thd cnv}" "vua"

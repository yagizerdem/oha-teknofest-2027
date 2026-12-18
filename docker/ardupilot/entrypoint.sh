#!/bin/sh
set -eu

exec arducopter \
    -I0 \
    --model "${SITL_MODEL:-+}" \
    --speedup "${SITL_SPEEDUP:-1}" \
    --home "${SITL_HOME:--35.363261,149.165230,584,353}" \
    --sysid "${SITL_SYSID:-1}" \
    --serial0 tcp:0 \
    --defaults /opt/sitl/copter.parm \
    "$@"

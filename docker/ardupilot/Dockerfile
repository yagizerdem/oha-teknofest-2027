FROM ubuntu:24.04 AS build

ARG ARDUPILOT_REF=Copter-4.7.3
ENV DEBIAN_FRONTEND=noninteractive

RUN apt-get update \
    && apt-get install -y --no-install-recommends \
        ca-certificates git g++ make pkg-config python3 python3-dev python3-pip \
    && rm -rf /var/lib/apt/lists/*

RUN pip3 install --no-cache-dir --break-system-packages \
        empy==3.3.4 pexpect future lxml dronecan setuptools

RUN git clone --depth 1 --branch "${ARDUPILOT_REF}" \
        --recurse-submodules --shallow-submodules \
        https://github.com/ArduPilot/ardupilot.git /ardupilot

WORKDIR /ardupilot
RUN ./waf configure --board sitl && ./waf copter

FROM ubuntu:24.04

RUN useradd --create-home --uid 10001 sitl
COPY --from=build /ardupilot/build/sitl/bin/arducopter /usr/local/bin/arducopter
COPY --from=build /ardupilot/Tools/autotest/default_params/copter.parm /opt/sitl/copter.parm
COPY --chmod=755 entrypoint.sh /usr/local/bin/entrypoint.sh

USER sitl
WORKDIR /home/sitl

EXPOSE 5760 5762
ENTRYPOINT ["/usr/local/bin/entrypoint.sh"]

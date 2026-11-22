#!/bin/sh
# Serve the design package viewer at http://localhost:8090
cd "$(dirname "$0")" && exec python3 -m http.server 8090 --bind 127.0.0.1

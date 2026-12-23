---
sidebar_position: 5
title: Openflexo Server
description: How to install and start the HTTP server exposing the Openflexo infrastructure.
---

# Openflexo Server

An HTTP server exposing the infrastructure, delivered as a Linux archive only.

| Version | Java | Archive | Default address |
|---|---|---|---|
| 2.99 | Java 8 | in [the release directory](https://downloads.openflexo.org/openflexo/2.99/) | `localhost:8080` |
| 3.0, continuous builds | Java 17 or later | in the [latest build](https://downloads.openflexo.org/#openflexo) | `localhost:9090` |

## Starting it

Extract the archive into a directory of its own, then start the server with its options. With 2.99:

```bash
./start.sh --port 8080 --center /path/to/resource-center
```

With 3.0, the start script is in `bin/` and takes the same options.

## Options

* `--host` and `--port`: where the server listens. Use `--host 0.0.0.0` to accept connections from other machines.
* `--center path`: a resource center to register; may be given several times.
* `--project path`: a project to open; may be given several times.
* `--preload file`: a file listing resources to load at startup, one URI per line.
* `-v`: verbose mode; `-h`: help.

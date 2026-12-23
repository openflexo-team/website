---
sidebar_position: 4
title: Continuous builds of 3.0
description: How to install the development snapshots of Openflexo 3.0 on Windows, macOS and Linux.
---

# Continuous builds of 3.0

The 3.0 line is under development. Its snapshots are **not a release**: they are built from the current state of the work and may change
from one day to the next. Unlike 2.99 they need no Java installed: each installer embeds its own Java 17 runtime.

**[Get the latest build](https://downloads.openflexo.org/#openflexo)** on the download server. Every build is in
[the snapshot directory](https://downloads.openflexo.org/openflexo/3.0-SNAPSHOT/), under its date, with a `SHA256SUMS` file per platform.

## With an installer

None of the installers is signed, so your system warns you the first time you run one.

* **Windows**: run the `.exe` installer. It lets you choose the folder and adds a Start menu entry and a desktop shortcut. Windows SmartScreen
  may warn about an unrecognised publisher: choose *More info*, then *Run anyway*.
* **macOS**: open the `.dmg` and drag the application to your *Applications* folder. As the application is not signed, **control-click** it and
  choose *Open* the first time.
* **Linux**: install the `.deb` (Debian, Ubuntu) or the `.rpm` (RPM-based distributions) of the package, which installs it under `/opt`.

```bash
sudo apt install ./openflexo-designer_3.0-1_amd64.deb      # Debian, Ubuntu
sudo dnf install ./openflexo-designer-3.0-1.x86_64.rpm     # Fedora and other RPM-based systems
/opt/openflexo-designer/bin/"Openflexo Designer"
```

## With a portable archive

The Linux directory also holds a **portable archive** of each package (the jars in `lib/` and a start script in `bin/`), for any distribution.
It needs **Java 17 or later** installed: extract it into a directory of its own and run the script of `bin/`.
[Openflexo Server](/docs/downloads/openflexo/server) is delivered this way.

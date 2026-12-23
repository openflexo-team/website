---
sidebar_position: 3
title: Installing the 2.99 release
description: How to install and run Openflexo 2.99 on Windows, macOS and Linux, with Java 8.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Installing the 2.99 release

:::warning[Openflexo 2.99 needs Java 8]
It does not run on more recent Java versions: on Java 11, 17 or 21 the application freezes at startup. None of the packages bundles a Java
runtime, so install a Java 8 first, as described below for your platform.
:::

This applies to the 2.99 release. The [continuous builds of 3.0](/docs/downloads/openflexo/continuous-builds) are installed differently: they
embed their own Java.

The installers of the release, packaged on October 16, 2026, are linked from [Packages and versions](/docs/downloads/openflexo/packages). They are
all in [the release directory](https://downloads.openflexo.org/openflexo/2.99/).

## On your system

<Tabs groupId="operating-system">
<TabItem value="windows" label="Windows" default>

1. Install a **Java 8 runtime with an installer** (not a zip archive), for instance the
   [Eclipse Temurin 8 JRE](https://adoptium.net/temurin/releases/?version=8&os=windows&arch=x64&package=jre). The Openflexo launcher finds Java
   through the Windows registry: a Java that was merely unzipped is not detected.
2. Download the `.zip` package and extract it (right-click, *Extract All...*).
3. Run `Openflexo <Package> 2.99.exe`. The variant ending with `- Console.exe` also opens a console window showing the logs, useful when
   reporting a problem.

The launcher only accepts Java 8. If none is found, it says so and offers to open the Java 8 download page. If it keeps saying so after
installing Java 8, check that the installer registered Java in Windows: with Temurin, enable the option setting the *JavaSoft (Oracle) registry
keys* during installation.

</TabItem>
<TabItem value="macos" label="macOS">

Two ways to run Openflexo on a Mac.

**Using the application (.dmg)**

1. This application needs **Oracle's Java 8 runtime for macOS**: it looks for Java exclusively where Oracle's Java 8 installer puts it
   (`/Library/Internet Plug-Ins/JavaAppletPlugin.plugin`). Other Java 8 distributions are not detected: use the archive below instead.
2. Double-click the `.dmg`. The disk image mounts **silently**: no window opens. The volume, named `<Package>-2.99`, appears in the Finder
   sidebar.
3. Drag the application from that volume to your *Applications* folder.
4. The application is not signed, so macOS blocks its first launch (*unidentified developer*). **Control-click** the application, choose
   *Open*, then confirm with *Open*. Later launches work normally.
5. On a Mac with Apple silicon the application runs under Rosetta 2, which macOS offers to install if needed.

Instead of control-clicking, the quarantine can also be removed from a terminal:

```bash
xattr -dr com.apple.quarantine "/Applications/Openflexo Designer 2.99.app"
```

**Using the Linux archive in a terminal**

This works with any Java 8, for instance an [Eclipse Temurin 8 JDK](https://adoptium.net/temurin/releases/?version=8) installed with its `.pkg`
installer (x64; it runs under Rosetta 2 on Apple silicon). Download the **Linux** package, then:

```bash
mkdir -p ~/Openflexo && cd ~/Openflexo
tar -xzf ~/Downloads/"Openflexo Designer 2.99.tar.gz"
export JAVA_HOME=$(/usr/libexec/java_home -v 1.8)
export PATH="$JAVA_HOME/bin:$PATH"
./start.sh
```

The archive has no top-level directory: extract it into a directory of its own, and prefer a path without spaces.

</TabItem>
<TabItem value="linux" label="Linux">

1. Install a Java 8 and make sure it is the `java` found first on your `PATH`: `java -version` must print `1.8`. Your distribution's OpenJDK 8
   or [Eclipse Temurin 8](https://adoptium.net/temurin/releases/?version=8) both work.
2. Extract the `.tar.gz` package into a directory of its own (the archive has no top-level directory), preferably in a path without spaces.
3. Run `start.sh`.

```bash
java -version        # must print 1.8
mkdir -p ~/Openflexo && cd ~/Openflexo
tar -xzf ~/Downloads/"Openflexo Designer 2.99.tar.gz"
./start.sh
```

</TabItem>
</Tabs>

## Next

[Draw your first free model](/docs/get-started/quickstart-free-model).

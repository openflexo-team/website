---
sidebar_position: 3
title: FML for VS Code
description: The VS Code extension for FML, its technology adapters, and how to install them.
---

# FML for VS Code

Support of [FML](/docs/guide/fml), the modelling language of Openflexo, in [VS Code](https://code.visualstudio.com/): diagnostics as you type
(syntax errors, unresolved types, validation), completion and colouring. The extension embeds the Openflexo FML language server.

Each technology adapter is an extension of its own: **FML JSON**, **FML XLSX**, **FML EMF**, **FML JDBC**…
([all of them](https://github.com/openflexo-team/openflexo-vscode#technology-adapters)). Without the adapter of a technology, the units that use it
are reported with errors.

It is published as [continuous builds](/docs/downloads/#releases-and-continuous-builds).

## Installing

1. Have a **Java 17 or later** on the machine, for instance [Eclipse Temurin](https://adoptium.net/temurin/releases/). The extension takes the one
   of its setting `fml.java.home`, else the first it finds in `JAVA_HOME` and in the `PATH`.
2. **[Download the latest build](https://downloads.openflexo.org/#fml-vscode)**: the extension, and the adapters your units use.
3. In the Extensions view of VS Code, menu *…*, choose *Install from VSIX…*. Install **FML (OpenFlexo)** first, then the adapters.

The same from a terminal:

```bash
code --install-extension <file>.vsix
```

## First steps

Open a folder holding FML units, then a unit (a file `Foo.fml` in a directory `Foo.fml`). Open the folder of your units rather than the root of a
repository: the copies in its build directories would be loaded too.

The settings and the commands are described in [the repository of the extension](https://github.com/openflexo-team/openflexo-vscode).

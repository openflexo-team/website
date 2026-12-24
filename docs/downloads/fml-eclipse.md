---
sidebar_position: 4
title: FML for Eclipse
description: The Eclipse plug-in for FML, its technology adapters, and how to install and update them.
---

# FML for Eclipse

Support of [FML](/docs/guide/fml), the modelling language of Openflexo, in [Eclipse](https://www.eclipse.org/downloads/): an FML editor with
diagnostics as you type, completion and colouring. The plug-in embeds the Openflexo FML language server, which runs on the Java of Eclipse.

Each technology adapter is a feature of its own: **FML JSON**, **FML XLSX**, **FML EMF**, **FML JDBC**…
([all of them](https://github.com/openflexo-team/openflexo-eclipse#technology-adapters)). Without the adapter of a technology, the units that use it
are reported with errors.

It is published as [continuous builds](/docs/downloads/#releases-and-continuous-builds).

## Installing

You need **Eclipse 2024-06 or later** holding LSP4E and TM4E, as the packages for Java and for modelling do.

1. In Eclipse, *Help › Install New Software… › Add…*, with this location:

   ```text
   https://downloads.openflexo.org/FML-Eclipse/3.0-SNAPSHOT/update-site/
   ```

2. Check **FML (OpenFlexo)**, and the adapters of the technologies your units use.
3. **Uncheck *Contact all update sites during install to find required software***, at the bottom of the dialog.
4. On the next page, *Install Details*, only the items you checked must be listed. If others are installed or updated, cancel.

:::warning[Why uncheck it]
With all sites contacted, Eclipse may take newer versions of parts of itself from the sites it knows, and no longer start.
:::

Without network, download [the archive of the latest build](https://downloads.openflexo.org/#fml-eclipse) and choose it with *Add… › Archive…*.

## Updating

*Help › Check for Updates* finds the later builds at the same address. Check that only FML items are offered.

The preferences and the commands are described in [the repository of the plug-in](https://github.com/openflexo-team/openflexo-eclipse).

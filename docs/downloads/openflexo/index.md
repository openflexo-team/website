---
sidebar_position: 1
title: Openflexo
description: The model federation infrastructure, and which of its packages to choose.
---

# Openflexo

Openflexo is not a single application: it is an **infrastructure for model federation**. It lets you connect models that live in
different technologies, such as spreadsheets, XML files, ontologies, databases or diagrams, and work with them through **FML**, the Flexo
Modelling Language.

## Which package?

You do not download its components one by one. They come in **packages**, each one a ready-to-run mix of modules and technology adapters.
If you are not sure which one to pick, choose **Openflexo Designer**.

* **FreeModellingEditor**: the smallest one, only the free modelling editor.
* **Openflexo Designer**: the modules and the most common technology adapters. The right choice for most users.
* **Openflexo Headless**: the FML command-line interpreter, without graphical interface.
* **Openflexo Maintainer**: everything, for developers of the infrastructure.
* **Openflexo Server**: an HTTP server exposing the infrastructure, delivered as a Linux archive only
  (see [Openflexo Server](/docs/downloads/openflexo/server)).

## Download and install

| Version | Java | Files | How to install it |
|---|---|---|---|
| **2.99**, the stable release | **Java 8**, to install first | [Packages and versions](/docs/downloads/openflexo/packages) | [Installing the 2.99 release](/docs/downloads/openflexo/install) |
| **3.0**, continuous builds | none to install: each installer embeds its own | [Latest build](https://downloads.openflexo.org/#openflexo) | [Continuous builds of 3.0](/docs/downloads/openflexo/continuous-builds) |

## What it is made of

* **Generic components**: Connie (expression language), Pamela (modelling framework), Gina (user interfaces) and Diana (diagrams). They do
  not depend on model federation. They are published as Maven artefacts on [maven.openflexo.org](https://maven.openflexo.org/), so you can
  use them in your own projects.
* **The model federation core** (FML-Core), which runs FML. Its version is the version of the whole infrastructure: 2.99 is the latest
  stable release, published in October 2026, and 2.0.1 is the previous one.
* **Technology adapters** (also called connectors). Each one handles a single technology: Excel, Word, PowerPoint, EMF, OWL, JDBC, REST, and
  more.
* **Modules**: applications built for a specific job, such as FreeModellingEditor or the Enterprise Architecture module.

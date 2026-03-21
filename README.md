# EyeDraw Documentation

Documentation site for the EyeDraw medical drawing library, built with VitePress.

This repository packages the existing EyeDraw reference material into a browsable documentation site with:

- guide pages for architecture and integration
- API reference sections for core namespaces and tooling
- domain catalogs for ophthalmology, strabismus, cardiology, ENT, and anaesthesia
- Firebase Hosting deployment support

Demo : https://eyedraw-docs-2026.web.app/
## Repo Description

EyeDraw documentation site built with VitePress, covering architecture, integration, API reference, and clinical domain catalogs for the EyeDraw medical drawing library.

## Requirements

- Bun or npm
- Node.js 18+ recommended
- Firebase CLI for deployment

## Local Development

Install dependencies from the project root:

```bash
bun install
```

Start the VitePress dev server:

```bash
bun run docs:dev
```

VitePress will print a local URL, typically `http://localhost:5173`.

## Build

Generate the production site:

```bash
bun run docs:build
```

The generated static output is written to:

```text
docs/.vitepress/dist
```

Preview the production build locally:

```bash
bun run docs:preview
```
## Project Structure

```text
docs/
  .vitepress/         VitePress config, theme, and generated output
  guide/              Introductory and architectural documentation
  api/                Structured API overview pages
  domains/            Clinical domain navigation pages
  *.md                Generated and source reference documents
package.json          Docs scripts
firebase.json         Firebase Hosting config
```

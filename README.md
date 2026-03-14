# Express Schematics Generator

This project provides **custom schematics** to automatically generate Express.js module resources such as controllers, services, routes, entities, and DTOs.  
It helps developers scaffold boilerplate code quickly and maintain a consistent project structure.

---

## Prerequisites

Make sure you have the following installed:

- Node.js (>= 16)
- npm
- Angular Schematics CLI

---

## Installation

Install project dependencies:

```bash
npm install

```

## Build Schematics

Before using the generator, build the schematics:

```bash
npm run build:schematics

```

## Generate Resource

Run the following command to generate a new resource:

```bash
npx schematics .:resource --name=modules/admin/master-data/category --fields=code,nameEn,nameKh,description --no-dry-run

```
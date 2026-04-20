# 0xchou00 Website

## Overview

This repository contains the public React website for `0xchou00`.  
It presents three things with one consistent interface:

- the detection tool and its processing model
- the local lab used to simulate attacks
- the author behind the work, Omar Chouhani / `0xchou00`

The site is bilingual, theme-aware, and structured to explain the system clearly without depending on the backend repository.

## Tech Stack

- React (Vite)
- Custom CSS
- Framer Motion
- lucide-react

## Features

- bilingual interface (`FR` / `EN`)
- dark / light mode with local persistence
- animated page transitions and section reveals
- technical presentation of the tool architecture
- lab page with real attack simulation commands
- feedback form ready for Formspree-based email delivery

## Run locally

```bash
npm install
npm run dev
```

## Linux (Debian / Ubuntu / Kali)

Tested on:

- Debian
- Ubuntu
- Kali Linux

Quick start:

```bash
git clone https://github.com/0xchou00/website.git
cd website
git checkout fix/linux-compatibility
chmod +x setup.sh run.sh
./setup.sh
./run.sh
```

Manual flow:

```bash
sudo apt-get update
sudo apt-get install -y nodejs npm
npm install
npm run dev -- --host 0.0.0.0
```

Common errors:

- `npm: command not found`
  - install Node/npm with `sudo apt-get install -y nodejs npm`
- `node_modules is missing`
  - run `./setup.sh` or `npm install`
- `Port 5173 is already in use`
  - run `npm run dev -- --host 0.0.0.0 --port 5174`

## Build

```bash
npm run build
npm run preview
```

## Deployment

Deploy on Vercel as a static Vite application:

1. import the repository into Vercel
2. set the build command to `npm run build`
3. set the output directory to `dist`

## Environment variables

```env
VITE_API_URL=http://localhost:8000
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
```

- `VITE_API_URL` is used in the interface and the lab command examples
- `VITE_FORMSPREE_ENDPOINT` is used by the feedback form

## Project structure

- `src/components` shared UI and layout primitives
- `src/pages` routed website pages
- `src/services` runtime configuration and feedback submission
- `src/i18n` language provider and bilingual content
- `src/styles` global visual system
- `public` static assets

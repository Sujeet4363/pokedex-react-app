# React Pokédex Application

## Overview

This project is a React-based Pokédex application that fetches Pokémon data from the PokeAPI and displays Pokémon details.

The application is containerized using Docker Multi-Stage Build and served securely over HTTPS using Nginx Reverse Proxy with a self-signed SSL certificate.

## Technologies Used

* React
* Vite
* JavaScript
* CSS
* Docker
* Docker Compose
* Nginx
* OpenSSL
* HTTPS / SSL
* PokeAPI

## Features

* Fetch Pokémon list from PokeAPI
* Display Pokémon details
* Display Pokémon image
* Display Pokémon types
* Display Pokémon abilities
* Display Pokémon base stats
* Loading state handling
* Error state handling
* HTTPS support
* Docker multi-stage build

## API Endpoints

List Pokémon:

https://pokeapi.co/api/v2/pokemon?limit=20

Get Pokémon Details:

https://pokeapi.co/api/v2/pokemon/{name}

## Build Application

```bash
npm install
npm run build
```

## Build Docker Image

```bash
docker build -t pokedex-react-app .
```

## Start Application

```bash
docker compose up -d
```

## Access Application

HTTPS:

https://localhost:8443

HTTP Redirect:

http://localhost:8081

## SSL Certificate Generation

```bash
openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
-keyout certs/server.key \
-out certs/server.crt
```

## Verification

```bash
curl -k https://localhost:8443
```

```bash
curl -I http://localhost:8081
```

Expected:

```text
301 Moved Permanently
Location: https://localhost:8443/
```

## Author

Sujeet Singh


# Docker Development Environment for BuddSeek

This directory contains the necessary Docker configuration to run the BuddSeek application in a containerized development environment.

## Requirements

- Docker
- Docker Compose

## Getting Started

### Initial Setup

1. Make sure Docker and Docker Compose are installed on your system
2. Update your `nuxt.config.ts` file with the Docker-specific settings from `nuxt.config.docker.ts`
3. Build and start the development environment:

```bash
docker-compose up --build
```

### Daily Development

Once set up, you can start the development environment with:

```bash
docker-compose up
```

Or run it in the background:

```bash
docker-compose up -d
```

### Stopping the Environment

```bash
docker-compose down
```

## Environment Details

- The application will be available at: http://localhost:3000
- Hot Module Replacement (HMR) is enabled for real-time development
- Your local project directory is mounted into the container, so changes will be reflected immediately
- `node_modules` are stored inside the container to avoid compatibility issues between different operating systems

## Common Tasks

### Running npm commands

```bash
docker-compose exec app npm install some-package
```

### Accessing the container shell

```bash
docker-compose exec app sh
```

### Viewing logs

```bash
docker-compose logs -f
```

## Troubleshooting

### Hot Reload Not Working

If hot reloading stops working, try restarting the development server:

```bash
docker-compose restart
```

### Container Won't Start

Check the logs for errors:

```bash
docker-compose logs
```

### Port Conflicts

If you already have something running on ports 3000 or 24678, modify the port mappings in `docker-compose.yml`.

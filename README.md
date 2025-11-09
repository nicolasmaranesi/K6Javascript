# K6 + JavaScript Performance Testing


Performance testing setup using k6 and JavaScript. Includes Docker workflow, environment variables, and a simple project structure to keep payloads, scripts, and results organized.

## 📂  Project structure

```bash
K6Javascript/
├── data/        
├── results/ 
├── scripts/      
└── docker-compose.yaml

```
## 💻 Prerequisites

- Docker & Docker Compose installed.

## 🚀 Quick start (Docker)


```bash
docker compose run --rm --user $(id -u):$(id -g)   -e BASE_URL=https://test-api.k6.io   -e DURATION=20s -e VUS=2   k6 run /work/scripts/smoke.js
```

## 📘 How to run the tests

```docker
docker compose run --rm --user $(id -u):$(id -g)   -e BASE_URL=https://test-api.k6.io   -e DURATION=20s -e VUS=2   k6 run /work/scripts/smoke.js
```


```docker
docker compose run --rm --user $(id -u):$(id -g) -e BASE_URL=https://test-api.k6.io -e RATE=30 -e DURATION=2m -e PREALLOC=20 -e MAX_VUS=100 k6 run /work/scripts/load.js
```

```docker
docker compose run --rm --user $(id -u):$(id -g)   -e BASE_URL=https://test-api.k6.io   k6 run /work/scripts/stress.js
```



## 👤 Author
Nicolás Carlos Maranesi

QA Automation Engineer / Test Architect

LinkedIn: nicolas-maranesi
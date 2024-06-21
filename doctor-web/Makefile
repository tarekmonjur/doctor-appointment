.PHONY: network build up deploy-build deploy deploy-down deploy-stack deploy-stack-rm deploy-network

default:
	docker compose up

build:
	docker compose -f docker-compose.yml build

up:
	docker compose -f docker-compose.yml up

down:
	docker compose -f docker-compose.yml down

deploy-build:
	docker build . -t deploy-doctor-app -f ./deploy/Dockerfile

deploy:
	docker compose -f deploy/docker-compose.yml up -d

deploy-down:
	docker compose -f deploy/docker-compose.yml down

deploy-stack:
	docker stack deploy -c deploy/docker-compose.yml doctor-app-stack

deploy-stack-rm:
	docker stack rm doctor-app-stack

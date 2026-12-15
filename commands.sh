#docker build -t notes-api:local .
#docker run --rm -p 3050:3050 -e PORT=3050 notes-api:local
#docker ps, docker ps -a
#docker logs <id>, docker logs -f <id>
#docker exec -it <id> sh (проверить, что внутри контейнера)
#docker inspect <id> (найти IP, env, mounts)
#docker stop <id>, docker rm <id>, docker rmi notes-api:local

docker build -t notes-api:local .
docker run -d --name notes-api --rm -p 3050:3050 -e PORT=3050 notes-api:local
docker ps
docker logs notes-api
docker exec -it notes-api sh
docker inspect notes-api
docker stop notes-api
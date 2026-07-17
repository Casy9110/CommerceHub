git init
create backend folder
npm init -y
npm install express dotenv @prisma/client
npm install -D typescript tsx prisma @types/node @types/express nodemon
npx tsc --init
npx prisma init
npx prisma generate
create Dockerfile in backend 
package.json:
    {
        "scripts": {
            "dev": "tsx watch src/server.ts",
            "build": "tsc",
            "start": "node dist/server.js"
        }
    }
create app.ts
create server.ts
docker compose up --build
create prisma schema folder
npx prisma format --schema prisma/schema
npx prisma generate --schema prisma/schema
npx prisma migrate dev --name init
npx prisma migrate deploy
npx prisma generate
docker exec -it commerce-hub-postgres psql -U postgres -d commerce_hub
docker exec -it commerce-hub-backend sh
npx prisma studio
docker build -t commerce-hub . -> para prod
docker compose up -> para dev
Paso 2. Flujo de la aplicación

Cuando llegue una petición:

POST /sync
        │
        ▼
InventoryController
        │
        ▼
InventoryService
        │
        ▼
MercadoLibreConnector
        │
        ▼
Mercado Libre API
        │
        ▼
InventoryRepository
        │
        ▼
PostgreSQL

El controlador nunca hablará directamente con Prisma.

Ahora vamos a probar esa imagen como si fuera producción.

1. Verifica que la imagen existe

Ejecuta:

docker images

Deberías ver algo parecido:

REPOSITORY              TAG
commerce-hub-backend    latest
2. Antes de ejecutar el backend, necesitamos una red Docker

Tu PostgreSQL actual probablemente está en otra red creada por docker compose.

Mira tus redes:

docker network ls

Busca algo como:

commercehub_default

o parecido.

Luego revisa:

docker inspect commerce-hub-postgres

Busca:

"Networks": {
   "commercehub_default": {

Esa es la red donde está PostgreSQL.

3. Ejecutar la imagen

Aquí hay un detalle importante.

Dentro de Docker no puedes usar:

DATABASE_URL=postgresql://postgres:postgres@localhost:5432/commerce_hub

porque localhost dentro del contenedor significa:

el mismo contenedor del backend

No tu máquina.

Debe ser:

DATABASE_URL=postgresql://postgres:postgres@postgres:5432/commerce_hub

porque el servicio se llama:

postgres:

Como ya tienes Compose, la forma más limpia es probar con docker-compose.prod.yml, pero para una prueba rápida:

docker run \
-p 4000:4000 \
--env-file ./backend/.env \
commerce-hub-backend

probablemente fallará contra la base de datos por el tema de localhost.

4. Lo correcto ahora: terminar docker-compose.prod.yml

Ahí vamos a tener:

commerce-hub-backend
        |
        |
commerce-hub-postgres
        |
        |
commerce-hub-redis

y Docker resolverá los nombres:

DATABASE_URL=postgresql://postgres:postgres@postgres:5432/commerce_hub

automáticamente.

Un detalle que vi en tu build:

Tu Dockerfile final ya no copia:

COPY --from=builder /app/src/generated/prisma ./src/generated/prisma

y aun así compiló:

RUN npm run build

Eso es una buena señal: tu dist contiene lo necesario.

Siguiente paso: pásame tu docker-compose.prod.yml actual (aunque esté vacío o incompleto) y lo armamos para probar:

docker compose -f docker-compose.prod.yml up --build

Ese será prácticamente el mismo patrón que después llevarás a AWS ECS.
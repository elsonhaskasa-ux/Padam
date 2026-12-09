# Railway (or any Docker host): serves the static site with Caddy on $PORT.
FROM caddy:2.8-alpine
COPY . /srv
CMD caddy file-server --root /srv --listen :${PORT:-8080}

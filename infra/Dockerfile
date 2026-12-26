FROM nginx:1.28-alpine
ARG VERSION
ARG REVISION
LABEL org.opencontainers.image.source="https://github.com/HielSaraiva/project-cv" \
      org.opencontainers.image.version="$VERSION" \
      org.opencontainers.image.revision="$REVISION"
COPY dist/ /usr/share/nginx/html/
RUN test -s /usr/share/nginx/html/pt/index.html && test -s /usr/share/nginx/html/en/index.html

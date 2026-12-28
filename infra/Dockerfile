FROM nginx:1.28-alpine
ARG VERSION
ARG REVISION
LABEL org.opencontainers.image.source="https://github.com/HielSaraiva/project-cv" \
      org.opencontainers.image.version="$VERSION" \
      org.opencontainers.image.revision="$REVISION"
COPY dist/ /usr/share/nginx/html/
RUN printf "error_page 404 /404.html;\n" > /etc/nginx/conf.d/portfolio-errors.conf && \
    sed -i 's/#error_page  404/error_page  404/' /etc/nginx/conf.d/default.conf
RUN test -s /usr/share/nginx/html/pt/index.html && test -s /usr/share/nginx/html/en/index.html

FROM php:8.2-fpm
RUN apt-get update && apt-get install -y libsqlite3-dev
RUN docker-php-ext-install pdo pdo_sqlite
WORKDIR /var/www/html
COPY . .
CMD ["php", "artisan", "serve", "--host=0.0.0.0", "--port=8000"]
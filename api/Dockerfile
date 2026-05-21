FROM php:8.4-cli

RUN apt-get update && apt-get install -y \
    git \
    curl \
    zip \
    unzip \
    libpq-dev

RUN docker-php-ext-install pdo pdo_pgsql

COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

WORKDIR /var/www

COPY composer.json composer.lock ./

RUN composer install --no-scripts --no-autoloader
RUN composer dump-autoload --optimize --no-scripts

COPY . .

ENV PORT=10000

RUN chown -R www-data:www-data /var/www/storage
RUN chmod -R 775 /var/www/storage

RUN rm -rf public/storage
RUN php artisan storage:link

CMD sh -c "php artisan migrate --force && php artisan serve --host=0.0.0.0 --port=8000"

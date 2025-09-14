# GPSInDrive

Проект для хакатона: анализ геоданных (1.2 млн записей) и визуализация маршрутов, пробок и опасных зон на карте.

## Требования
- Python 3.10+
- Django 5
- Django REST Framework
- Pandas, Numpy, Scikit-learn

## 🔧 Установка
    1. Клонируйте репозиторий:
        git clone https://github.com/Kil41k/gpsInDriveDecent4
        cd gpsInDriveDecent4

    2. Датасет:

        Скачайте датасет по этой ссылке (https://drive.google.com/drive/folders/19SleRsMcg_943IdyXtrYBMbOdc1txBik)
        Переместите его в папку проекта
        Убедитесь что он называется geo_locations_astana_hackathon и является файлом

    3. Создайте виртуальное окружение и активируйте его:

        python -m venv venv
        source venv/bin/activate   # Linux / Mac
        venv\Scripts\activate      # Windows

    4. Установите зависимости:

        pip install -r requirements.txt


    5. Выполните миграции:

        cd gpsInDrive
        python manage.py migrate


    6. Запустите сервер(Backend):

        python manage.py runserver
        
        cd indrive_dashboard_frontend
        python -m http.server 5500

    7. Запустите сервер(Frontend):

        Откройте новую консоль не закрывая старую 
        source venv/bin/activate   # Linux / Mac
        venv\Scripts\activate      # Windows    
        cd indrive_dashboard_frontend
        python -m http.server 5500

    8. Откройте сайт:

        http://127.0.0.1:5500/index.html

    ВНИМАНИЕ!!!

        Без запущенного сервера бэк энда(пункт 5), не будет работать апи а с ним и сайт!!!


## API эндпоинты

    /api/points/ — усреднённые точки поездок

    /api/dangerzones/ — опасные зоны (превышение скорости)


## Frontend

    Используется Leaflet.js для отображения карты:

    Тепловая карта

    Маршруты

    Знаки опасности при превышении скорости

    Симуляция дорожных событий (пробки/ремонт/ДТП)

## Технологии

    Backend: Django + DRF

    Data Science: Pandas, Numpy, Scikit-learn (MiniBatchKMeans, DBSCAN)

    Frontend: Leaflet.js, Chart.js

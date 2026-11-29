# 🏛️ Музейный комплекс - REST API

Бэкенд для системы управления музейным комплексом. Реализован на Node.js + Express + TypeScript + Prisma ORM + SQLite.

## 📋 Функциональность

- **Управление этажами** (3 этажа)
- **Управление залами** (залы на каждом этаже)
- **Управление экспозициями** (в каждом зале)
- **Управление экспонатами** с полным жизненным циклом:
  - На экспозиции (ON_DISPLAY)
  - В запаснике (IN_STORAGE)
  - На реставрации (RESTORATION)
  - В другом музее (ON_LOAN)
- **Управление фотографиями** экспонатов (загрузка, удаление)
- **Аутентификация** с ролями (admin, viewer)
- **Статистика** по фонду

## 🚀 Запуск проекта

### 1. Установка зависимостей
```bash
npm install
```

### 2. Генерация Prisma Client
```bash
npm run db:generate
```

### 3. Инициализация базы данных
```bash
npm run db:push
```

### 4. Заполнение тестовыми данными
```bash
npm run db:seed
```

### 5. Запуск сервера
```bash
# Продакшн
npm run server

# Разработка (с автоперезагрузкой)
npm run server:dev
```

Сервер будет доступен на `http://localhost:4000`

## 🔐 Тестовые аккаунты

| Роль      | Логин   | Пароль    |
|-----------|---------|-----------|
| Админ     | admin   | admin123  |
| Наблюдатель | viewer | viewer123 |

## 📡 API Endpoints

### Аутентификация
| Метод | Путь | Описание | Доступ |
|-------|------|----------|--------|
| POST | `/api/auth/register` | Регистрация | Публичный |
| POST | `/api/auth/login` | Вход | Публичный |
| GET | `/api/auth/profile` | Профиль | Auth |
| GET | `/api/auth/users` | Все пользователи | Admin |

### Этажи
| Метод | Путь | Описание | Доступ |
|-------|------|----------|--------|
| GET | `/api/floors` | Все этажи | Публичный |
| GET | `/api/floors/:id` | Этаж по ID | Публичный |
| POST | `/api/floors` | Создать этаж | Admin |
| PUT | `/api/floors/:id` | Обновить этаж | Admin |
| DELETE | `/api/floors/:id` | Удалить этаж | Admin |

### Залы
| Метод | Путь | Описание | Доступ |
|-------|------|----------|--------|
| GET | `/api/halls` | Все залы | Публичный |
| GET | `/api/halls?floorId=1` | Залы на этаже | Публичный |
| GET | `/api/halls/:id` | Зал по ID | Публичный |
| POST | `/api/halls` | Создать зал | Admin |
| PUT | `/api/halls/:id` | Обновить зал | Admin |
| DELETE | `/api/halls/:id` | Удалить зал | Admin |

### Экспозиции
| Метод | Путь | Описание | Доступ |
|-------|------|----------|--------|
| GET | `/api/exhibitions` | Все экспозиции | Публичный |
| GET | `/api/exhibitions?hallId=1` | Экспозиции в зале | Публичный |
| GET | `/api/exhibitions/:id` | Экспозиция по ID | Публичный |
| POST | `/api/exhibitions` | Создать экспозицию | Admin |
| PUT | `/api/exhibitions/:id` | Обновить | Admin |
| DELETE | `/api/exhibitions/:id` | Удалить | Admin |

### Экспонаты
| Метод | Путь | Описание | Доступ |
|-------|------|----------|--------|
| GET | `/api/exhibits` | Все экспонаты | Публичный |
| GET | `/api/exhibits?status=ON_DISPLAY` | По статусу | Публичный |
| GET | `/api/exhibits?search=амфора` | Поиск | Публичный |
| GET | `/api/exhibits/statistics` | Статистика | Публичный |
| GET | `/api/exhibits/:id` | Экспонат по ID | Публичный |
| POST | `/api/exhibits` | Создать экспонат | Admin |
| PUT | `/api/exhibits/:id` | Обновить | Admin |
| DELETE | `/api/exhibits/:id` | Удалить | Admin |

### Управление статусами экспонатов
| Метод | Путь | Описание | Доступ |
|-------|------|----------|--------|
| POST | `/api/exhibits/:id/restoration` | На реставрацию | Admin |
| POST | `/api/exhibits/:id/storage` | В запасник | Admin |
| POST | `/api/exhibits/:id/loan` | На выставку | Admin |
| POST | `/api/exhibits/:id/return` | Вернуть на экспозицию | Admin |

### Фотографии
| Метод | Путь | Описание | Доступ |
|-------|------|----------|--------|
| GET | `/api/photos/exhibit/:exhibitId` | Фото экспоната | Публичный |
| POST | `/api/photos/exhibit/:exhibitId` | Загрузить фото | Admin |
| POST | `/api/photos/exhibit/:exhibitId/multiple` | Загрузить несколько | Admin |
| PUT | `/api/photos/:id` | Обновить подпись | Admin |
| DELETE | `/api/photos/:id` | Удалить фото | Admin |

### Реставрации
| Метод | Путь | Описание | Доступ |
|-------|------|----------|--------|
| GET | `/api/restorations` | Все записи | Admin |
| GET | `/api/restorations/:id` | Запись по ID | Admin |
| POST | `/api/restorations` | Создать запись | Admin |
| PUT | `/api/restorations/:id` | Обновить | Admin |
| DELETE | `/api/restorations/:id` | Удалить | Admin |

### Вывоз в другие музеи
| Метод | Путь | Описание | Доступ |
|-------|------|----------|--------|
| GET | `/api/loans` | Все записи | Admin |
| GET | `/api/loans/:id` | Запись по ID | Admin |
| POST | `/api/loans` | Создать запись | Admin |
| PUT | `/api/loans/:id` | Обновить | Admin |
| DELETE | `/api/loans/:id` | Удалить | Admin |

## 📝 Примеры запросов

### Авторизация
```bash
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "admin123"}'
```

### Получить все экспонаты
```bash
curl http://localhost:4000/api/exhibits
```

### Отправить экспонат на реставрацию
```bash
curl -X POST http://localhost:4000/api/exhibits/1/restoration \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "reason": "Повреждение красочного слоя",
    "cost": 50000,
    "notes": "Срочная реставрация"
  }'
```

### Загрузить фотографию
```bash
curl -X POST http://localhost:4000/api/photos/exhibit/1 \
  -H "Authorization: Bearer <token>" \
  -F "photo=@/path/to/image.jpg" \
  -F "caption=Описание фото"
```

## 🏗️ Структура проекта

```
server/
├── prisma/
│   └── schema.prisma       # Схема базы данных
├── src/
│   ├── config/
│   │   └── database.ts     # Подключение к БД
│   ├── controllers/        # Обработчики запросов
│   ├── middleware/         # Middleware (auth, upload, error)
│   ├── routes/             # Маршруты API
│   ├── utils/
│   │   └── seed.ts         # Начальные данные
│   └── index.ts            # Точка входа
├── uploads/                # Загруженные файлы
├── .env                    # Переменные окружения
└── tsconfig.json           # Конфигурация TypeScript
```

## 🛠️ Технологии

- **Node.js** + **Express** - сервер
- **TypeScript** - типизация
- **Prisma ORM** - работа с БД
- **SQLite** - база данных
- **JWT** - аутентификация
- **Multer** - загрузка файлов
- **bcryptjs** - хеширование паролей

# 1to1arc Architecture & Design Bureau Website

Воссозданный сайт архитектурного бюро 1to1arc на базе Angular 20 и Tailwind CSS v4.0.

## 🏗️ Технологии

- **Angular 20** - современный фреймворк для создания веб-приложений
- **Tailwind CSS v4.0** - утилитарный CSS-фреймворк с новой архитектурой
- **TypeScript** - типизированный JavaScript
- **PostCSS** - инструмент для трансформации CSS

## 🚀 Быстрый старт

1. **Клонирование репозитория:**
```bash
git clone <your-repo-url>
cd 1to1arc-website
```

2. **Установка зависимостей:**
```bash
npm install
```

3. **Запуск сервера разработки:**
```bash
ng serve
# или
npm start
```

Откройте браузер и перейдите на `http://localhost:4200/`

## 📱 Функциональность

### ✅ Реализованные секции:
- **Header** - навигация с языковым переключателем (UA/EN/RU)
- **Hero** - главная секция с призывом к действию
- **Services** - 4-этапный процесс работы (Architects → Designers → Engineers → Landscape Design)
- **Portfolio** - сетка проектов с hover-эффектами
- **About Us** - информация о команде и офисах
- **Footer** - контакты и социальные сети

### 🎨 Дизайн-система:
- Минималистичный черно-белый дизайн
- Адаптивная верстка для всех устройств
- Плавные анимации и переходы
- Типографика Inter
- Hover-эффекты и интерактивные элементы

## 🛠️ Команды

### Разработка
```bash
ng serve                 # Запуск dev сервера
ng serve --open         # Запуск с автооткрытием браузера
ng serve --host 0.0.0.0 # Доступ с других устройств
```

### Сборка
```bash
ng build               # Сборка для production
ng build --watch      # Сборка с отслеживанием изменений
```

### Генерация компонентов
```bash
ng generate component components/component-name
ng generate service services/service-name
```

## 📁 Структура проекта

```
src/
├── app/
│   ├── components/           # Переиспользуемые компоненты
│   │   ├── header/          # Навигация
│   │   ├── hero/            # Главная секция
│   │   ├── services/        # Услуги
│   │   ├── portfolio/       # Портфолио
│   │   ├── about/          # О нас
│   │   └── footer/         # Подвал
│   ├── pages/              # Страницы
│   │   └── home/           # Главная страница
│   ├── app.routes.ts       # Маршрутизация
│   └── app.config.ts       # Конфигурация приложения
├── styles.css              # Глобальные стили + Tailwind
└── index.html             # Основной HTML
```

## 🎨 Настройка Tailwind CSS v4.0

Проект использует новую версию Tailwind CSS v4.0 с CSS-first конфигурацией:

```css
@import "tailwindcss";

@theme {
  --color-primary: #000000;
  --color-secondary: #ffffff;
  --font-family-sans: Inter, system-ui, sans-serif;
  /* Кастомные переменные */
}
```

## 🌐 Мультиязычность

Подготовлена структура для поддержки трех языков:
- 🇺🇦 Украинский (по умолчанию)
- 🇬🇧 Английский  
- 🇷🇺 Русский

## 📱 Адаптивность

Сайт полностью адаптирован под различные разрешения экрана:
- 📱 Мобильные устройства (320px+)
- 📟 Планшеты (768px+)  
- 💻 Десктоп (1024px+)
- 🖥️ Большие экраны (1280px+)

## 🚀 Деплой

### Сборка для production:
```bash
ng build --configuration production
```

Готовые файлы будут в папке `dist/1to1arc-website/`

### Примеры хостинга:
- **Netlify:** Просто перетащите папку `dist` 
- **Vercel:** `vercel --prod`
- **GitHub Pages:** Используйте `angular-cli-ghpages`

## 🤝 Вклад в проект

1. Fork проекта
2. Создайте feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit изменения (`git commit -m 'Add some AmazingFeature'`)
4. Push в branch (`git push origin feature/AmazingFeature`)
5. Откройте Pull Request

## 📄 Лицензия

Этот проект создан в учебных целях на основе дизайна сайта 1to1arc.com

---

**Создано с ❤️ используя Angular 20 и Tailwind CSS v4.0**

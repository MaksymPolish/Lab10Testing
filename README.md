# Lab 10 — E2E UI тестування: Playwright, Page Object Model та Page Factory

Лабораторна робота з тестування UI за допомогою Playwright, включаючи:

- **Page Object Model (POM)** для инкапсуляції локаторів та дій
- **Page Factory** для централізованого створення об'єктів сторінок
- **Playwright fixtures** для інʼєкції залежностей
- **Authentication setup** з `storageState` для перевикористання сесій
- **GitHub Actions CI/CD** для автоматичного запуску тестів на 3 браузерах

## Структура проекту

```
├── pages/
│   ├── base-page.js          # Базовий клас для всіх сторінок
│   ├── home-page.js          # Головна сторінка
│   ├── sign-in-page.js       # Сторінка входу
│   ├── profile-page.js       # Сторінка профілю
│   └── page-factory.js       # Фабрика для створення об'єктів сторінок
├── fixtures/
│   └── pages.js              # Custom fixture для PageFactory
├── tests/
│   ├── home.spec.js          # Тести головної сторінки (3 тести)
│   ├── sign-in.spec.js       # Тести сторінки входу (3 тести)
│   ├── profile.spec.js       # Тести сторінки профілю (3 тести)
│   └── auth.setup.js         # Setup для автентифікації та storageState
├── .github/
│   └── workflows/
│       └── lab10-e2e.yml     # GitHub Actions workflow
├── playwright.config.js      # Конфіг Playwright
├── package.json
└── .gitignore
```

## Встановлення

```bash
npm install
npx playwright install --with-deps
```

## Запуск тестів

```bash
# Запуск усіх тестів
npm test

# Запуск з UI режиму
npm run test:headed

# Перегляд звіту
npm run report
```

## CI/CD (GitHub Actions)

Workflow запускає тести на 3 браузерах (Chromium, Firefox, WebKit):

1. **Setup** — автентифікація один раз за сесію, збереження `storageState`
2. **3 паралельні браузер-проєкти** — з перевикористанням сесії

Потрібні GitHub Secrets:
- `UMSYS_EMAIL` — email користувача
- `UMSYS_PASSWORD` — пароль користувача

## Оцінювання (11 балів)

| Завдання | Опис | Бали |
|----------|------|:----:|
| 1 | BasePage, HomePage, PageFactory, fixture + 3 тести | 3 |
| 2 | SignInPage + 3 тести | 3 |
| 3 | ProfilePage + auth.setup.js + 3 тести | 3 |
| 4 | GitHub Actions workflow | 2 |

## Посилання

- [Playwright — Intro](https://playwright.dev/docs/intro)
- [Playwright — Locators](https://playwright.dev/docs/locators)
- [Playwright — POM](https://playwright.dev/docs/pom)
- [Playwright — Fixtures](https://playwright.dev/docs/test-fixtures)
- [Playwright — Authentication](https://playwright.dev/docs/auth)
- [GitHub Actions — Secrets](https://docs.github.com/en/actions/security-guides/encrypted-secrets)

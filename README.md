## 7. Тестирование React-компонентов (React Testing Library, Jest)
Задачи:
- Настроить Jest + React Testing Library (если не настроены).
- Написать тесты на рендер и поведение компонентов, включая пользовательские события.
- Добавить тесты на пограничные случаи и состояния загрузки/ошибки (если применимо).
Используются:
- RTL + Vitest
- Cypress
- Playwright
### Установка
```shell
npm install
```
### Запуск в отладке
```shell
npm run dev
```
### Сборка
```shell
npm run build
```
### Проверка кода
```shell 
npm run lint
```

# Тесты
## RTL + Vitest
### Запуск тестов
```shell
npm run test
```
### Покрытие
```shell
npm run test:coverage
```

## Cypress
### Запуск тестов
```shell
npm run test:e2e:cypress
```
or
```shell
npm run test:e2e:cypress:headless
```

## Playwright
### Запуск тестов
```shell
npm run test:e2e:playwright
```
or
```shell
npm run test:e2e:playwright:headless
```

![Serenity — Pure. Simple. For people.](.github/assets/serenity-readme.png)

[![English](.github/assets/en.svg)](README.md) [![Русский](.github/assets/ru-active.svg)](README.ru.md) [![中文](.github/assets/zh.svg)](README.zh-CN.md) [![日本語](.github/assets/ja.svg)](README.ja.md)

# Serenity

[![Serenity](https://img.shields.io/github/v/tag/atls/serenity?filter=v*&include_prereleases&sort=semver&label=Serenity&style=flat&labelColor=F1F5FF&color=3059D0)](https://github.com/atls/serenity/tags) [![CI · Pull requests](https://img.shields.io/github/actions/workflow/status/atls/serenity/checks.yaml?event=pull_request&label=CI%20%C2%B7%20PR&style=flat&labelColor=F1F5FF)](https://github.com/atls/serenity/actions/workflows/checks.yaml?query=event%3Apull_request)

Serenity — платформа для создания собственного маркетплейса услуг под вашим брендом. Заказчики ищут специалистов по портфолио или сравнивают отклики на заказ. Специалисты находят заказы по своему профилю и обсуждают условия до начала работы.

[Открыть демо бета-версии](https://serenity.demo.atls.tech/) · [План развития](https://github.com/atls/serenity/milestones)

Ниже показано, как стороны договариваются о заказе. Часть шагов ещё в разработке.

## Пример заказа на ремонт кухни

Два мастера предложили разные цены за ремонт одной и той же кухни. Оба готовы заменить проводку и отделать стены. А входит ли демонтаж старых шкафов в смету того, кто предложил меньшую цену?

В Serenity у каждого отклика своё обсуждение. Заказчик может уточнить стоимость демонтажа прямо в отклике, открыть портфолио мастера и посмотреть фотографии других кухонь. При сравнении предложений легко проверить, что именно каждый мастер готов сделать за указанную сумму.

Когда объём работы понятен, заказчик выбирает мастера. Мастер может подтвердить заказ или отказаться.

## Как работает площадка

Заказчик описывает задачу, указывает бюджет и публикует заказ. Специалист оформляет профиль, показывает свои работы и откликается на подходящие заказы. В каждом отклике стороны обсуждают объём работ и условия. Заказчик сравнивает портфолио и отклики, а затем выбирает исполнителя.

- [Код страниц веб-приложения](https://github.com/atls/serenity/tree/master/site/pages) и [работа с откликами в интерфейсе](https://github.com/atls/serenity/blob/master/site/fragments/project-reply/src/useCreate.ts)
- [API для работы с заказами](https://github.com/atls/serenity/blob/master/public-gateway/collaboration/src/resolvers/ProjectMutations.ts) и [пример создания отклика с обсуждением](https://github.com/atls/serenity/blob/master/collaboration/application/tests/integration/project.test.ts)
- [Локальное окружение](https://github.com/atls/serenity/blob/master/docker-compose.yml) и [примеры заказов](https://github.com/atls/serenity/blob/master/devops/seed/apply.local.seed.sh)

## Инструменты

[![Node.js](https://img.shields.io/badge/dynamic/regex?url=https%3A%2F%2Fraw.githubusercontent.com%2Fatls%2Fserenity%2Fmaster%2Fpackage.json&search=%22engines%22%5Cs%2A%3A%5Cs%2A%5C%7B%5B%5E%7D%5D%2A%22node%22%5Cs%2A%3A%5Cs%2A%22%5B%5E0-9%22%5D%2A%28%5B0-9%5D%2B%29&replace=%241&label=Node.js&style=flat&labelColor=F1F5FF&color=3059D0)](https://github.com/atls/serenity/blob/master/package.json)
[![React](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fatls%2Fserenity%2Fmaster%2Fsite%2Fentrypoints%2Frenderer%2Fpackage.json&query=%24.dependencies.react&label=React&style=flat&labelColor=F1F5FF&color=3059D0)](https://github.com/atls/serenity/blob/master/site/entrypoints/renderer/package.json)
[![Next.js](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fatls%2Fserenity%2Fmaster%2Fsite%2Fentrypoints%2Frenderer%2Fpackage.json&query=%24.dependencies.next&label=Next.js&style=flat&labelColor=F1F5FF&color=3059D0)](https://github.com/atls/serenity/blob/master/site/entrypoints/renderer/package.json)
[![Yarn](https://img.shields.io/badge/dynamic/regex?url=https%3A%2F%2Fraw.githubusercontent.com%2Fatls%2Fserenity%2Fmaster%2Fpackage.json&search=%22packageManager%22%5Cs%2A%3A%5Cs%2A%22yarn%40%28%5B%5E%22%2B%5D%2B%29&replace=%241&label=Yarn&style=flat&labelColor=F1F5FF&color=3059D0)](https://github.com/atls/serenity/blob/master/package.json)
[![Raijin](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fatls%2Fserenity%2Fmaster%2Fpackage.json&query=%24.dependencies%5B%22%40atls%2Fraijin%22%5D&label=Raijin&style=flat&labelColor=F1F5FF&color=3059D0)](https://github.com/atls/serenity/blob/master/package.json)
[![Buildpack](https://img.shields.io/badge/dynamic/regex?url=https%3A%2F%2Fraw.githubusercontent.com%2Fatls%2Fshared%2Fmaster%2F.github%2Fworkflows%2Fpack-image.yaml&search=default%3A%5Cs%2A%5B%22%27%5D%3Fghcr%5C.io%2Fatls%2Fbuildpack-yarn-workspace%3A%28%5BA-Za-z0-9._-%5D%2B%29&replace=%241&label=Buildpack&style=flat&labelColor=F1F5FF&color=3059D0)](https://github.com/atls/shared/blob/master/.github/workflows/pack-image.yaml)

Для разработки Serenity использует [Raijin](https://github.com/atls/raijin), для сборки образов сервисов — [ATLS Buildpacks](https://github.com/atls/shared/blob/master/.github/workflows/pack-image.yaml).

[Сообщить о проблеме или предложить улучшение](https://github.com/atls/serenity/issues)

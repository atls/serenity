![Serenity — Pure. Simple. For people.](.github/assets/serenity-readme.png)

[![English](.github/assets/en-active.svg)](README.md) [![Русский](.github/assets/ru.svg)](README.ru.md) [![中文](.github/assets/zh.svg)](README.zh-CN.md) [![日本語](.github/assets/ja.svg)](README.ja.md)

# Serenity

[![Serenity](https://img.shields.io/github/v/tag/atls/serenity?filter=v*&include_prereleases&sort=semver&label=Serenity&style=flat&labelColor=F1F5FF&color=3059D0)](https://github.com/atls/serenity/tags) [![CI · Pull requests](https://img.shields.io/github/actions/workflow/status/atls/serenity/checks.yaml?event=pull_request&label=CI%20%C2%B7%20PR&style=flat&labelColor=F1F5FF)](https://github.com/atls/serenity/actions/workflows/checks.yaml?query=event%3Apull_request)

Serenity is a platform for building a services marketplace under your own brand. Customers can find a professional by browsing past work or comparing proposals for a project. Professionals can find jobs in their field and discuss the details before accepting.

[Explore the beta demo](https://serenity.demo.atls.tech/) · [Roadmap](https://github.com/atls/serenity/milestones)

The example below describes the intended workflow. Some steps are still in development.

## A kitchen renovation as an example

Two contractors quote different prices for the same kitchen renovation. Both include rewiring and finishing the walls. Does the lower quote cover removing the old cabinets?

In Serenity, each proposal has its own discussion. The homeowner can ask about the cabinets right there, look through photos of kitchens the contractor has worked on and compare the two offers with the details in front of them.

Once the scope is clear, the homeowner chooses a professional. The professional can then confirm or decline the job.

## How the marketplace works

Customers describe the job, set a budget and publish a project. Professionals showcase their work, browse projects and send proposals. Each proposal has its own discussion where both sides can agree on the scope. Customers can compare portfolios and proposals before choosing a professional.

- [Browse the web app source](https://github.com/atls/serenity/tree/master/site/pages) or [see how the app handles replies](https://github.com/atls/serenity/blob/master/site/fragments/project-reply/src/useCreate.ts)
- [Explore the project API](https://github.com/atls/serenity/blob/master/public-gateway/collaboration/src/resolvers/ProjectMutations.ts) and [see how a reply starts a discussion](https://github.com/atls/serenity/blob/master/collaboration/application/tests/integration/project.test.ts)
- [Inspect the local environment](https://github.com/atls/serenity/blob/master/docker-compose.yml) and [the sample projects](https://github.com/atls/serenity/blob/master/devops/seed/apply.local.seed.sh)

## Built with

[![Node.js](https://img.shields.io/badge/dynamic/regex?url=https%3A%2F%2Fraw.githubusercontent.com%2Fatls%2Fserenity%2Fmaster%2Fpackage.json&search=%22engines%22%5Cs%2A%3A%5Cs%2A%5C%7B%5B%5E%7D%5D%2A%22node%22%5Cs%2A%3A%5Cs%2A%22%5B%5E0-9%22%5D%2A%28%5B0-9%5D%2B%29&replace=%241&label=Node.js&style=flat&labelColor=F1F5FF&color=3059D0)](https://github.com/atls/serenity/blob/master/package.json)
[![React](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fatls%2Fserenity%2Fmaster%2Fsite%2Fentrypoints%2Frenderer%2Fpackage.json&query=%24.dependencies.react&label=React&style=flat&labelColor=F1F5FF&color=3059D0)](https://github.com/atls/serenity/blob/master/site/entrypoints/renderer/package.json)
[![Next.js](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fatls%2Fserenity%2Fmaster%2Fsite%2Fentrypoints%2Frenderer%2Fpackage.json&query=%24.dependencies.next&label=Next.js&style=flat&labelColor=F1F5FF&color=3059D0)](https://github.com/atls/serenity/blob/master/site/entrypoints/renderer/package.json)
[![Yarn](https://img.shields.io/badge/dynamic/regex?url=https%3A%2F%2Fraw.githubusercontent.com%2Fatls%2Fserenity%2Fmaster%2Fpackage.json&search=%22packageManager%22%5Cs%2A%3A%5Cs%2A%22yarn%40%28%5B%5E%22%2B%5D%2B%29&replace=%241&label=Yarn&style=flat&labelColor=F1F5FF&color=3059D0)](https://github.com/atls/serenity/blob/master/package.json)
[![Raijin](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fatls%2Fserenity%2Fmaster%2Fpackage.json&query=%24.dependencies%5B%22%40atls%2Fraijin%22%5D&label=Raijin&style=flat&labelColor=F1F5FF&color=3059D0)](https://github.com/atls/serenity/blob/master/package.json)
[![Buildpack](https://img.shields.io/badge/dynamic/regex?url=https%3A%2F%2Fraw.githubusercontent.com%2Fatls%2Fshared%2Fmaster%2F.github%2Fworkflows%2Fpack-image.yaml&search=default%3A%5Cs%2A%5B%22%27%5D%3Fghcr%5C.io%2Fatls%2Fbuildpack-yarn-workspace%3A%28%5BA-Za-z0-9._-%5D%2B%29&replace=%241&label=Buildpack&style=flat&labelColor=F1F5FF&color=3059D0)](https://github.com/atls/shared/blob/master/.github/workflows/pack-image.yaml)

Serenity uses [Raijin](https://github.com/atls/raijin) for development and [ATLS Buildpacks](https://github.com/atls/shared/blob/master/.github/workflows/pack-image.yaml) to build the service images.

[Report an issue or suggest an improvement](https://github.com/atls/serenity/issues)

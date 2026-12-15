![Serenity — Pure. Simple. For people.](.github/assets/serenity-readme.png)

[![English](.github/assets/en.svg)](README.md) [![Русский](.github/assets/ru.svg)](README.ru.md) [![中文](.github/assets/zh-active.svg)](README.zh-CN.md) [![日本語](.github/assets/ja.svg)](README.ja.md)

# Serenity

[![Serenity](https://img.shields.io/github/v/tag/atls/serenity?filter=v*&include_prereleases&sort=semver&label=Serenity&style=flat&labelColor=F1F5FF&color=3059D0)](https://github.com/atls/serenity/tags) [![CI · Pull requests](https://img.shields.io/github/actions/workflow/status/atls/serenity/checks.yaml?event=pull_request&label=CI%20%C2%B7%20PR&style=flat&labelColor=F1F5FF)](https://github.com/atls/serenity/actions/workflows/checks.yaml?query=event%3Apull_request)

Serenity 是一个可以用自有品牌搭建服务交易市场的平台。客户可以浏览作品集，寻找合适的服务商，也可以发布需求，比较不同的方案。服务商可以按专业领域查找项目，在接单前与客户确认细节。

[体验测试版](https://serenity.demo.atls.tech/) · [开发路线图](https://github.com/atls/serenity/milestones)

下面的示例展示了预期的使用流程，部分步骤仍在开发中。

## 以厨房翻新为例，看看如何选择服务商

同一间厨房，两位装修师傅给出了不同的报价。两份报价都包括重新布线和翻新墙面。价格较低的那份也包含拆除旧橱柜的费用吗？

在 Serenity 中，每份方案都有独立的讨论区。业主可以直接向师傅确认拆除费用，再打开作品集，看看师傅以前做过的厨房。比较报价时，业主可以随时查阅沟通记录，核对每份报价包含哪些工作。

明确工作范围后，业主选择合适的师傅。师傅可以确认接单，也可以拒绝。

## 平台功能

客户描述需求、设定预算并发布项目。服务商可以完善个人资料、展示作品、浏览项目并提交方案。每份方案都有独立的讨论区，双方可以在这里商量工作范围和具体条件。客户可以参考作品集和方案，选定服务商。

- 查看[网页源码](https://github.com/atls/serenity/tree/master/site/pages)和[方案交互逻辑](https://github.com/atls/serenity/blob/master/site/fragments/project-reply/src/useCreate.ts)
- 探索[项目 API](https://github.com/atls/serenity/blob/master/public-gateway/collaboration/src/resolvers/ProjectMutations.ts)，了解[如何在提交方案时创建讨论](https://github.com/atls/serenity/blob/master/collaboration/application/tests/integration/project.test.ts)
- 查看[本地环境配置](https://github.com/atls/serenity/blob/master/docker-compose.yml)和[示例项目](https://github.com/atls/serenity/blob/master/devops/seed/apply.local.seed.sh)

## 开发工具

[![Node.js](https://img.shields.io/badge/dynamic/regex?url=https%3A%2F%2Fraw.githubusercontent.com%2Fatls%2Fserenity%2Fmaster%2Fpackage.json&search=%22engines%22%5Cs%2A%3A%5Cs%2A%5C%7B%5B%5E%7D%5D%2A%22node%22%5Cs%2A%3A%5Cs%2A%22%5B%5E0-9%22%5D%2A%28%5B0-9%5D%2B%29&replace=%241&label=Node.js&style=flat&labelColor=F1F5FF&color=3059D0)](https://github.com/atls/serenity/blob/master/package.json)
[![React](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fatls%2Fserenity%2Fmaster%2Fsite%2Fentrypoints%2Frenderer%2Fpackage.json&query=%24.dependencies.react&label=React&style=flat&labelColor=F1F5FF&color=3059D0)](https://github.com/atls/serenity/blob/master/site/entrypoints/renderer/package.json)
[![Next.js](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fatls%2Fserenity%2Fmaster%2Fsite%2Fentrypoints%2Frenderer%2Fpackage.json&query=%24.dependencies.next&label=Next.js&style=flat&labelColor=F1F5FF&color=3059D0)](https://github.com/atls/serenity/blob/master/site/entrypoints/renderer/package.json)
[![Yarn](https://img.shields.io/badge/dynamic/regex?url=https%3A%2F%2Fraw.githubusercontent.com%2Fatls%2Fserenity%2Fmaster%2Fpackage.json&search=%22packageManager%22%5Cs%2A%3A%5Cs%2A%22yarn%40%28%5B%5E%22%2B%5D%2B%29&replace=%241&label=Yarn&style=flat&labelColor=F1F5FF&color=3059D0)](https://github.com/atls/serenity/blob/master/package.json)
[![Raijin](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fatls%2Fserenity%2Fmaster%2Fpackage.json&query=%24.dependencies%5B%22%40atls%2Fraijin%22%5D&label=Raijin&style=flat&labelColor=F1F5FF&color=3059D0)](https://github.com/atls/serenity/blob/master/package.json)
[![Buildpack](https://img.shields.io/badge/dynamic/regex?url=https%3A%2F%2Fraw.githubusercontent.com%2Fatls%2Fshared%2Fmaster%2F.github%2Fworkflows%2Fpack-image.yaml&search=default%3A%5Cs%2A%5B%22%27%5D%3Fghcr%5C.io%2Fatls%2Fbuildpack-yarn-workspace%3A%28%5BA-Za-z0-9._-%5D%2B%29&replace=%241&label=Buildpack&style=flat&labelColor=F1F5FF&color=3059D0)](https://github.com/atls/shared/blob/master/.github/workflows/pack-image.yaml)

Serenity 使用 [Raijin](https://github.com/atls/raijin) 进行开发，使用 [ATLS Buildpacks](https://github.com/atls/shared/blob/master/.github/workflows/pack-image.yaml) 构建服务镜像。

[反馈问题或提出改进建议](https://github.com/atls/serenity/issues)

![Serenity — Pure. Simple. For people.](.github/assets/serenity-readme.png)

[![English](.github/assets/en.svg)](README.md) [![Русский](.github/assets/ru.svg)](README.ru.md) [![中文](.github/assets/zh.svg)](README.zh-CN.md) [![日本語](.github/assets/ja-active.svg)](README.ja.md)

# Serenity

[![Serenity](https://img.shields.io/github/v/tag/atls/serenity?filter=v*&include_prereleases&sort=semver&label=Serenity&style=flat&labelColor=F1F5FF&color=3059D0)](https://github.com/atls/serenity/tags) [![CI · Pull requests](https://img.shields.io/github/actions/workflow/status/atls/serenity/checks.yaml?event=pull_request&label=CI%20%C2%B7%20PR&style=flat&labelColor=F1F5FF)](https://github.com/atls/serenity/actions/workflows/checks.yaml?query=event%3Apull_request)

Serenity は、自社ブランドでサービスのマーケットプレイスを構築できるプラットフォームです。依頼者は、実績を見て専門家を探したり、依頼を掲載して複数の提案を比較したりできます。専門家は得意分野の仕事を探し、引き受ける前に条件を相談できます。

[ベータ版のデモを開く](https://serenity.demo.atls.tech/) · [開発ロードマップ](https://github.com/atls/serenity/milestones)

以下は想定している利用の流れです。一部の機能は現在開発中です。

## キッチンのリフォームを依頼する場合

同じキッチンのリフォームを依頼したところ、2社から金額の異なる見積もりが届きました。どちらも配線の交換と壁の仕上げが含まれています。では、安いほうの見積もりに古い収納棚の撤去費用は含まれているでしょうか。

Serenity では、提案ごとに施工会社とやり取りできます。依頼者は見積もりを見ながら撤去費用について質問し、施工事例の写真も確認できます。2社の提案を比べるときには、やり取りを読み返して、それぞれの金額にどこまでの作業が含まれるかを確かめられます。

作業範囲が明確になったら、依頼者は施工会社を選びます。選ばれた会社は依頼を引き受けることも、辞退することもできます。

## マーケットプレイスの仕組み

依頼者は仕事内容と予算を入力し、案件を公開します。専門家はプロフィールに実績を掲載し、希望に合う案件に提案を送ります。双方で作業範囲や条件を詰め、依頼者は実績や提案内容を比較して依頼先を選びます。

- [Web アプリのページ](https://github.com/atls/serenity/tree/master/site/pages)と[提案を送信する処理](https://github.com/atls/serenity/blob/master/site/fragments/project-reply/src/useCreate.ts)
- [案件を管理する API](https://github.com/atls/serenity/blob/master/public-gateway/collaboration/src/resolvers/ProjectMutations.ts)と[提案時にやり取りを開始する例](https://github.com/atls/serenity/blob/master/collaboration/application/tests/integration/project.test.ts)
- [ローカル環境の設定](https://github.com/atls/serenity/blob/master/docker-compose.yml)と[サンプル案件](https://github.com/atls/serenity/blob/master/devops/seed/apply.local.seed.sh)

## 開発ツール

[![Node.js](https://img.shields.io/badge/dynamic/regex?url=https%3A%2F%2Fraw.githubusercontent.com%2Fatls%2Fserenity%2Fmaster%2Fpackage.json&search=%22engines%22%5Cs%2A%3A%5Cs%2A%5C%7B%5B%5E%7D%5D%2A%22node%22%5Cs%2A%3A%5Cs%2A%22%5B%5E0-9%22%5D%2A%28%5B0-9%5D%2B%29&replace=%241&label=Node.js&style=flat&labelColor=F1F5FF&color=3059D0)](https://github.com/atls/serenity/blob/master/package.json)
[![React](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fatls%2Fserenity%2Fmaster%2Fsite%2Fentrypoints%2Frenderer%2Fpackage.json&query=%24.dependencies.react&label=React&style=flat&labelColor=F1F5FF&color=3059D0)](https://github.com/atls/serenity/blob/master/site/entrypoints/renderer/package.json)
[![Next.js](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fatls%2Fserenity%2Fmaster%2Fsite%2Fentrypoints%2Frenderer%2Fpackage.json&query=%24.dependencies.next&label=Next.js&style=flat&labelColor=F1F5FF&color=3059D0)](https://github.com/atls/serenity/blob/master/site/entrypoints/renderer/package.json)
[![Yarn](https://img.shields.io/badge/dynamic/regex?url=https%3A%2F%2Fraw.githubusercontent.com%2Fatls%2Fserenity%2Fmaster%2Fpackage.json&search=%22packageManager%22%5Cs%2A%3A%5Cs%2A%22yarn%40%28%5B%5E%22%2B%5D%2B%29&replace=%241&label=Yarn&style=flat&labelColor=F1F5FF&color=3059D0)](https://github.com/atls/serenity/blob/master/package.json)
[![Raijin](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fatls%2Fserenity%2Fmaster%2Fpackage.json&query=%24.dependencies%5B%22%40atls%2Fraijin%22%5D&label=Raijin&style=flat&labelColor=F1F5FF&color=3059D0)](https://github.com/atls/serenity/blob/master/package.json)
[![Buildpack](https://img.shields.io/badge/dynamic/regex?url=https%3A%2F%2Fraw.githubusercontent.com%2Fatls%2Fshared%2Fmaster%2F.github%2Fworkflows%2Fpack-image.yaml&search=default%3A%5Cs%2A%5B%22%27%5D%3Fghcr%5C.io%2Fatls%2Fbuildpack-yarn-workspace%3A%28%5BA-Za-z0-9._-%5D%2B%29&replace=%241&label=Buildpack&style=flat&labelColor=F1F5FF&color=3059D0)](https://github.com/atls/shared/blob/master/.github/workflows/pack-image.yaml)

Serenity では開発に [Raijin](https://github.com/atls/raijin) を使い、各サービスのコンテナイメージを [ATLS Buildpacks](https://github.com/atls/shared/blob/master/.github/workflows/pack-image.yaml) でビルドしています。

[不具合の報告・改善の提案](https://github.com/atls/serenity/issues)

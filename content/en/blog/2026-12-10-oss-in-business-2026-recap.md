---
title: "OSS in Business WG: What We Built in 2026 and Where We Could Go in 2027"
subtitle: "The OSS in Business guide has a new website, new chapters, and a wishlist for next year"
author: swastik-baranwal
date: 2026-12-10
---

If you work in an OSPO, you know open source is good for your company. Convincing the person who holds the budget is harder, and the arguments that work on engineers rarely work on them.

The [OSS in Business WG](/working-groups/oss-in-business/) is writing a guide to help. It's for people who need to explain open source to finance, procurement, or leadership, and it's honest about when open source is the wrong choice.

This year the guide got its own website, [ossbusinessguide.todogroup.org][guide], built from the [ospology repository][source] on GitHub.

![The Business Benefits chapter on the guide's website, with a mind map that groups the benefits of open source under engineering, people, brand, and growth.](/images/blog/oss-in-business-2026/guide-business-benefits.png)

## How 2026 went

The guide grew from about 4,400 words in February to over 26,000 today.

We spent the first months getting organized: a [charter][charter], a table of contents, and a first batch of drafts. Our first case study, on Spotify and Backstage, came in May.

From June to September, [the repository][source] was quiet because the writing had moved to a Google Doc. Emily Omier wrote most of it there, and the rest of us commented. In October, Emily moved it back into GitHub: longer chapters on benefits and risks, and a new chapter on digital sovereignty. October and November also brought a much fuller chapter on buying open source, diagrams, and the website.

Eight people contributed this year, five of them for the first time. We merged 26 pull requests, and at least 18 people joined our calls.

![Step chart of the guide's word count in 2026. It rises from 4,444 in February to 15,093 by the end of May, stays flat until October, jumps to 26,496, drops to 22,708 after a reorganization, and reaches 26,773 in late November.](/images/blog/oss-in-business-2026/guide-growth.png)

## Where to start reading

You don't need to read it all. Start with your question:

| Your question                                 | Chapter                                           |
| --------------------------------------------- | ------------------------------------------------- |
| What does a business gain from open source?   | [Business benefits][benefits]                     |
| How do companies make money with it?          | [Mechanics of open source in business][mechanics] |
| How should we buy it?                         | [Buying open source][buying]                      |
| What could go wrong?                          | [Risks and challenges][risks]                     |
| Does it reduce dependence on other countries? | [Digital sovereignty][sovereignty]                |
| Has another company done this?                | [Spotify case study][spotify]                     |

[benefits]: https://ossbusinessguide.todogroup.org/040-benefits/
[mechanics]: https://ossbusinessguide.todogroup.org/050-mechanics-of-os-in-business/
[buying]: https://ossbusinessguide.todogroup.org/060-purchasing/
[risks]: https://ossbusinessguide.todogroup.org/070-downsides/
[sovereignty]: https://ossbusinessguide.todogroup.org/080-os-digital-sovereignty/
[spotify]: https://ossbusinessguide.todogroup.org/101-spotify-case-study/

New to open source? Start with the [background chapter][background].

## Our wishlist for 2027

The guide isn't finished. Many entries in the [table of contents][toc] are still marked TODO. Here's what we'd like to work on next, depending on who joins and what they want to do. Some of it, like AI and the CRA, is already on our [v2 roadmap][v2-roadmap].

- **Talking to business stakeholders.** A CFO and a legal team need different pitches. This chapter is only an outline so far, and Victor Lu has [taken it on][stakeholders].
- **More case studies.** Spotify is the only finished one. Microsoft and Kubernetes, PIONIX and EVerest, and Zephyr are empty templates. We'd also like stories from companies outside software, including ones about what didn't work.
- **The Cyber Resilience Act and other regulations.** In the EU, the CRA's reporting obligations started on September 11, 2026, and the main obligations [apply from December 11, 2027][cra-dates]. Pavan Kumar has opened an [early draft][cra-draft] of a CRA section, and Victor Lu is bringing notes from his own draft. It's meant to raise awareness rather than be a compliance guide, and it points to the Eclipse Foundation's ORC working group, OpenSSF, and OpenChain for detail. Comments are welcome.
- **Quantifying the value of open source.** What's the return on contributing? How do you value open source in an acquisition? Victor Lu has started [a discussion][quantify] on this across the TODO and CHAOSS communities.
- **OSPO budgets.** How do you work out what an OSPO needs, and defend that number?
- **Benefits by engagement level.** Using open source brings different benefits than contributing to it or maintaining it.
- **Deciding what to release.** A simple framework for deciding whether to open source an internal project.
- **Tokenomics and the cost of AI.** The Linux Foundation launched the [Tokenomics Foundation][tokenomics] in August. We'd like to cover the open source side: when should you run an open model yourself instead of paying for a hosted one?
- **A conclusion.** The guide still needs one, and Pavan Kumar has [offered to draft it][conclusion].
- **An executive edition.** A shorter version of the guide for the C-suite.

## Come and help

Anyone can join. You don't need to work at a TODO Group member or write code. We especially want to hear from people in finance, procurement, legal, and product.

- **Join a call.** We meet every other Monday. Dates are on the [community calendar][calendar].
- **Chat with us.** We're in #wg-oss-in-business on the [TODO Slack][slack].
- **Pick up an issue.** Our [open issues][open-issues] list the chapters and fixes that need someone. You can also [open a new one][issue] to tell us what's wrong or missing, suggest a topic, or offer a case study.
- **Write.** The chapters are Markdown files [on GitHub][source], and pull requests are welcome.

Not sure where to start? Ask me or my co-chair, Fernando Eugenio Correa. You can find us both on the [working group chairs page](/about/working-group-chairs/#oss-in-business).

## Thank you

Many people helped this year. A few did a lot of the work:

- [Emily Omier][emily] wrote most of the draft, including the chapters on benefits, risks, and modern software engineering, and the Spotify case study.
- [Ana Jimenez Santamaria][ana] set up our charter, brought Emily's first drafts into the guide, and added the branding and diagrams.
- [Cornelius Schumacher][cornelius] shaped the table of contents and chapter structure.
- [Pavan Kumar][pavan] wrote the chapter on buying open source and is now drafting the CRA section.
- [Sven Erik Jeroschewski][sven] edited the opening chapters, reorganized the guide, and cleaned it up after the move from Google Docs.
- [Victor Lu][victor] has taken on the chapter on communicating with business stakeholders, is sharing his notes for the CRA section, and has started a discussion with CHAOSS on quantifying the value of open source.
- [Swastik Baranwal][swastik] fixed links, layout, and spelling across the guide to get the website ready.

Thanks also to my co-chair Fernando Eugenio Correa, to Christian Hoeppler for reviewing the Spotify case study, and to Marcel Kurzmann, Alin Jerpelea, Dawn Foster, David Walter, Johannes Kristan, and everyone else who joined our calls.

The guide is licensed under [CC BY 4.0][cc-by], so feel free to reuse it with credit. If it helps you win a budget conversation, let us know.

[guide]: https://ossbusinessguide.todogroup.org/
[charter]: https://github.com/todogroup/ospology/blob/main/whitepapers/business-value/CHARTER.md
[background]: https://ossbusinessguide.todogroup.org/020-background/
[toc]: https://ossbusinessguide.todogroup.org/010-toc/
[tokenomics]: https://www.linuxfoundation.org/press/linux-foundation-launches-the-tokenomics-foundation-to-define-the-economics-and-roi-of-ai-value
[cra-dates]: https://commission.europa.eu/news-and-media/news/safer-and-more-secure-digital-products-2026-09-11_en
[cra-draft]: https://github.com/todogroup/ospology/pull/864
[v2-roadmap]: https://github.com/todogroup/ospology/issues/823
[stakeholders]: https://github.com/todogroup/ospology/issues/846
[quantify]: https://github.com/todogroup/ospology/issues/693
[conclusion]: https://github.com/todogroup/ospology/issues/847
[calendar]: https://zoom-lfx.platform.linuxfoundation.org/meetings/todogroup?view=week
[slack]: https://join.slack.com/t/thetodogroup/shared_invite/zt-2w71kclgx-JOUB4LTXIuVEKehkJk7V0w
[issue]: https://github.com/todogroup/ospology/issues/new?template=oss-business-guide.yml
[open-issues]: https://github.com/todogroup/ospology/issues?q=is%3Aissue%20is%3Aopen%20label%3Aoss-in-business-guide
[source]: https://github.com/todogroup/ospology/tree/main/whitepapers/business-value
[emily]: https://www.linkedin.com/in/emilyomier/
[ana]: https://www.linkedin.com/in/ana-jimenez-santamaria/
[cornelius]: https://www.linkedin.com/in/cschum/
[pavan]: https://www.linkedin.com/in/pavankumargp6/
[sven]: https://www.linkedin.com/in/sven-erik-jeroschewski/
[victor]: https://www.linkedin.com/in/luvictor/
[swastik]: https://www.linkedin.com/in/swastik-baranwal/
[cc-by]: https://creativecommons.org/licenses/by/4.0/

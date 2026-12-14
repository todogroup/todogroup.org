---
title: "OSS in Business WG: What We Built in 2026 and Where We Could Go in 2027"
subtitle: "The OSS in Business guide has a new website, new chapters, and a wishlist for next year"
author: swastik-baranwal
date: 2026-12-15
---

If you run an OSPO, you probably don't need convincing that open source is good for your company. The people who sign off on the budget often aren't so sure, and the arguments that work on engineers don't always work on them.

That's why the [OSS in Business WG](/working-groups/oss-in-business/) is writing a guide. It's for anyone who has to explain open source to finance, procurement, or leadership, and it doesn't pretend open source is always the right answer.

This year the guide got its own website at [ossbusinessguide.todogroup.org][guide]. The source is in the [ospology repository][source] on GitHub.

![The Business benefits chapter on the guide's website, with a mind map that groups the benefits of open source under engineering, people, brand, and growth.](/images/blog/oss-in-business-2026/guide-business-benefits.png)

*The Business benefits chapter on the guide's new website.*

## Where to start reading

Almost all of the guide was written this year.[^words] Only the mechanics chapter is older than that.

You don't have to read the whole thing. This map shows how it fits together:

![A map of the guide's main chapters in three groups, each with the question it answers. Why open source pays off: Business benefits (new in 2026) and Mechanics of open source in business (written in 2025). Doing it well: Buying open source (new in 2026) and Risks and challenges (new in 2026). Context and examples: Digital sovereignty (new in 2026) and the Spotify and Backstage case study (new in 2026). Readers new to open source should start with the Background chapter.](/images/blog/oss-in-business-2026/guide-map.svg)

*Each chapter answers one question. The green badges mark chapters written in 2026.*

Or go straight to your question:

- **New to open source?** Start with the [background chapter][background]. It explains what open source is and how people take part in a project.
- **What does a business gain from open source?** [Business benefits][benefits] covers ten benefits, like faster engineering and easier hiring, and how to get more of them.
- **How do companies make money with it?** [Mechanics of open source in business][mechanics] walks through the main business models, from selling support to running open source as a service.
- **How should we buy it?** [Buying open source][buying] works through an example, the full cost of four ways to run a database, and ends with an eight-point checklist.
- **What could go wrong?** [Risks and challenges][risks] covers security, license compliance, abandoned projects, and when it's better not to open source your code.
- **Can open source make us less dependent on other countries?** [Digital sovereignty][sovereignty] explains why nobody else can switch off software you run yourself.
- **Has another company done this?** [Spotify and Backstage][spotify], our first case study, shows how Spotify open sourced Backstage and what others can learn from it.

## How 2026 went

![A timeline of 2026. February to March: getting organized, with a charter, a chapter plan and first drafts. May: the first case study, on Spotify and Backstage. June to September: the writing moved to a Google Doc, where Emily Omier drafted and the group commented. October: the text came back to GitHub, with longer chapters on benefits and risks and a new chapter on digital sovereignty. November: the buying open source chapter, diagrams and the website.](/images/blog/oss-in-business-2026/timeline-2026.svg)

*How the guide came together in 2026.*

This was a team effort. Seven people sent pull requests, and for five of them it was their first time getting changes into the guide. Others reviewed drafts, shared notes, or joined the discussion. In all, we merged 26 pull requests.

At least 18 people from the community joined our calls. They shared their views and suggested where to take the guide next, and many of those ideas shaped the wishlist below.

## Our wishlist for 2027

The guide isn't done yet, and plenty of the [table of contents][toc] still says TODO. Here's what we'd like to tackle next, depending on who joins. Some of it is already on our [v2 roadmap][v2-roadmap].

- **The C-level Edition.** This is the next big step in our [charter][charter]. Once the guide is mature enough, the plan is to turn the most important parts into a shorter edition for executives and business leaders.
- **Talking to business people.** A CFO and a lawyer need to hear different things. Victor Lu has [taken on][stakeholders] this chapter, which is only an outline so far.
- **More case studies.** Spotify is our only one so far. We'd love more, including from companies outside software and stories where things didn't work out.
- **The Cyber Resilience Act (CRA).** This EU law [applies in full from December 11, 2027][cra-dates]. Pavan Kumar has started an [early draft][cra-draft] on what it means for open source, and the group will review it alongside Victor Lu's own draft.
- **Putting a number on open source.** What do you get back from contributing, and what's open source worth in an acquisition? Victor has [started working on this][quantify] with the CHAOSS community.
- **A conclusion.** The guide still doesn't have one. Pavan has [offered to write it][conclusion].

We'd also like to write about OSPO budgets, deciding what to open source, how using and contributing pay off differently, and when to run an open AI model yourself instead of paying for a hosted one.

## Come and help

You don't need to work at a TODO Group member company or write code to join. We'd especially like to hear from people in finance, procurement, legal, and product.

- Come to a call. We meet every other Monday, and the dates are on the [community calendar][calendar].
- Say hi in `#wg-oss-in-business` on the [TODO Slack][slack].
- Pick up an [open issue][open-issues], or [open a new one][issue] to report a problem, suggest a topic, or offer a case study.
- Send a pull request. Every chapter is a Markdown file [on GitHub][source].

Not sure where to start? Ask me or my co-chair, Fernando Eugenio Correa. You'll find us both on the [working group chairs page](/about/working-group-chairs/#oss-in-business).

## Thank you

Lots of people helped this year, and a few of them did a huge share of the work:

- [Emily Omier][emily] wrote most of the draft, including the benefits, risks, and modern software engineering chapters and the Spotify case study.
- [Sven Erik Jeroschewski][sven] edited the opening chapters, reorganized the guide, and tidied it up after the move from Google Docs.
- [Cornelius Schumacher][cornelius] wrote the mechanics chapter, planned the table of contents and how the chapters fit together, and reviewed this post.
- [Ana Jimenez Santamaria][ana] set up our [charter][charter], brought Emily's first drafts into the guide, and did the branding and diagrams.
- [Victor Lu][victor] is writing the chapter on talking to business people and has his own draft for the CRA section. He's also teaming up with CHAOSS on putting a number on open source.
- [Pavan Kumar][pavan] wrote the buying chapter and is now working on the CRA section.
- And I ([Swastik Baranwal][swastik]) ran and moderated our bi-weekly calls, fixed links, layout, and spelling across the guide to get the website ready, and curated this post.

Thanks also to my co-chair Fernando Eugenio Correa, to Christian Hoeppler for reviewing the Spotify case study, and to Marcel Kurzmann, Alin Jerpelea, Dawn Foster, David Walter, Johannes Kristan, and everyone else who joined our calls and shared their ideas.

The guide is under [CC BY 4.0][cc-by], so reuse it however you like, just give credit. And if it helps you win a budget conversation, we'd love to hear about it.

[^words]: The guide grew from about 4,400 words in February to more than 26,000 at the end of November.

[benefits]: https://ossbusinessguide.todogroup.org/040-benefits/
[mechanics]: https://ossbusinessguide.todogroup.org/050-mechanics-of-os-in-business/
[buying]: https://ossbusinessguide.todogroup.org/060-purchasing/
[risks]: https://ossbusinessguide.todogroup.org/070-downsides/
[sovereignty]: https://ossbusinessguide.todogroup.org/080-os-digital-sovereignty/
[spotify]: https://ossbusinessguide.todogroup.org/101-spotify-case-study/
[guide]: https://ossbusinessguide.todogroup.org/
[charter]: https://github.com/todogroup/ospology/blob/main/whitepapers/business-value/CHARTER.md
[background]: https://ossbusinessguide.todogroup.org/020-background/
[toc]: https://ossbusinessguide.todogroup.org/010-toc/
[cra-dates]: https://commission.europa.eu/news-and-media/news/safer-and-more-secure-digital-products-2026-09-11_en
[cra-draft]: https://github.com/todogroup/ospology/pull/864
[v2-roadmap]: https://github.com/todogroup/ospology/issues/823
[stakeholders]: https://github.com/todogroup/ospology/issues/846
[quantify]: https://github.com/todogroup/ospology/issues/693
[conclusion]: https://github.com/todogroup/ospology/issues/847
[calendar]: /community/meetings/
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

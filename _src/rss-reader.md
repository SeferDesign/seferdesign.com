---
layout: case-study
title: 'RSS Reader'
seoTitle: "RSS Reader: Custom iPhone, iPad & Mac App Case Study"
metaDescription: "How Sefer Design Co. built a native iPhone, iPad, and Mac news reader that works exactly the way we want, with no algorithmic feed to distract us."
description: "A news reader for iPhone, iPad, and Mac that works just the right way, down to the smallest details."
tags:
  - caseStudy
featuredImage: ./_src/images/rssreader/iphone-duo/open-article-web.png
featuredImageAlt: 'RSS Reader on a large screen, with the feed on the left and the open article on the right'
featuredCaption: 'The feed and an open article, side by side.'
githubUrl: 'https://github.com/rsefer/rssreader'
---

## Background

In an effort to extract ourselves from social media's omnipresent algorithmic feed, we sought to build a news reader that worked differently. Plenty of good ones already existed, but none of them worked *just right* for what mattered to us, and you can't ask an app you don't own to change. The differences were small: what counts as "read," what happens to an article you scroll past, how you save something for later. A thousand paper cuts that added up over time.

{% imageFigure featuredImage, featuredImageAlt, '', 'lazy', '(min-width: 70rem) 45rem, (min-width: 48rem) 60vw, 100vw', featuredCaption %}

## The approach

We kept the parts that work well, so it only had to be great at the little things. It's built with native Apple technology as one app for iPhone, iPad, and Mac, with a two-pane layout and articles that open inline. Articles sync across all our devices seamlessly.

<div class="grid-figures grid-figures--phones">
	{% imageFigure './_src/images/rssreader/iphone18pro/feed-light.png', 'The feed on iPhone in light mode: articles with thumbnails, sources, and unread dots', '', 'lazy', '(min-width: 48rem) 14rem, 50vw', 'The feed in light mode&hellip;' %}
	{% imageFigure './_src/images/rssreader/iphone18pro/feed-dark.png', 'The feed on iPhone in dark mode', '', 'lazy', '(min-width: 48rem) 14rem, 50vw', '&hellip;and dark.' %}
</div>

Then we built the details we'd always wanted. Scroll past an unread article and it gets a gray ring: still unread, but you've seen it go by. It stays unread until you open it or mark it read, and the rings sync across all our devices.

An AI Summary button summarizes the article you're reading using Apple's on-device model, so it runs on the device, not on someone else's server. One tap saves any article to a bookmark manager.

<div class="grid-figures grid-figures--phones">
	{% imageFigure './_src/images/rssreader/iphone18pro/article-reader.png', 'An article in reader view on iPhone', '', 'lazy', '(min-width: 48rem) 14rem, 50vw', 'Reader view, stripped down to the text.' %}
	{% imageFigure './_src/images/rssreader/iphone18pro/article-web.png', 'The same article as the original web page', '', 'lazy', '(min-width: 48rem) 14rem, 50vw', 'Or the original page, one tap away.' %}
</div>

## The result

The biggest payoff is focus. We keep up with the news that matters most to us, without ever opening a social media app, so there's no algorithmic feed to distract us or pull us away. We pick the sources, and that's all we see, in the order they are published.

It's a reader that works the way we want, on every device we use. When we want it to change, we change it. That's the point of custom software: everything works exactly your way.

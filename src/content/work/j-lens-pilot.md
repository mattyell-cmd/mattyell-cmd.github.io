---
title: J-lens pilot study
summary: A pilot study to see whether the behaviour of Qwen3.5-4B matched up to what the J-lens, a new interpretability tool, told me it was thinking about.
date: 2026-09-04
kind: Research
piece: 9
links:
  - label: Full write-up
    url: https://docs.google.com/document/d/1ZqaXSBElBQoaoQOD_EY_Sfln1XaqESAXaWP53qI7osQ/edit
  - label: Code
    url: https://github.com/mattyell-cmd/J-Lens-ground-truth-project
---

I used my psychology background to create behavioural prompts, based on things the model should know about. When the model was prompted with “Fact: the currency used in the country where they speak Spanish in North America is”, the J-lens and R-lens, according to my pre-registered criteria, showed that the model was thinking about Canada. However, when I asked it which country that was, its answer was, in fact, Mexico.

This is an existence proof that what the lenses show and what the model answers can be different. It doesn’t prove the lenses were wrong, because Canada could have been a step on the way to Mexico. It was also only five items.

Next, I would try to steer the model along the Canada direction at “America”, and see if the behaviour actually changes or not.

I made the design decisions, and Claude Code wrote and ran the code.

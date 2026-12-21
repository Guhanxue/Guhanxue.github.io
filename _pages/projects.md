---
layout: page
title: Projects
permalink: /projects/
description: Research in medical imaging and clinical AI.
nav: true
nav_order: 3
---

<div class="research-home project-list">
  <h2>Recent work</h2>
  {% assign sorted = site.projects | sort: 'importance' %}
  {% for project in sorted %}
    {% if project.importance < 0 %}
      <a class="project-row" href="{{ project.url | relative_url }}">
        <h3>{{ project.title }}</h3>
        <span>{{ project.description }}</span>
      </a>
    {% endif %}
  {% endfor %}
  <a class="project-row" href="https://openreview.net/forum?id=PlTvk9ITIw">
    <h3>RadThinking</h3>
    <span>Teaching vision-language models to reason across abdominal CT scans.</span>
  </a>
  <a class="project-row" href="https://openreview.net/forum?id=rzBrHpzNC4">
    <h3>CohortFlow</h3>
    <span>Updating clinical cohorts as researchers refine their eligibility criteria.</span>
  </a>
  <a class="project-row" href="https://openreview.net/forum?id=BYfFscESp0">
    <h3>Fisher information and prior sensitivity</h3>
    <span>Measuring how much estimates from imaging data depend on a model’s prior assumptions.</span>
  </a>
  <h2>Methods and applications</h2>
  {% for project in sorted %}
    {% if project.importance >= 0 %}
      <a class="project-row" href="{{ project.url | relative_url }}">
        <h3>{{ project.title }}</h3>
        <span>{{ project.description }}</span>
        {% if project.img %}
          <img src="{{ project.img | relative_url }}" alt="" loading="lazy">
        {% endif %}
      </a>
    {% endif %}
  {% endfor %}
</div>

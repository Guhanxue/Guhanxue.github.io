---
layout: about
title: about
permalink: /
subtitle: >-
  Postdoctoral Scholar in Radiology and Biomedical Imaging, <a href="https://radiology.ucsf.edu/people/hanxue-gu">UCSF</a>

profile:
  align: right
  image: hanxue_pic.JPG
  image_circular: False # crops the image to make it circular
  more_info: >
    <p>hanxue (dot) gu (at) ucsf (dot) edu</p>
    <p>San Francisco, California</p>

selected_papers: true # includes a list of papers marked as "selected={true}"
social: true # includes social icons at the bottom of the page

announcements:
  enabled: true # includes a list of news items
  scrollable: true # adds a vertical scroll bar if there are more than 3 news items
  limit: 5 # leave blank to include all the news in the `_news` folder

latest_posts:
  enabled: true
  scrollable: true # adds a vertical scroll bar if there are more than 3 new posts items
  limit: 3 # leave blank to include all the blog posts
---

I develop and evaluate AI for medical imaging. My current work asks how imaging models can adapt to new hospitals, whether forecasts of imaging changes during treatment use a patient's own imaging history, and whether vision-language models use the images they are given.

I earned my Ph.D. in Electrical and Computer Engineering at Duke University with [Maciej A. Mazurowski](https://sites.duke.edu/mazurowski/). At Duke, I worked on foundation models for segmentation and registration, 3D reconstruction, and image-based risk prediction. I earned my bachelor's degree at Zhejiang University and worked on optical image reconstruction at the [Martinos Center for Biomedical Imaging](https://www.martinos.org/).

## Research directions

- **Adapting models to new hospitals.** [MedAdaptAgent]({{ '/projects/medadaptagent.html' | relative_url }}) uses language-model-guided experiments to test whether a pretrained imaging model should be adapted to a new site or kept as is.
- **Longitudinal imaging and patient-specific forecasting.** [Patient, Place, Prior and Cancer JEPA]({{ '/projects/longitudinal-imaging.html' | relative_url }}) examine how patient history and lesion location contribute to forecasts of breast MRI during treatment.
- **Evaluating multimodal clinical AI.** I study whether models rely on the clinical evidence they receive and whether evaluation metrics reward clinically relevant changes. Recent work includes [oncology visual question answering](https://arxiv.org/abs/2606.02809) and [virtual contrast enhancement in breast MRI](https://papers.miccai.org/miccai-2026-sat/MAMA_SYNTH_016.html).

[All projects]({{ '/projects/' | relative_url }}) · [Publications]({{ '/publications/' | relative_url }}) · [Google Scholar](https://scholar.google.com/citations?user=aGjCpQUAAAAJ&hl=en)

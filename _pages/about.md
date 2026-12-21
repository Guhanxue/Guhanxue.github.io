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

I develop AI for medical imaging. My research brings together medical images, clinical text, and patient histories to study how disease changes over time and how AI can support clinical decisions.

I earned my Ph.D. in Electrical and Computer Engineering at Duke University with [Maciej A. Mazurowski](https://sites.duke.edu/mazurowski/). At Duke, I worked on foundation models for segmentation and registration, 3D reconstruction, and image-based risk prediction. I earned my bachelor's degree at Zhejiang University and worked on optical image reconstruction at the [Martinos Center for Biomedical Imaging](https://www.martinos.org/).

## Research directions

- **Vision-language models.** I develop and evaluate models that interpret medical images alongside radiology reports and clinical text. I study whether their answers are grounded in the images. [Oncology visual question answering](https://arxiv.org/abs/2606.02809)
- **Longitudinal imaging and disease tracking.** I use serial scans to track anatomical and disease changes, characterize treatment response, and forecast how findings may evolve. [Longitudinal breast MRI]({{ '/projects/longitudinal-imaging.html' | relative_url }})
- **Clinical outcome prediction.** I combine imaging biomarkers with clinical data to estimate patient risk and predict outcomes. [Surgical risk prediction](https://arxiv.org/abs/2506.11996)
- **Agentic AI systems.** I build agents that plan and carry out multi-step workflows for medical imaging and clinical research, including model adaptation and cohort curation. [MedAdaptAgent]({{ '/projects/medadaptagent.html' | relative_url }}) · [CohortFlow](https://arxiv.org/abs/2610.36100)

[All projects]({{ '/projects/' | relative_url }}) · [Publications]({{ '/publications/' | relative_url }}) · [Google Scholar](https://scholar.google.com/citations?user=aGjCpQUAAAAJ&hl=en)

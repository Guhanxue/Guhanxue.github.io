// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "Research in medical imaging and clinical AI.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "Research appointments, education, and awards.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "post-displaying-beautiful-tables-with-bootstrap-tables",
        
          title: "displaying beautiful tables with Bootstrap Tables",
        
        description: "an example of how to use Bootstrap Tables",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2023/03/20/tables.html";
          
        },
      },{id: "post-a-post-with-table-of-contents",
        
          title: "a post with table of contents",
        
        description: "an example of a blog post with table of contents",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2023/03/20/table-of-contents.html";
          
        },
      },{id: "post-a-post-with-giscus-comments",
        
          title: "a post with giscus comments",
        
        description: "an example of a blog post with giscus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/external-services/2022/12/10/giscus-comments.html";
          
        },
      },{id: "post-a-post-with-redirect",
        
          title: "a post with redirect",
        
        description: "you can also redirect to assets like pdf",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/assets/pdf/example_pdf.pdf";
          
        },
      },{id: "post-a-post-with-diagrams",
        
          title: "a post with diagrams",
        
        description: "an example of a blog post with diagrams",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/2021/07/04/diagrams.html";
          
        },
      },{id: "post-a-distill-style-blog-post",
        
          title: "a distill-style blog post",
        
        description: "an example of a distill-style blog post and main elements",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/2021/05/22/distill.html";
          
        },
      },{id: "post-a-post-with-twitter",
        
          title: "a post with twitter",
        
        description: "an example of a blog post with twitter",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/external-services/2020/09/28/twitter.html";
          
        },
      },{id: "post-a-post-with-disqus-comments",
        
          title: "a post with disqus comments",
        
        description: "an example of a blog post with disqus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/external-services/2015/10/20/disqus-comments.html";
          
        },
      },{id: "post-a-post-with-math",
        
          title: "a post with math",
        
        description: "an example of a blog post with some math",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2015/10/20/math.html";
          
        },
      },{id: "post-a-post-with-code",
        
          title: "a post with code",
        
        description: "an example of a blog post with some code",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2015/07/15/code.html";
          
        },
      },{id: "post-a-post-with-images",
        
          title: "a post with images",
        
        description: "this is what included images could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2015/05/15/images.html";
          
        },
      },{id: "post-a-post-with-formatting-and-links",
        
          title: "a post with formatting and links",
        
        description: "march &amp; april, looking forward to summer",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2015/03/15/formatting-and-links.html";
          
        },
      },{id: "news-thrilled-to-announce-that-segmentanybone-a-universal-model-that-segments-any-bone-at-any-location-on-mri-has-been-accepted-to-medical-image-analysis-this-work-presents-the-first-generalized-mri-bone-segmentation-model-across-anatomical-regions-and-mri-sequences-thank-you-to-all-collaborators",
          title: '🦴 Thrilled to announce that “SegmentAnyBone: A Universal Model that Segments Any Bone...',
          description: "",
          section: "News",},{id: "news-our-paper-how-to-build-the-best-medical-image-segmentation-algorithm-using-foundation-models-has-been-accepted-to-the-journal-of-machine-learning-for-biomedical-imaging-we-benchmarked-18-fine-tuning-strategies-for-adapting-sam-in-medical-imaging-and-open-sourced-our-pipeline-proud-to-contribute-to-the-community",
          title: '📌 Our paper “How to Build the Best Medical Image Segmentation Algorithm Using...',
          description: "",
          section: "News",},{id: "news-our-paper-deep-learning-automates-cobb-angle-measurement-compared-with-multi-expert-observers-has-been-accepted-to-the-british-journal-of-radiology-artificial-intelligence-this-work-presents-a-clinically-interpretable-ai-model-for-scoliosis-assessment-validated-in-a-multi-reader-study-against-experienced-clinicians-big-thanks-to-our-collaborators",
          title: '🎉 Our paper “Deep Learning Automates Cobb Angle Measurement Compared with Multi-Expert Observers”...',
          description: "",
          section: "News",},{id: "news-excited-to-share-our-latest-work-mri-core-a-foundation-model-for-magnetic-resonance-imaging-now-available-on-arxiv-this-project-introduces-a-general-purpose-mri-foundation-model-capable-of-handling-diverse-mri-sequences-and-anatomical-regions-laying-the-groundwork-for-improved-downstream-tasks-across-medical-imaging-applications-read-the-paper-on-arxiv-thank-you-to-all-collaborators-for-making-this-happen",
          title: '🧠 Excited to share our latest work “MRI-CORE: A Foundation Model for Magnetic...',
          description: "",
          section: "News",},{id: "news-excited-to-share-that-the-paper-i-contributed-as-co-author-samora-enhancing-sam-through-hierarchical-self-supervised-pre-training-for-medical-images-has-been-accepted-to-iccv-2025-in-this-work-we-propose-samora-a-novel-framework-that-boosts-the-performance-of-the-segment-anything-model-sam-on-medical-images-through-a-hierarchical-self-supervised-pre-training-strategy-our-approach-brings-significant-improvements-to-medical-segmentation-tasks-where-labeled-data-is-scarce-thank-you-to-all-co-authors-and-collaborators-for-making-this-possible",
          title: '🎉 Excited to share that the paper I contributed as co-author “SAMora: Enhancing...',
          description: "",
          section: "News",},{id: "news-excited-to-share-that-our-paper-breast-density-in-mri-an-ai-based-quantification-and-relationship-to-assessment-in-mammography-has-been-accepted-for-publication-in-npj-breast-cancer-in-this-study-we-developed-an-ai-driven-pipeline-to-quantify-breast-density-directly-from-mri-scans-and-explored-how-these-mri-derived-metrics-relate-to-traditional-density-assessments-from-mammography-our-work-provides-new-insights-into-leveraging-mri-for-more-comprehensive-breast-density-evaluation-huge-thanks-to-all-co-authors-and-collaborators-looking-forward-to-seeing-this-work-published-soon",
          title: '🩺 Excited to share that our paper “Breast density in MRI: an AI-based...',
          description: "",
          section: "News",},{id: "news-thrilled-to-share-that-two-of-our-papers-on-breast-mri-have-been-accepted-to-the-deep-breath-workshop-at-miccai-2025-the-first-paper-presents-the-most-comprehensive-breast-mri-segmentation-dataset-to-date-covering-a-wide-range-of-anatomical-structures-we-hope-this-effort-can-lay-the-foundation-for-future-research-in-breast-composition-analysis-risk-stratification-and-ai-driven-screening-tools-the-second-paper-focuses-on-generalizable-breast-mri-registration-addressing-the-challenge-of-aligning-highly-deformable-anatomy-across-patients-and-imaging-sessions-we-demonstrate-the-power-of-foundation-model-features-and-training-free-registration-strategies-to-enable-robust-alignment-without-manual-annotation-we-believe-these-works-together-push-toward-more-generalizable-scalable-and-interpretable-tools-for-breast-mri-analysis-stay-tuned-datasets-code-and-more-resources-will-be-released-soon-big-thanks-to-the-deep-breath-organizers-and-all-our-co-authors-and-collaborators",
          title: '🎉 Thrilled to share that two of our papers on breast MRI have...',
          description: "",
          section: "News",},{id: "news-our-team-tied-for-second-place-in-the-mama-synth-challenge-at-miccai-2026-our-paper-when-regression-beats-generation-was-selected-for-an-oral-presentation",
          title: 'Our team tied for second place in the MAMA-SYNTH Challenge at MICCAI 2026....',
          description: "",
          section: "News",},{id: "news-our-patient-place-prior-preprint-introduces-an-audit-of-patient-specific-forecasts-and-applies-it-to-longitudinal-breast-mri",
          title: 'Our Patient, Place, Prior preprint introduces an audit of patient-specific forecasts and applies...',
          description: "",
          section: "News",},{id: "news-our-medadaptagent-preprint-and-code-are-available",
          title: 'Our MedAdaptAgent preprint and code are available.',
          description: "",
          section: "News",},{id: "news-medadaptagent-received-best-poster-at-the-ucsf-imaging-research-symposium",
          title: 'MedAdaptAgent received Best Poster at the UCSF Imaging Research Symposium.',
          description: "",
          section: "News",},{id: "news-we-had-three-posters-at-neurips-2026-workshops-medadaptagent-and-cohortflow-at-genai4health-and-patient-place-prior-at-physunderstand",
          title: 'We had three posters at NeurIPS 2026 workshops — MedAdaptAgent and CohortFlow at...',
          description: "",
          section: "News",},{id: "news-two-papers-accepted-at-iclr-2027-radthinking-studies-longitudinal-reasoning-in-radiology-and-our-fisher-information-paper-examines-how-priors-influence-estimates-in-inverse-problems",
          title: 'Two papers accepted at ICLR 2027! RadThinking studies longitudinal reasoning in radiology, and...',
          description: "",
          section: "News",},{id: "projects-foundation-models-for-medical-imaging",
          title: 'Foundation Models for Medical Imaging',
          description: "Building and fine-tuning vision foundation models for clinical imaging tasks.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project.html";
            },},{id: "projects-techniques-for-medical-imaging-analysis",
          title: 'Techniques for Medical Imaging Analysis',
          description: "Efficient, adaptable deep learning tools for robust image analysis.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project.html";
            },},{id: "projects-body-composition-for-clinical-insight",
          title: 'Body Composition for Clinical Insight',
          description: "Using muscle, fat, and bone metrics to understand health risks.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project.html";
            },},{id: "projects-broader-clinical-ai-applications",
          title: 'Broader Clinical AI Applications',
          description: "Generalizable tools for tumor detection, biomarker extraction, and diagnosis.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project.html";
            },},{id: "projects-cohortflow",
          title: 'CohortFlow',
          description: "Updating clinical cohorts as researchers refine their eligibility criteria.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/cohortflow.html";
            },},{id: "projects-fisher-information-and-prior-sensitivity",
          title: 'Fisher information and prior sensitivity',
          description: "Studying when Fisher information fails to predict how strongly prior assumptions affect an estimate.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/fisher.html";
            },},{id: "projects-patient-place-prior-and-cancer-jepa",
          title: 'Patient, Place, Prior and Cancer JEPA',
          description: "Auditing patient-specific forecasts of breast MRI during treatment.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/longitudinal-imaging.html";
            },},{id: "projects-medadaptagent",
          title: 'MedAdaptAgent',
          description: "Adapting pretrained medical imaging models to new hospitals.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/medadaptagent.html";
            },},{id: "projects-radthinking",
          title: 'RadThinking',
          description: "Teaching vision-language models to read abdominal CT scans using the approach radiologists learn.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/radthinking.html";
            },},{id: "projects-when-regression-beats-generation",
          title: 'When Regression Beats Generation',
          description: "Comparing regression and generation for virtual contrast-enhanced breast MRI. Our team tied for second at MAMA-SYNTH.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/virtual-breast-mri.html";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%68%61%6E%78%75%65.%67%75@%75%63%73%66.%65%64%75", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/Guhanxue", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/hanxue-gu-24882a22a", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=aGjCpQUAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];

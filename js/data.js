/* =============================================================================
   SITE CONTENT — single source of truth
   -----------------------------------------------------------------------------
   Edit this file to update the website. Every candidate design reads from the
   same structure, so adding a publication, news item, talk, or award is just a
   matter of adding one entry to the relevant array below.

   Author names in publication/presentation lists use "Kang J." style; any
   author that reads "Kang J." (with or without a dagger for equal contribution)
   is automatically bold-highlighted as you.
============================================================================= */
window.SITE = {
  // ---- Identity -------------------------------------------------------------
  name: "Jacob (Taeyun) Kang",
  nameSecondary: "",
  role: "Ph.D. Student in Bioengineering",
  affiliation: "University of Maryland, College Park",
  department: "Fischell Department of Bioengineering",
  location: "College Park, Maryland, USA",
  lab: { name: "INSPIRE Lab", url: "https://www.inspirelab.site" },
  advisor: { name: "Prof. Nan Xu", url: "https://www.inspirelab.site/members/nan-xu.html" },

  email: "jkang115@umd.edu",
  cv: "assets/cv-jacob-kang.pdf",
  portrait: "assets/portrait.jpg",
  portraitSquare: "assets/portrait-square.jpg",

  links: {
    scholar: "https://scholar.google.com/citations?user=opKB0pYAAAAJ",
    github: "https://github.com/mdsnpr",
    linkedin: "https://www.linkedin.com/in/jacob-kang-339029250",
    orcid: "https://orcid.org/0009-0002-6581-9829",
  },

  // ---- Hero / About ---------------------------------------------------------
  tagline:
    "I build computational methods to uncover the brain’s latent, nonstationary dynamics — across modalities and species.",

  interests: [
    "Computational Neuroscience",
    "Generative AI",
    "World Model",
    "Brain-Emotion Dynamics",
    "Affective Computing",
    "Neuroimaging",
    "Electrophysiology",
    "Nonstationary Dynamics",
  ],

  bio: [
    "I am a Ph.D. student in the Fischell Department of Bioengineering at the University of Maryland, College Park, advised by <a href='https://www.inspirelab.site/members/nan-xu.html' target='_blank' rel='noopener'>Prof. Nan Xu</a> in the <a href='https://www.inspirelab.site' target='_blank' rel='noopener'>INSPIRE Lab</a>. I earned my B.S. in Computer Science and Mathematics (Statistics) at the University of Maryland. My research lies at the intersection of affective neuroscience, computational neuroscience, and machine learning.",
    "My current research focuses on neural world modeling of brain–emotion dynamics and brain-state dynamics across modalities and species. I study generative models of neural dynamics and use hidden Markov models to investigate recurring brain states and neural–hemodynamic coupling in human EEG-fMRI and mouse calcium-fMRI.",
    "During my undergraduate years at Maryland I was mentored by <a href='https://scholar.google.com/citations?user=hBKWbpsAAAAJ&hl=en' target='_blank' rel='noopener'>Prof. James A. Yorke</a>, whose guidance on research and academic life has shaped the way I think. I also collaborate with Dr. Jonghyeon Seo on EEG-based dementia classification using dynamic mode decomposition, where we developed clustered pattern projection to improve reliability.",
  ],

  // ---- Quick stats (used by the interactive design) -------------------------
  stats: [
    { value: 3, label: "Peer-reviewed articles" },
    { value: 4, label: "Talks &amp; posters" },
    { value: 3.91, label: "Undergraduate GPA", decimals: 2 },
  ],

  // ---- Research themes ------------------------------------------------------
  research: [
    {
      title: "Neural World Modeling of Brain–Emotion Dynamics",
      bullets: ["Generative models of neural dynamics", "Brain–emotion dynamics over time"],
      tags: ["Neural World Models", "Brain–Emotion Dynamics", "Generative Modeling"],
    },
    {
      title: "Brain-State Dynamics Across Modalities & Species",
      bullets: ["Hidden Markov models of human EEG-fMRI and mouse calcium-fMRI", "Recurring brain states and neural-hemodynamic coupling"],
      tags: ["Simultaneous EEG-fMRI", "Hidden Markov Models", "Human and Mouse Brain States"],
    },
    {
      title: "Brain Forecasting and Symptom Prediction",
      bullets: ["Brain forecasting from rehabilitation video", "Symptom prediction in post-concussive vestibular dysfunction"],
      tags: ["Brain Forecasting", "Rehabilitation", "Machine Learning"],
       figure: { src: "assets/forecast-figure2.png", alt: "Brain forecasting and symptom prediction architecture", href: "https://doi.org/10.64898/2026.12.11.26370283", caption: "Zhao et al., Figure 2 (CC BY 4.0)" },
    },
    {
      title: "Data-Driven Brain Effective Connectivity",
      bullets: ["Distribution-aware channel capacity for effective connectivity", "Signal filtering to isolate causally informative components"],
      tags: ["Effective Connectivity", "Information Theory", "Signal Filtering"],
       figure: { src: "assets/jian-figure1.png", alt: "Distribution-aware channel-capacity framework for effective connectivity", href: "https://arxiv.org/abs/2609.32774", caption: "Jian et al., Figure 1" },
    },
  ],

  // ---- Publications ---------------------------------------------------------
  // note: shown as a small pill. selected: featured on the home page.
  publications: {
    peerReviewed: [
      {
        authors: ["Kang H.†", "Kang J.†", "Zeki M.", "Seo J."],
        title:
          "Clustered pattern projection for EEG dementia classification: evaluating the reliability of disorder patterns",
        venue: "Frontiers in Neuroscience",
        year: 2026,
        note: "Co-first author",
        selected: true,
        links: { Paper: "https://doi.org/10.3389/fnins.2026.1871265" },
      },
      {
        authors: ["Seo J.", "Kang H.", "Kang J.", "Zreikat A. I."],
        title:
          "Dynamic mode decomposition–based clustered pattern projection for reliable Alzheimer’s disease detection from EEG",
        venue: "Diagnostics",
        year: 2026,
        note: "doi:10.3390/diagnostics16040530",
        links: {
          Paper: "https://www.mdpi.com/2075-4418/16/4/530",
          Code: "https://www.mathworks.com/matlabcentral/fileexchange/183208-dmd-cpp",
        },
      },
      {
        authors: ["Kang J.", "Kang H.", "Seo J."],
        title:
          "CNN-based framework for Alzheimer’s disease detection from EEG via dynamic mode decomposition",
        venue: "Frontiers in Neuroinformatics",
        year: 2025,
        note: "First author",
        selected: true,
        links: {
          Paper:
            "https://www.frontiersin.org/journals/neuroinformatics/articles/10.3389/fninf.2025.1706099/full",
        },
      },
    ],
    inRevision: [
      { authors: ["Jian J.", "Kang J.", "Hood J.", "Li B.", "Multezem N.", "Mandino F.", "Lake E.", "Xu N."], title: "Channel capacity for time-resolved effective connectivity in functional neuroimaging", venue: "Imaging Neuroscience", year: 2026, note: "In revision", links: { Preprint: "https://doi.org/10.64898/2026.03.28.714906" } },
    ],
    underReview: [
     { authors: ["Zhao J.", "Kang J.", "Ahluwalia V.", "Allen J.", "Xu N."], title: "From Brain Forecasts to Symptom Prediction: A Case Study in Video-Based Rehabilitation for Post-Concussive Vestibular Dysfunction", venue: "Medical Imaging with Deep Learning (MIDL)", year: 2027, note: "Under review", links: { Preprint: "https://doi.org/10.64898/2026.12.11.26370283" } },
     { authors: ["Zhao J.", "Kang J.", "Kurniawan C.", "Simberg D.", "Xu N."], title: "When model complexity matters in cross-subject naturalistic fMRI prediction", venue: "International Conference on Learning Representations (ICLR)", year: 2027, note: "Under review", links: { Preprint: "https://doi.org/10.48550/arXiv.2611.04041" } },
     { authors: ["Jian J.", "Kang J.", "Multezem N.", "Li B.", "Xu N."], title: "Beyond Gaussian assumptions: distribution-aware channel capacity for effective connectivity", venue: "International Conference on Learning Representations (ICLR)", year: 2027, note: "Under review", links: { Preprint: "https://doi.org/10.48550/arXiv.2609.32774" } },
     { authors: ["Zhao J.", "Simberg D.", "Kang J.", "Kurniawan C.", "Xu N."], title: "Large Distant Gradients Need Not Be Reliable: reliability-weighted credit assignment for long-horizon autoregressive forecasting", venue: "International Conference on Learning Representations (ICLR)", year: 2027, note: "Under review", links: { Preprint: "https://doi.org/10.48550/arXiv.2609.12890" } },
     { authors: ["Seo J.", "Kang J.*", "Zeki M.", "Kang H."], title: "Grouping Resting-State EEG Spectra in CLN3 Disease using Clustered Pattern Projection", venue: "Journal of Neural Transmission", year: 2027, note: "Under review · Corresponding author", links: {} },
    ],
    preprints: [
      { authors: ["Kang J.", "Seo J."], title: "Detecting high-frequency brain disorder signals using dynamic mode decomposition from EEG", venue: "arXiv", year: 2026, links: { Preprint: "https://doi.org/10.48550/arXiv.2608.02804" } },
    ],
    inPreparation: [
     { authors: ["Hoheisel L.†", "Kang J.†", "Sathiyamoorthy A.", "Mandino F.", "Bernat E.", "Lake E.", "Xu N."], title: "Selective neural-BOLD state correspondence following head motion: links to vigilance and quasi-periodic patterns", venue: "In preparation for Nature Communications", year: 2027, note: "Co-first author", links: {} },
     { authors: ["Zhao J.", "Kang J.", "Kurniawan C.", "Simberg D.", "Xu N."], title: "When Model Complexity Matters in Naturalistic fMRI: The Roles of Brain History, Stimulus Information, and Hemodynamics", venue: "In preparation for Imaging Neuroscience", year: 2027, links: {} },
    ],
  },

  // ---- Presentations --------------------------------------------------------
  presentations: [
    {
      authors: ["Kang J.", "Hoheisel L.", "Sathiyamoorthy A.", "Mandino F.", "Bernat E.", "Lake E.", "Xu N."],
      title:
        "A reproducible neural–BOLD state motif links brain-state dynamics across modalities and species",
      venue: "BRAIN Initiative Meeting",
      year: 2026,
      note: "Accepted",
    },
    {
      authors: ["Hoheisel L.", "Kang J.", "Sathiyamoorthy A.", "Mandino F.", "Bernat E.", "Lake E.", "Xu N."],
      title:
        "Selective neural–BOLD state correspondence reveals a conserved brain-state motif across modalities and species",
      venue: "Society for Neuroscience (SfN)",
      year: 2026,
      note: "Submitted",
    },
    {
      authors: ["Hoheisel L.", "Kang J.", "Sathiyamoorthy A.", "Bernat E.", "Xu N."],
      title: "Brain states in simultaneous EEG–fMRI",
      venue: "Organization for Human Brain Mapping (OHBM)",
      year: 2026,
      note: "Poster",
    },
    {
      authors: ["Kang J.", "Hoheisel L.", "Xu N."],
      title:
        "Temporal coupling of neural and BOLD dynamic states from simultaneous resting-state EEG–fMRI",
      venue: "JHU–UMD Mid-Atlantic Research Day / UMD Undergraduate Research Day",
      year: 2026,
      note: "Poster",
    },
    {
      authors: ["Kang J.", "Zhang K.", "Weitz J."],
      title: "Modeling the dynamics of breakthrough infections and vaccination stagnation",
      venue: "UMD Undergraduate Research Day",
      year: 2026,
      note: "Poster",
    },
  ],

  // ---- News -----------------------------------------------------------------
  news: [
    { date: "2026", html: "Awarded a Dean's Fellowship at the University of Maryland." },
      {
      date: "2026-08-13",
      html:
        "Presenting our neural–BOLD state-motif work at the <strong>BRAIN Initiative Meeting 2026</strong>.",
    },
    {
      date: "2026-08-10",
      html:
        "Beginning my Ph.D. in the Fischell Department of Bioengineering at the University of Maryland, advised by Prof. Nan Xu.",
    },
    {
      date: "2026-07-30",
      html:
        "Our paper on clustered pattern projection for EEG dementia classification was <strong>accepted at Frontiers in Neuroscience</strong>.",
    },
     { date: "2026-06", html: "Started as a Faculty Assistant in the Fischell Department of Bioengineering at the University of Maryland." },
     {
      date: "2026-02-10",
      html:
        "New paper on DMD-based clustered pattern projection published in <strong>Diagnostics</strong>. <a href='https://www.mdpi.com/2075-4418/16/4/530' target='_blank' rel='noopener'>Read more &raquo;</a>",
    },
    {
      date: "2025-11-19",
      html:
        "My first first-author paper published in <strong>Frontiers in Neuroinformatics</strong>. <a href='https://www.frontiersin.org/journals/neuroinformatics/articles/10.3389/fninf.2025.1706099/full' target='_blank' rel='noopener'>Read more &raquo;</a>",
    },
  ],

  // ---- Education ------------------------------------------------------------
  education: [
    {
      school: "University of Maryland, College Park",
      degree: "Ph.D. in Bioengineering",
      details: "Fischell Department of Bioengineering · Research advisor: Nan Xu · Academic advisor: James A. Yorke · Collaborators: Luiz Pessoa and Harish Babu",
      detail: "Research advisor: Nan Xu · Academic advisor: James A. Yorke · Collaborators: Luiz Pessoa and Harish Babu",
      date: "Aug 2026 – Present",
      logo: "assets/umd.svg",
    },
    {
      school: "University of Maryland, College Park",
      degree: "B.S. in Computer Science & Mathematics (Statistics)",
      details: "GPA 3.91/4.00 · Cum Laude · Research advisors: Nan Xu and Joshua S. Weitz · Academic advisor: James A. Yorke",
       detail: "GPA 3.91/4.00",
      date: "Jan 2024 – May 2026",
      logo: "assets/umd.svg",
    },
    {
      school: "Pennsylvania State University, University Park",
      degree: "Computational Data Science",
      detail: "GPA 3.91/4.00",
      date: "Aug 2022 – Dec 2023",
      logo: "assets/psu.png",
    },
  ],

  // ---- Research experience --------------------------------------------------
  experience: [
    {
      role: "Graduate Research Assistant | Undergraduate Researcher",
      org: "INSPIRE Lab, University of Maryland",
      date: "Nov 2025 – Present",
      mentors: "Prof. Nan Xu",
      points: [
        "Discovered a transient cross-frequency neural-state co-expression pattern that reliably co-occurs with a single BOLD state and shows strong negative engagement of the default-mode and frontoparietal networks (validated with a circular-shift permutation test).",
        "Reproduced the pattern across two independent human EEG–fMRI datasets and Ca<sup>2+</sup>–fMRI in mice — evidence for a conserved motif across modalities and species.",
        "Built a Hidden Markov Model brain-state framework spanning neural, cellular, and hemodynamic signals to support biomarker studies in disorders involving frontoparietal dysfunction.",
        "Co-authored studies on channel-capacity-based effective connectivity, cross-subject fMRI prediction, and reliable gradients for long-horizon forecasting.",
      ],
      links: { Lab: "https://www.inspirelab.site" },
    },
    { role: "Graduate Rotational Student | Observer", org: "Neurosurgery, University of Maryland Medical Center", date: "Nov 2026 – Dec 2026", mentors: "Dr. Harish Babu", points: ["Initiated a collaboration on a movie-viewing study of intracranial EEG and behavior.", "Observed focused ultrasound, brain tumor resection, and deep brain stimulation procedures."], links: {} },
    { role: "Graduate Rotational Student", org: "Laboratory of Cognition and Emotion, University of Maryland", date: "Sep 2026 – Nov 2026", mentors: "Dr. Luiz Pessoa", points: ["Initiated a collaboration on decoding emotion during movie viewing.", "Decoded continuous emotion ratings from state sequences and latent trajectories of a switching linear dynamical system."], links: {} },
    {
      role: "REU Student & Undergraduate Researcher",
      org: "Weitz Group, University of Maryland",
      date: "Jun 2025 – Jun 2026",
      mentors: "Prof. Joshua Weitz",
      points: [
        "Developed an SIRV epidemic model with both deterministic and stochastic simulations to evaluate vaccination strategies across the parameter space of R<sub>0</sub> and vaccination rate.",
        "Identified critical vaccination thresholds and coverage strategies that maximize epidemic control while minimizing resource use; presented at the UMD Summer REU Poster Session.",
        "Extended the model with vaccine-failure rates, revealing a counterintuitive threshold: below a critical failure rate, peak breakthrough infections occur at intermediate — not maximal — vaccination coverage.",
      ],
      links: { Code: "https://github.com/mdsnpr/Epidemiology_UMD" },
    },
    {
      role: "Lead Researcher",
      org: "Independent Research",
      date: "May 2025 – Jul 2026",
      mentors: "Dr. Jonghyeon Seo",
      points: [
        "Built an Alzheimer’s classification framework from EEG (63 subjects) combining Dynamic Mode Decomposition with a sequential 3D CNN, reaching 74.23% Leave-One-Subject-Out accuracy — beating a recent baseline (62.50%) and FFT-based methods (70.56%).",
        "Used a stacked shortened-window input (2 s × 12) to preserve nonstationary dynamics emphasized in eyes-open EEG.",
        "Identified the delta band as a confounder; excluding it improved accuracy by 1.27% (p < 0.05, paired t-test). Extended the work with clustered pattern projection, yielding two first-author and one co-author publication.",
      ],
      links: { Code: "https://github.com/mdsnpr/AlzDetect_EEG_DMD" },
    },
  ],

  // ---- Teaching & appointments ----------------------------------------------
  teaching: [
    { role: "Supervisor", org: "Nebula Research Data Fellowship, University of Maryland", date: "Sep 2026 – Present" },
    { role: "Faculty Assistant", org: "INSPIRE Lab, University of Maryland", date: "Jun 2026 – Present" },
    { role: "Grader — MATH 246: Differential Equations", org: "University of Maryland", date: "Sep 2025 – Dec 2025" },
    { role: "Learning Assistant — DS 200: Introduction to Data Science", org: "Pennsylvania State University", date: "Aug 2023 – Dec 2023" },
  ],

  // ---- Mentoring ------------------------------------------------------------
  mentoring: [
    {
      name: "Gracelyn Arunachalam",
      detail: "Computer Engineering, University of Maryland · Nebula Research Data Fellow",
      date: "Sep 2026 – Present",
    },
    {
      name: "Vishal Senthilkumar",
      detail:
        "Computer Science, University of Maryland",
      date: "May 2026 – Present",
    },
  ],
  service: [{ role: "Paper Reviewer", org: "ACM Transactions on Multimedia Computing, Communications, and Applications (TOMM)", date: "2026–2027", details: "One review in 2026 and one in 2027" }],

  // ---- Awards ---------------------------------------------------------------
  awards: [
    { name: "Dean's Fellowship ($15,000)", org: "University of Maryland", date: "2026" },
    { name: "Nebula Research Data Fellowship, Supervisor ($500)", org: "University of Maryland", date: "2026" },
    { name: "CMNS Scholarship Fund ($3,000)", org: "University of Maryland", date: "2025" },
    { name: "President’s Transfer Scholarship ($10,000)", org: "University of Maryland", date: "2024" },
    { name: "President Walker Award", org: "Pennsylvania State University", date: "2023" },
    { name: "Top Prize, Big Data Utilized Idea Competition", org: "Seoul Metropolitan Office of Education", date: "2021" },
    { name: "Medal & Certificate, Euclid Mathematics Competition", org: "University of Waterloo", date: "2021" },
  ],

  // ---- Skills ---------------------------------------------------------------
  skills: [
    { group: "Programming", items: ["MATLAB", "Python", "R", "SAS"] },
    { group: "Neuroscience Tools", items: ["FreeSurfer", "BrainNetViewer", "fMRIPrep", "Nibabel", "MNE", "NeuroMaps", "TheVirtualBrain"] },
  ],
};

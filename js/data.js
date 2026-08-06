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
  name: "Jacob Kang",
  nameSecondary: "Taeyun Kang",
  role: "Ph.D. Student in Bioengineering",
  roleShort: "Affective · Computational Neuroscience",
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
    "Brain Imaging",
    "Machine Learning",
    "Nonstationary Dynamics",
    "Emotion",
  ],

  bio: [
    "I am an incoming Ph.D. student in the Fischell Department of Bioengineering at the University of Maryland, College Park, advised by <a href='https://www.inspirelab.site/members/nan-xu.html' target='_blank' rel='noopener'>Prof. Nan Xu</a> in the <a href='https://www.inspirelab.site' target='_blank' rel='noopener'>INSPIRE Lab</a>. My research lies at the intersection of affective neuroscience, computational neuroscience, and machine learning.",
    "I am interested in applying computational methods to analyze latent neural representations and nonstationary brain dynamics from multimodal neuroimaging data, including (intracranial) EEG and fMRI. In the long term, I hope to better understand how distributed neural systems encode and regulate affective states by developing AI models that capture the computational principles underlying emotion processing.",
    "During my undergraduate years at Maryland I was mentored by <a href='https://scholar.google.com/citations?user=hBKWbpsAAAAJ&hl=en' target='_blank' rel='noopener'>Prof. James A. Yorke</a>, whose guidance on research and academic life has shaped the way I think. I also collaborate with Dr. Jonghyeon Seo on EEG-based dementia classification using dynamic mode decomposition, where we developed clustered pattern projection to improve reliability.",
  ],

  // ---- Quick stats (used by the interactive design) -------------------------
  stats: [
    { value: 3, label: "Peer-reviewed articles" },
    { value: 4, label: "Talks &amp; posters" },
    { value: 2, label: "Species studied (human, mouse)" },
    { value: 3.91, label: "Undergraduate GPA", decimals: 2 },
  ],

  // ---- Research themes ------------------------------------------------------
  research: [
    {
      title: "Brain-State Dynamics Across Modalities & Species",
      blurb:
        "Using Hidden Markov Model–based analysis of simultaneous EEG–fMRI in humans and Ca<sup>2+</sup>–fMRI in mice, I identify recurring, nonstationary brain states and map how neural and hemodynamic dynamics couple in time. This work uncovered a reproducible neural–BOLD state motif with strong negative engagement of the default-mode and frontoparietal networks — conserved across modalities and species.",
      tags: ["Simultaneous EEG–fMRI", "Hidden Markov Models", "Brain States"],
    },
    {
      title: "Interpretable Neural Signatures of Neurodegeneration",
      blurb:
        "I design frameworks that pair Dynamic Mode Decomposition with deep learning to detect Alzheimer’s disease from EEG while preserving the nonstationary structure of the signal. Clustered pattern projection stabilizes these dynamics into an interpretable, confidence-aware representation for more reliable classification.",
      tags: ["EEG", "Dynamic Mode Decomposition", "Machine Learning"],
    },
    {
      title: "Data-Driven Brain Effective Connectivity",
      blurb:
        "I work to make brain effective connectivity (BEC) estimation more reliable from two directions: moving beyond Gaussian assumptions with distribution-aware measures of channel capacity, and distilling the causally informative components of nonstationary EEG through data-driven signal filtering. The goal is connectivity that reflects genuine neuronal interactions rather than artifacts of low-frequency synchronization.",
      tags: ["Effective Connectivity", "Information Theory", "Signal Filtering"],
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
        note: "Accepted · Co-first author",
        selected: true,
        links: {},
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
        abstract:
          "A CNN framework that applies Dynamic Mode Decomposition to segment eyes-open EEG into short temporal windows and uses a 3D CNN to capture spatio-temporal-spectral structure, outperforming conventional short-epoch spectral pipelines and FFT-based features — with the largest gains in Alzheimer’s classification.",
        links: {
          Paper:
            "https://www.frontiersin.org/journals/neuroinformatics/articles/10.3389/fninf.2025.1706099/full",
        },
      },
    ],
    underReview: [
      {
        authors: ["Jian J.", "Multezem N.", "Li B.", "Kang J.", "Xu N."],
        title:
          "Beyond Gaussian assumptions: distribution-aware channel capacity for brain effective connectivity",
        venue: "NeurIPS",
        year: 2026,
        note: "Under review",
        links: {},
      },
    ],
    inPreparation: [
      {
        authors: [
          "Hoheisel L.†",
          "Kang J.†",
          "Sathiyamoorthy A.",
          "Mandino F.",
          "Bernat E.",
          "Lake E.",
          "Xu N.",
        ],
        title:
          "A conserved neural–BOLD brain state reveals glia-associated neurovascular coupling",
        venue: "In preparation for Nature Neuroscience",
        year: 2026,
        note: "Co-first author",
        links: {},
      },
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
      detail: "Fischell Department of Bioengineering · Advised by Prof. Nan Xu",
      date: "Aug 2026 – Present",
      logo: "assets/umd.svg",
    },
    {
      school: "University of Maryland, College Park",
      degree: "B.S. in Computer Science & Mathematics (Statistics)",
      detail: "GPA 3.91/4.00 · Cum Laude · Academic mentor: Prof. James A. Yorke",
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
      role: "Undergraduate Researcher",
      org: "INSPIRE Lab, University of Maryland",
      date: "Nov 2025 – May 2026",
      mentors: "Prof. Nan Xu · Linnea Hoheisel",
      points: [
        "Discovered a transient cross-frequency neural-state co-expression pattern that reliably co-occurs with a single BOLD state and shows strong negative engagement of the default-mode and frontoparietal networks (validated with a circular-shift permutation test).",
        "Reproduced the pattern across two independent human EEG–fMRI datasets and Ca<sup>2+</sup>–fMRI in mice — evidence for a conserved motif across modalities and species.",
        "Built a Hidden Markov Model brain-state framework spanning neural, cellular, and hemodynamic signals to support biomarker studies in disorders involving frontoparietal dysfunction.",
      ],
      links: { Lab: "https://www.inspirelab.site" },
    },
    {
      role: "REU Student & Undergraduate Researcher",
      org: "Weitz Group, University of Maryland",
      date: "Jun 2025 – Jun 2026",
      mentors: "Prof. Joshua Weitz · Kejia Zhang",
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
        "Computer Science, University of Maryland · Quasi-periodic spatiotemporal patterns in infant fMRI (prenatal opioid exposure)",
      date: "May 2026 – Present",
    },
  ],

  // ---- Awards ---------------------------------------------------------------
  awards: [
    { name: "CMNS Scholarship Fund ($3,000)", org: "University of Maryland", date: "2025" },
    { name: "President’s Transfer Scholarship ($10,000)", org: "University of Maryland", date: "2024" },
    { name: "President Walker Award", org: "Pennsylvania State University", date: "2023" },
    { name: "Top Prize, Big Data Utilized Idea Competition", org: "Seoul Metropolitan Office of Education", date: "2021" },
    { name: "Medal & Certificate, Euclid Mathematics Competition", org: "University of Waterloo", date: "2021" },
  ],

  // ---- Skills ---------------------------------------------------------------
  skills: [
    { group: "Programming", items: ["MATLAB", "Python", "R", "SAS"] },
    {
      group: "Computational Methods",
      items: [
        "Hidden Markov Models",
        "Dynamic Mode Decomposition",
        "Machine Learning",
        "Time-Series Analysis",
        "Mathematical & Statistical Modeling",
      ],
    },
  ],
};

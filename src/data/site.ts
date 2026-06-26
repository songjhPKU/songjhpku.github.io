export type InlineSegment = {
  text?: string;
  href?: string;
  strong?: boolean;
  sup?: boolean;
  break?: boolean;
};

export type ActionLink = {
  label: string;
  href: string;
};

export type WorkItem = {
  slug: string;
  title: string;
  authors: InlineSegment[];
  cover: string;
  statusImage: string;
  statusAlt: string;
  actions: ActionLink[];
  slides: string[];
  description: string;
  detailActions: ActionLink[];
};

export type AboutSlide = {
  title: string;
  image: string;
};

const asset = (name: string) => `/assets/${name}`;

export const nav = {
  cv: "https://drive.google.com/file/d/1z04SSJM2l4JDuSqAWvvj_lRVwD-FWxwG/view?usp=sharing",
  email: "mailto:songjh@stu.pku.edu.cn?subject=Collaborate%20Opportunity",
};

export const home = {
  title: "Hi, I'm Jiahe Song!",
  profileImage: asset("profile.jpg"),
  profileAlt: "He is finding awesome photos",
  cv: "https://drive.google.com/file/d/1CvOKDDUoFrx3-U0eoPxVNNOD5HfvEFkQ/view?usp=drive_link",
  intro: [
    { text: "I am a master's student at " },
    { text: "Peking University", href: "https://english.pku.edu.cn" },
    { text: ", focusing on " },
    { text: "NLP", strong: true },
    { text: " and " },
    { text: "LLM", strong: true },
    { text: " research under Prof. " },
    { text: "Junfeng Zhao", href: "https://cs.pku.edu.cn/info/1160/1835.htm" },
    { text: " and Prof. " },
    { text: "Yasha Wang", href: "https://faculty.pku.edu.cn/wangyasha/en/index.htm" },
    { text: " at " },
    {
      text: "Key Laboratory of High Confidence Software Technologies",
      href: "https://hcst.pku.edu.cn/index.htm",
    },
    { text: ". At the same time, I'm having an research internship at " },
    { text: "OpenData Lab", href: "https://opendatalab.com/" },
    { text: " in " },
    { text: "Shanghai AI Lab.", href: "https://www.shlab.org.cn/" },
    { text: " Before this, I was an undergraduate of " },
    {
      text: "Shanghaitech University ",
      href: "https://www.shanghaitech.edu.cn/eng/",
    },
    { text: "supervised by Prof. " },
    { text: "Lu Sun", href: "https://sist.shanghaitech.edu.cn/sunlu1_en/main.htm" },
    { text: " at " },
    { text: "PRML Lab", href: "https://lusun912.github.io/member/" },
    { text: "." },
    { break: true },
    { text: "My research interests are " },
    { text: "NLP", strong: true },
    {
      text: ", Large Language Model (Multi-modal & Model Merging recently), Information Extraction, Knowledge Graph, Software Engineering.",
    },
    {
      text: " I'm looking for Ph.D. opportunity in 25Fall and beyond and eager to collaborate",
      strong: true,
    },
    { text: "--feel free to reach out via " },
    {
      text: "email",
      href: "mailto:songjh@stu.pku.edu.cn?subject=Collaboration%20Opportunity",
    },
    { text: "!" },
  ] satisfies InlineSegment[],
};

export const works: WorkItem[] = [
  {
    slug: "itake",
    title:
      "ITAKE: Interactive Unstructured Text Annotation and Knowledge Extraction System with LLMs and ModelOps",
    authors: [
      { text: "Jiahe Song", strong: true },
      { text: ", Hongxin Ding, Zhiyuan Wang, Yongxin Xu, Yasha Wang, Junfeng Zhao" },
    ],
    cover: asset("itake-poster.png"),
    statusImage: asset("logo-acl.png"),
    statusAlt: "ACL logo",
    actions: [
      {
        label: "Paper",
        href: "https://drive.google.com/file/d/1Hh_n7XY5KMOJCbz6PqrxojabT3CP4yAr/view?usp=drive_link",
      },
      {
        label: "Poster",
        href: "https://drive.google.com/file/d/1Tp1Pa2UlNzELWO6hbS3nNn8mW95N_B1p/view?usp=drive_link",
      },
      {
        label: "Demo Video",
        href: "https://drive.google.com/file/d/1FQHxoro-7x5k-H1i4lmJWzJWTlhJa0Sn/view?usp=drive_link",
      },
    ],
    slides: [
      asset("itake-s1.png"),
      asset("itake-s2.png"),
      asset("itake-s3.png"),
      asset("itake-s4.png"),
      asset("itake-s5.png"),
      asset("itake-s6.png"),
    ],
    description:
      "Extracting structured knowledge from unstructured text data has a wide range of application prospects, and a pervasive trend is to develop text annotation tools to help extraction. However, they often encounter issues such as single scenario usage, lack of effective human-machine collaboration, insufficient model supervision, and suboptimal utilization of Large Language Models (LLMs). We introduces an interactive unstructured text annotation and knowledge extraction system that synergistically integrates LLMs and ModelOps to alleviate these issues. The system leverages LLMs for enhanced performance in low-resource contexts, employs a ModelOps platform to monitor models throughout their lifecycle, and amalgamates interactive annotation methods with online machine learning and active learning.",
    detailActions: [
      {
        label: "Paper",
        href: "https://drive.google.com/file/d/1Hh_n7XY5KMOJCbz6PqrxojabT3CP4yAr/view?usp=drive_link",
      },
      {
        label: "Poster",
        href: "https://drive.google.com/file/d/1Tp1Pa2UlNzELWO6hbS3nNn8mW95N_B1p/view?usp=drive_link",
      },
      {
        label: "Demo Video",
        href: "https://drive.google.com/file/d/1FQHxoro-7x5k-H1i4lmJWzJWTlhJa0Sn/view?usp=drive_link",
      },
      {
        label: "ITAKE Website(Contact me for VPN)",
        href: "http://text.askgraph.site",
      },
    ],
  },
  {
    slug: "mllme-ner",
    title: "MLLME-NER: Named Entity Recognition via Efficient Multi-LLM Ensemble Learning",
    authors: [
      { text: "Jiahe Song", strong: true },
      { text: ", Yuzhen Xiao, Zhiyuan Wang, Junfeng Zhao, Yasha Wang" },
    ],
    cover: asset("mllme-architecture.png"),
    statusImage: asset("status-in-progress.png"),
    statusAlt: "In progress",
    actions: [],
    slides: [
      asset("mllme-s1.png"),
      asset("mllme-diff-stage.png"),
      asset("mllme-prompt-flow.png"),
      asset("mllme-exp.png"),
    ],
    description:
      "Recently, Large Language Models (LLMs) have shown remarkable performance on NER tasks due to its excellent capability of generalization and language understanding. However, real-world texts encounter challenges such as multi-source, lack of labeling, fine-grained recognition, which is a low-resource situation and different from experimental scenarios. These problems limits the training of traditional NER models and the fine-tuning of LLMs, where zero-shot reasoning ability makes LLMs handle them feasibly through prompting engineering. Current NER work with LLMs typically rely on a single LLM, while open-source LLMs exhibit diverse strengths and weaknesses due to variations in data, architectures, and hyper-parameters, making them complementary to each other. Therefore, we propose MLLME-NER, an ensemble learning framework designed to utilize the strengths of each LLM and eliminate the weaknesses caused by training corpus, architectures and so on. This framework consists of two following stages. Stage 1: Recall-Oriented stage. In this stage, we use multiple LLMs to self-annotate unlabeled texts separately and use the above results to re-annotate with In Context Learning (ICL) prompting skills. Besides, we build a vocabulary dict with re-annotated results after removing noise and use this dict to recheck each sentence. Stage 2: Precision-Oriented stage. We use LLM which has largest parameters to self-verify result of each sentence to improve precision.",
    detailActions: [],
  },
  {
    slug: "pm4bench",
    title: "PM4Bench: A Parallel Multilingual Multi-Modal Multi-task Benchmark for Large Vision Language Model",
    authors: [
      { text: "Junyuan Gao*" },
      { text: ", Jiahe Song*", strong: true },
      {
        text: ", Jiang Wu*, Runchuan Zhu, Guanlin Shen, Shasha Wang, Xingjian Wei, Haote Yang, Songyang Zhang, Weijia Li, Bin Wang, Dahua Lin, Lijun Wu, Conghui He",
      },
      { text: "†", sup: true },
    ],
    cover: asset("pm4bench-overall.png"),
    statusImage: asset("status-arr.png"),
    statusAlt: "ARR",
    actions: [
      {
        label: "Paper",
        href: "https://drive.google.com/file/d/1RXncNAZ9WAZBPgiSTt6Q_lLjvBMwCxQY/view?usp=sharing",
      },
    ],
    slides: [
      asset("pm4bench-s1.png"),
      asset("pm4bench-s2.png"),
      asset("pm4bench-s3.png"),
      asset("pm4bench-s4.png"),
      asset("pm4bench-s5.png"),
      asset("pm4bench-s6.png"),
    ],
    description:
      'Large Vision-Language Models (LVLMs) have demonstrated remarkable capabilities in various tasks, yet they exhibit significant performance disparities across languages, particularly in multilingual and multimodal scenarios. Existing multilingual benchmarks suffer from limitations including corpus-specific content biases, disjointed multimodal input formats, and a lack of safety evaluation. To address these gaps, we propose PM4Bench, the first Parallel Multilingual Multi-Modal Multi-task Benchmark for LVLMs. PM4Bench features a parallel corpus design across 10 languages, enabling fair and accurate cross-lingual comparisons. It includes a vision setting where text and queries are embedded in images, requiring LVLMs to simultaneously "see," "read," and "think," aligning with real-world applications. Additionally, PM4Bench incorporates safety evaluations, addressing critical oversight in existing multilingual benchmarks. Using PM4Bench, we evaluate 11 mainstream LVLMs, revealing significant cross-linguistic performance disparities, particularly in vision settings, and identifying OCR capability as a key determinant of these imbalances.',
    detailActions: [
      {
        label: "Paper",
        href: "https://drive.google.com/file/d/1RXncNAZ9WAZBPgiSTt6Q_lLjvBMwCxQY/view?usp=sharing",
      },
    ],
  },
  {
    slug: "model-merging",
    title: "Some Model Merging Insights",
    authors: [
      { text: "Jiahe Song*", strong: true },
      { text: ", Xiaotian Han*" },
    ],
    cover: asset("model-merging-s1.png"),
    statusImage: asset("status-in-progress.png"),
    statusAlt: "In progress",
    actions: [],
    slides: [asset("model-merging-s1.png"), asset("model-merging-s2.png")],
    description:
      "Model merging is an efficient empowerment technique in the machine learning community that does not require the collection of raw training data and does not require expensive computation. My recent research focuses on:\n1. Comparing the effects and effectiveness of data mixing training and model merging.\n2. Analyzing the impact of parameters at layer-wise level on LLMs' performance, and whether better model merging can be achieved at the layer-wise level.",
    detailActions: [],
  },
  {
    slug: "wenzhi",
    title: "Wenzhi: a Reliable and Traceable Knowledge QA Platform",
    authors: [{ text: "PKU BigData and Intelligence Lab (My main task is KB Module)" }],
    cover: asset("wenzhi-main.png"),
    statusImage: asset("status-deployed.png"),
    statusAlt: "Deployed",
    actions: [
      {
        label: "Demo Video",
        href: "https://drive.google.com/file/d/17_WEtvJDfaW8DbOEoJ_HLRT0xqjvCO6w/view?usp=drive_link",
      },
      { label: "Website for QA", href: "http://58.215.18.31:8288" },
      {
        label: "Website for KB",
        href: "http://58.215.18.31:8288/knowledge-source-management/knowledge-base",
      },
    ],
    slides: [
      asset("wenzhi-s1.png"),
      asset("wenzhi-s2.png"),
      asset("wenzhi-s3.png"),
      asset("wenzhi-s4.png"),
    ],
    description:
      "Allowing domain experts to upload and update files in various formats to form a knowledge base. Based on user queries, the platform can extract relevant evidence from the knowledge base or call external tools to enhance the capabilities of the LLMs to generate answers (Sorry about that we only have Mandarin Version Demo video, and the English Version Demo&Website is coming soon. If you have any problem during using system, feel free to contact me!)",
    detailActions: [
      {
        label: "Demo Video",
        href: "https://drive.google.com/file/d/17_WEtvJDfaW8DbOEoJ_HLRT0xqjvCO6w/view?usp=drive_link",
      },
      { label: "Website for QA", href: "http://58.215.18.31:8288" },
      {
        label: "Website for Customize Own KB",
        href: "http://58.215.18.31:8288/knowledge-source-management/knowledge-base",
      },
    ],
  },
  {
    slug: "medical-ner",
    title:
      "A Knowledge-enhanced Medical Named Entity Recognition Method that Integrates Pre-trained Language Models",
    authors: [
      { text: "Zhiyuan Wang, Hongxin Ding, " },
      { text: "Jiahe Song", strong: true },
      { text: ", Qiang Zhou, Junfeng Zhao, Yasha Wang" },
    ],
    cover: asset("medical-architecture.png"),
    statusImage: asset("medai-logo.png"),
    statusAlt: "MedAI logo",
    actions: [
      {
        label: "Paper",
        href: "https://www.computer.org/csdl/proceedings-article/medai/2023/587800a289/1U9KrHwSOLC",
      },
    ],
    slides: [
      asset("medical-s1.png"),
      asset("medical-s2.png"),
      asset("medical-s3.png"),
      asset("medical-s4.png"),
      asset("medical-s5.png"),
    ],
    description:
      "Medical Named Entity Recognition (NER) is a critical task in medical text processing that involves identifying and classifying specific entities within medical documents. Accurate and automated recognition of these entities is essential for various downstream applications, including clinical decision support systems, electronic health records and biomedical literature analysis. Medical documents exhibit high variability in terms of language usage, abbreviations, synonyms, misspellings, and typographical errors, so the precise extraction of named entities is challenging. Although large language models (LLMs) have shown good performance in medical knowledge extraction tasks in few-shot settings, their performance is difficult to fully leverage in supervised medical named entity recognition (NER) tasks. This is because NER is a sequence labeling task, while LLMs are more suitable for tasks such as text generation. Furthermore, the structured output of NER tasks leads to a performance loss when LLMs convert it into generative text. Therefore, it is a challenging problem to utilize LLMs to improve the accuracy of medical named entity recognition tasks. On this paper, we propose a method that integrates LLM knowledge to enhance the performance of medical NER models. Firstly, we improve the structure of the LLM model to make it more adaptable to named entity sequence labeling and preserve the structural characteristics of NER tasks. Secondly, we adopt the LoRA fine-tuning method and incorporate Chinese vocabulary information into the model training, making the training process more efficient. Finally, to fully utilize the fine-tuned LLM to enhance the medical NER model, we convert the output of the LLM into a knowledge concentration matrix and inject it into the NER model. We have verify the effectiveness of our new method on the CMeEE dataset. The results demonstrate that our method can efficiently fine-tune the LLM and improve its performance in medical named entity recognition tasks. Moreover, our method can also leverage the prior knowledge of the LLM to enhance the BERT-based medical NER model. In addition, our method demonstrates good generalization and can tackle entity recognition tasks in other domains. We validated the superiority of our approach on the resume-zh dataset.",
    detailActions: [
      {
        label: "Paper",
        href: "https://www.computer.org/csdl/proceedings-article/medai/2023/587800a289/1U9KrHwSOLC",
      },
    ],
  },
];

export const aboutSlides: AboutSlide[] = [
  { title: "NLPer", image: asset("about-acl.jpg") },
  { title: "Football Player", image: asset("about-football.jpg") },
  { title: "Photographer", image: asset("about-photographer.jpg") },
  { title: "Traverller", image: asset("about-travel.jpg") },
];

/** More public repositories (github.com/pantagrima300-spec). Descriptions follow each repo's own README/description. */
export interface Repo {
  name: string;
  url: string;
  desc: string;
  lang: string;
  demo?: string;
}

export const repos: Repo[] = [
  {
    name: "janvaani-ai",
    url: "https://github.com/pantagrima300-spec/janvaani-ai",
    desc: "Public-communication and governance-intelligence platform with role-based access control, a draft–review–publish workflow, retrieval-grounded generation and a hash-chained audit log.",
    lang: "Python",
  },
  {
    name: "AgriSathi-AI",
    url: "https://github.com/pantagrima300-spec/AgriSathi-AI",
    desc: "AI-powered agricultural assistance platform: crop advisory, disease detection, weather and market insights.",
    lang: "Python · TypeScript",
  },
  {
    name: "nexusops-ai",
    url: "https://github.com/pantagrima300-spec/nexusops-ai",
    desc: "Multi-agent enterprise governance concept submitted across three contest tracks, with an accessibility-first control console.",
    lang: "HTML · Python",
    demo: "https://nexusops-ai-omega.vercel.app",
  },
  {
    name: "golf-platform-",
    url: "https://github.com/pantagrima300-spec/golf-platform-",
    desc: "Next.js web application deployed on Vercel.",
    lang: "JavaScript",
    demo: "https://golf-platform-dusky.vercel.app",
  },
  {
    name: "ml-project---MOOD",
    url: "https://github.com/pantagrima300-spec/ml-project---MOOD",
    desc: "Machine-learning project in Python.",
    lang: "Python",
  },
];

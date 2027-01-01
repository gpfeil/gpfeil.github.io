// The Reading page (/reading/): things Gretchen has read in full recently and
// thinks matter, with one line on why. Newest first is automatic (by `added`).
// scripts/build-static.js writes reading/index.html from this file, and the
// entries also go into feed.xml and llms.txt. Edit entries here, not in the page.
//
// Fields:
//   added   date it went on the list (YYYY-MM-DD)
//   kind    one of the keys in KINDS below (the small tag beside the date)
//   title   the piece's title (plain text; use “curly quotes” inside if needed)
//   url     the official address, free version where one exists
//   source  authors, venue, date; optional short note after " · "
//   why     one sentence, in Gretchen's words, on why it matters
//
// The first five "why" lines (2026-12-20) were drafted by Claude from her reading
// notes; she may rewrite them.
window.READING = {
  KINDS: {
    "article": "Article",
    "preprint": "Preprint",
    "book": "Book",
    "regulator": "Regulator",
    "industry-documentation": "Industry documentation",
    "industry-marketing": "Industry marketing"
  },
  // Shown under the list. Only kinds that need explaining.
  KEY: {
    "industry-documentation": "a company’s own technical record: API docs, system cards, specs, technical reports.",
    "industry-marketing": "a company making the case for its product, often on its own unreviewed study."
  },
  items: [
    {
      added: "2026-12-29", kind: "article",
      title: "Agile and the Long Crisis of Software",
      url: "https://logicmag.io/clouds/agile-and-the-long-crisis-of-software/",
      source: "Miriam Posner, <em>Logic</em>, issue 16, “Clouds,” Mar 27, 2022",
      why: "I’m so looking forward to reading Posner’s new book on supply chains, <em>Seeing Like a Supply Chain</em> (Yale University Press, 2026)."
    },
    {
      added: "2026-12-20", kind: "regulator",
      title: "Request for Information Regarding Consumer-Facing Agentic AI",
      url: "https://www.dfs.ny.gov/industry-guidance/industry-letters/il20261203-Request-for-Information-Regarding-Consumer-Facing-Agentic-AI",
      source: "New York State Department of Financial Services, Dec 3, 2026 · responses due Feb 16, 2027",
      why: "A regulator noticing that the word “agent” promises a loyalty to the user that the software doesn’t supply, and asking who keeps the record of why an agent acted."
    },
    {
      added: "2026-12-20", kind: "industry-marketing",
      title: "Behavioral Trust and Runtime Accountability in an Agentic Financial Ecosystem",
      url: "https://palqee.com/post/behavioral-trust-and-runtime-accountability-in-an-agentic-financial-ecosystem",
      source: "Sabrina Palme, Palqee, Dec 15, 2026 · a vendor’s response to the DFS request",
      why: "Proposes licenses, suspensions and reinstatement for AI agents, and admits that fewer detected violations might only mean better hiding."
    },
    {
      added: "2026-12-19", kind: "preprint",
      title: "Defending Authority When Artifacts No Longer Certify Expertise",
      url: "https://arxiv.org/abs/2612.22768",
      source: "Qing Xiao, Hancheng Cao and Arvind Karunakaran, arXiv, 2026",
      why: "Once plausible output is cheap, the work product stops saying whose expertise stands behind it, and engineers, designers and journalists are each rebuilding that evidence by hand."
    },
    {
      added: "2026-12-19", kind: "article",
      title: "“TikTok Is One Long Conversation with the Universe”",
      url: "https://ijoc.org/index.php/ijoc/article/view/23563",
      source: "Sara Reinis, <em>International Journal of Communication</em>, 2025",
      why: "People reading the recommendation algorithm as the universe speaking to them: a platform’s commercial logic, supernaturalized."
    },
    {
      added: "2026-12-18", kind: "article",
      title: "The Limits of Regulating AI Safety Through Liability and Insurance",
      url: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5411062",
      source: "Daniel Schwarcz and Josephine Wolff, <em>Fordham Law Review</em>, 2026",
      why: "Twenty years of cyber insurance show insurers pricing firms by size and sector, not by how they behave, so insurance-based plans for AI safety leave the most dangerous risks unmeasured."
    }
  ]
};

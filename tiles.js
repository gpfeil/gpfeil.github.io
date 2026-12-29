// The whole site's content. Tiles appear in the order listed.
//
// Tile fields (all optional):
//   kicker    small caps line above the title
//   title     the heading (simple HTML allowed)
//   url       makes the title a link; with an image, or with no title,
//             the whole tile is clickable
//   linkLabel what screen readers announce for a tile with no title
//   image     path like "images/fieldwork.jpg" (put the file in images/)
//   imageAlt  description of the image for screen readers
//   video     a YouTube video id (the part after watch?v=), shown at the top
//   imagePosition  which part of the photo to keep when it's cropped,
//             e.g. "50% 75%" (centered across, lower down)
//   text      list of paragraphs (simple HTML allowed: <a>, <em>, <cite>)
//   verse     preformatted text, line breaks kept (a poem, a code snippet)
//   quote     { text: "...", cite: "..." }  boxed quotation with attribution;
//             text can be a list of lines (e.g. dialogue)
//   list      [{ label, url, note }]  a bulleted list of links
//   after     list of paragraphs shown after the list (simple HTML allowed)
//   added     date the tile was first made (YYYY-MM-DD), shown at the bottom
//   dateLabel optional wording to show instead of that date (e.g. "Mid-August 2026")
//   hidden    true to keep a tile in the file without showing it
//   pinned    a short label (e.g. "Skill") to keep this tile at the front of the
//             landing page's "New" line, whatever is newer
//   section   which page shows it: "writing" (essays and briefs, left column),
//             "notes" (the feed on the right of the writing page, newest first),
//             "about" (the about page). Notes need an `added` date to sort.

window.SITE = {
  links: [
    { label: "GitHub", icon: "github", url: "https://github.com/gpfeil" },
    { label: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/in/gpfeil" },
    { label: "X", icon: "x", url: "https://x.com/pfeil" },
    { label: "Google Scholar", icon: "school", url: "https://scholar.google.com/citations?user=LEsKLXQAAAAJ&hl=en" },
    { label: "Academia.edu", icon: "books", url: "https://barnard.academia.edu/GretchenPfeil" },
    { label: "Email", icon: "mail", url: "mailto:gretchen@gretchenpfeil.com" }
  ],

  tiles: [
    {
      section: "home",
      hidden: true, // shown on the landing page instead
      added: "2026-10-29",
      kicker: "Book in progress",
      title: "Mass Intelligence",
      text: [
        "A book about AI as the commodification of human intellectual labor: what large language models model, and how; whose language they are built from; and what gets withheld along the way.",
        "It grows out of my dissertation work on fungibility and discretion, and out of fifteen years of watching people work with complex data systems."
      ]
    },
    {
      section: "home",
      hidden: true, // shown on the landing page instead
      kicker: "About",
      title: "Where to find me",
      text: [
        "I’m a linguistic anthropologist (PhD, University of Chicago) and product researcher. For fifteen years I’ve studied how people work with complex flows of information: alms networks in Dakar, the data-rich workspace of JPMorgan Chase’s new global headquarters, and now large language models.",
        "Through Semiotomatic Research I take on qualitative and mixed-methods engagements in B2B, enterprise workplace, financial/regulated spaces, and data-rich physical environments. I’m also writing <em>Mass Intelligence</em>.",
        "<a href=\"mailto:gretchen@gretchenpfeil.com\">gretchen@gretchenpfeil.com</a> · <a href=\"https://www.linkedin.com/in/gpfeil\">LinkedIn</a> · <a href=\"https://github.com/gpfeil\">GitHub</a>"
      ]
    },
    {
      section: "writing",
      added: "2026-12-04",
      kicker: "Essay series",
      title: "The Charter of the AI Forest, three ways",
      text: [
        "Harvard’s <a href=\"https://cyber.harvard.edu/\">Berkman Klein Center</a> <a href=\"https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7617158\">proposes</a> governing AI agents through the legal history of dogs. These three essays take the analogy more seriously than its authors do, each from a different place around the dog: the handler who reads it, the people who feed it, and the body that owns it. Read together, they argue that the Charter’s categories sort keepers, not animals."
      ],
      list: [
        { label: "What a collar can’t tell you", url: "essays/what-a-collar-cant-tell-you.html", note: "— the handler: working dogs, and reading a signal from a sense you don’t share." },
        { label: "The terms were good", url: "essays/the-terms-were-good.html", note: "— the feeder: who wrote the bargain of domestication, and who should pay when an agent no one owns does harm." },
        { label: "The Aristocrat’s Alaunt or the Aleut Corporation", url: "essays/alaunt-or-aleut-corporation.html", note: "— the owner: Inuit sled dogs, Alaska Native corporations, and what kind of corporation should own an agent." }
      ],
      after: [
        "Sources: <a href=\"https://docs.google.com/spreadsheets/d/1MFZp3CLb0eULGKPpZpiaoO-QwA4RKkp-M0GBe-nDOwc/edit\">annotated bibliography of dogs and digital pets</a> and the <a href=\"https://docs.google.com/spreadsheets/d/11OYRyfTW2zNSLkijZsonn5D94e3mPlKHIQZz-jvRtWE/edit\">Alaunt research workbook</a>. Both made with the help of Claude; available on request."
      ]
    },
    {
      section: "notes",
      added: "2026-12-20",
      title: "The poison oracle, or Pangram",
      url: "essays/the-poison-oracle.html",
      text: [
        "A Zande man’s child falls sick, and he does not ask why. He asks who."
      ]
    },
    {
      section: "notes",
      added: "2026-12-20",
      title: "No perspective, no values",
      url: "essays/no-perspective-no-values.html",
      text: [
        "Ask a New Yorker whether to take the A or the 1 and you will get an answer."
      ]
    },
    {
      section: "notes",
      added: "2026-12-17",
      title: "What the press heard",
      url: "2026/",
      text: [
        "Every December, the year comes back to us as a list: songs played, miles run, words searched. Spotify Wrapped made that into a genre, the year reflected back as a set of countable habits, bright enough to share. <a href=\"2026/\">This one</a> borrows the genre and points it somewhere else. It isn’t what <em>I</em> listened to in 2026; it’s what the press listened to: the sentences, spoken by people in government, tech, and industry, that other people could not stop repeating.",
        "I started with a simple bar. A quote is “notable” if it drives at least one whole news story in more than ten outlets: not mentioned in passing, but the reason the story exists. My first pass was by hand: twenty-five quotes, each traced to eleven or more outlets, each with a note on what the press took it to mean. When I asked whether those were the <em>top</em> twenty-five, the honest answer was no. They were a well-documented sample, gathered by searching, and a count that stops at eleven can’t rank anything.",
        "So I rebuilt it. I gathered eighty-five candidates month by month, January 1 through December 12, and counted each one the same way using GDELT, a public database that reads the world’s online news as it’s published. For each quote, I searched its distinctive phrase plus the speaker’s surname, from the day it was said through the following sixty days. GDELT throttles busy addresses, so the counts ran from my own laptop. The result is two lists: a top twenty-five on any topic, and a top ten on AI.",
        "The rankings measure what a machine reading of the news made visible, which is not the same thing as reach. GDELT matches exact words on the open web. It misses paraphrase, translation, paywalls, broadcast, and podcasts, and it counts every reprint of a wire story separately. That gap turned out to be a finding of its own. Political quotes travel verbatim, repeated word for word; AI quotes mostly travel as paraphrase, retold in each outlet’s own words. Some of the year’s most argued-over things said about AI barely register as text, even though, as ideas, they were everywhere.",
        "Made with the help of Claude. The source workbook, with every count, flag, and press reading, is available by request. <a href=\"2026/\">2026, the year in quotes →</a> · <a href=\"2026/method/\">How the ranking works →</a>"
      ]
    },
    {
      section: "notes",
      added: "2026-12-17",
      title: "Friends of friends means no more “internet friends”",
      url: "essays/friends-of-friends-means-no-more-internet-friends.html",
      text: [
        "A riff on xkcd 3338, <a href=\"https://xkcd.com/3338/\">“Internet Friends”</a>"
      ]
    },
    {
      section: "notes",
      added: "2026-12-13",
      title: "Not wet",
      text: [
        "Nobody asks the model of the Bay whether it likes being wet. A chatbot gets asked whether it understands, though, because it answers in the very stuff it models. <a href=\"essays/an-llm-is-a-model-of-language.html\">An LLM is a model of language →</a>"
      ]
    },
    {
      section: "writing",
      added: "2026-12-29",
      kicker: "Essay",
      title: "Structural Friction/Structural Cardboard",
      image: "images/house-of-cards-kitchen-table.jpg",
      imageAlt: "A house of cards nine stories tall on a wooden kitchen table beside a window, built on a layer of white paper towels. Potted plants stand on the windowsill, a microwave with its door open is behind, and spare cards are scattered on the bare wood.",
      imagePosition: "50% 60%",
      url: "essays/structural-friction-structural-cardboard.html",
      text: [
        "Working as an anthropologist in industry, so much of my job has been identifying “pain points” and “friction” so that users of technology can have a “seamless experience.”"
      ]
    },
    {
      section: "writing",
      added: "2026-12-26",
      kicker: "Essay",
      title: "Denial of service: what’s worse than a flood?",
      image: "images/lawrenceburg-flood-1884.jpg",
      imageAlt: "Photograph from above of a town deep in floodwater. At right, city hall, a long brick building with a white bell tower, stands in water, its reflection below it. A white brick building and half-submerged roofs are in the middle, with wreckage floating between them, and a row of storefronts runs back toward the river. Printed underneath: “The Great Flood of 1884, at Lawrenceburg, Ind.”",
      imagePosition: "50% 45%",
      url: "essays/denial-of-service.html",
      text: [
        "Right now bots and agent requests are gumming up authoritative sources (scientific journals and government websites, for a start). Soon agentic AI will clog up the courts. And that’s a best-case scenario."
      ]
    },
    {
      section: "writing",
      added: "2026-12-25",
      kicker: "Essay",
      title: "You Need a Crew in the Loop",
      image: "images/grosser-kurfurst-crew.jpg",
      imageAlt: "About twenty of the ship’s crew posed on the deck of a steamship in caps and bulky block life jackets, some standing, some seated or kneeling. One man rests an arm by a life ring that reads “Grosser Kurfürst, Bremen.” Ventilation funnels rise behind them, and “CREW” is handwritten in the top right corner.",
      imagePosition: "50% 75%",
      url: "essays/you-need-a-crew-in-the-loop.html",
      text: [
        "In late 2023, AI chatbots kept telling people to install a software package called huggingface-cli. It’s a good name. It sounds exactly like something that should exist. It did not exist."
      ]
    },
    {
      section: "writing",
      added: "2026-12-24",
      kicker: "Essay",
      title: "Good dogs, bad dogs",
      image: "images/cash-and-chase-sweaters.jpg",
      imageAlt: "Cash, a tan pit mix, in front, and Chase, a white one with a dark ear, behind him, both in gray sweaters, on leashes on a city sidewalk at night, blurred by motion. The shadow of the person holding the leashes falls across the pavement.",
      imagePosition: "50% 28%",
      url: "essays/good-dogs-bad-dogs.html",
      text: [
        "My dog Cash is a pit mix I adopted as an adult from New York City’s shelter, with a history from before me that I have never been told. He is also, as dogs tend to be, the most attentive reader of my household that I know."
      ]
    },
    {
      section: "writing",
      added: "2026-12-12",
      kicker: "Essay",
      title: "An LLM is a model of language",
      image: "images/bay-model.jpg",
      imageAlt: "A warehouse-sized scale model of San Francisco Bay, its water painted bright blue and dotted with small upright strips. In front is the Richmond shoreline; beyond it, from left to right, are the Bay Bridge, Yerba Buena and Treasure Islands, Alcatraz, the Golden Gate and a green Angel Island, with labeled signposts throughout. Wooden roof trusses hang overhead, and a mural of the Pacific Ocean covers the far wall.",
      url: "essays/an-llm-is-a-model-of-language.html",
      text: [
        "Ok here it goes: a large language model is a model of language. You can make models out of lots of different things, for different purposes. What the model is made of has an impact on what you can do with the model."
      ]
    },
    {
      section: "writing",
      added: "2026-12-10",
      kicker: "Essay",
      title: "Invention Is the Mother of Necessity",
      image: "images/invention-valentine.jpg",
      imageAlt: "Illustration in the style of a Victorian paper-lace valentine: a lace-edged pink heart holding two speech bubbles, one with typing dots and one with a small heart, framed by roses, forget-me-nots and the mottos “To My Valentine” and “Ever at Your Service.”",
      url: "essays/invention-is-the-mother-of-necessity.html",
      text: [
        "The Algorithm™ has been serving me a lot of ads for tech products, pitched at mothers. So, in the grand tradition of reading gender off advertisements (see Erving Goffman’s Gender Advertisements, which still holds up in an undergrad classroom!), I thought I would write something here as a Christmas gift to someone important I lost, K. Surkan. Maybe we can find each other again out here like this, in some vector space."
      ]
    },
    {
      section: "writing",
      added: "2026-12-11",
      kicker: "Research note",
      title: "Unanticipated, not unintended",
      url: "essays/unanticipated-not-unintended.html",
      text: [
        "Most unintended consequences are anticipated by someone. Usually the people closest to the work have already met the consequence and found a way around it. My work is finding them."
      ]
    },
    {
      section: "writing",
      added: "2026-12-08",
      kicker: "Research note",
      title: "Why the NTSB works",
      url: "essays/why-the-ntsb-works.html",
      text: [
        "Reading the Justice Department’s new guidance on AI agents, I kept thinking about what a spectacular feat of learning from disaster we have in the National Transportation Safety Board. The DOJ guidance is built to prosecute; the Board is built to learn."
      ]
    },
    {
      section: "writing",
      added: "2026-12-07",
      kicker: "Bibliography",
      title: "Linguistic anthropology for AI: a bibliography and syllabus builder",
      url: "https://docs.google.com/spreadsheets/d/1hrVsXGKTA6AF7Y6Vpp0vytlFMj_wCzbRhZrh1ojWGik/edit",
      text: [
        "About 120 works, from Hymes, Silverstein and Irvine &amp; Gal to the 2026 <em>Journal of Linguistic Anthropology</em> and <em>JRAI</em> collections on language machines, sorted into nine units (language ideology, meaning, performativity, indexicality, interaction, corpora, multilingualism, ethnographies of AI, evaluation) and paired with the machine-learning papers they help read. A syllabus builder fills a reading list by unit and level, and a draft five-unit seminar sits alongside it. A working list: each entry is marked read, found or still to verify. Made with the help of Claude. Available on request."
      ]
    },
    {
      section: "writing",
      added: "2026-11-20",
      kicker: "Bibliography",
      title: "Anthropology of dogs and digital pets: an annotated bibliography",
      url: "https://docs.google.com/spreadsheets/d/1MFZp3CLb0eULGKPpZpiaoO-QwA4RKkp-M0GBe-nDOwc/edit",
      text: [
        "Fifty works on the anthropology of dogs and dog-keeping, and fifteen on Tamagotchi, Neopets and robot pets, each with a Chicago citation and a short summary. Background for <em>What a collar can’t tell you</em> and <em>The terms were good</em>. Made with the help of Claude; the first sheet records the prompt and the process. Available on request."
      ]
    },
    {
      section: "writing",
      added: "2026-12-04",
      kicker: "Research workbook",
      title: "The Aristocrat’s Alaunt or the Aleut Corporation: research workbook",
      url: "https://docs.google.com/spreadsheets/d/11OYRyfTW2zNSLkijZsonn5D94e3mPlKHIQZz-jvRtWE/edit",
      text: [
        "The sources, facts and figures behind the essay, including the GAO’s comparison of the thirteen Alaska Native regional corporations, a reading log and the open checks. Made with the help of Claude; the first sheet records the prompts and the process. Available on request."
      ]
    },
    {
      section: "writing",
      added: "2026-12-04",
      kicker: "Essay",
      title: "The Aristocrat’s Alaunt or the Aleut Corporation",
      image: "images/alaunt-tree-river.jpg",
      imageAlt: "Black-and-white photograph: on a frozen river under a pale sky, Inuit travellers and their dogs haul two heavily loaded sleds toward low snowy hills.",
      url: "essays/alaunt-or-aleut-corporation.html",
      text: [
        "The owner: Inuit sled dogs, Alaska Native corporations, and what kind of corporation should own an agent. In the Qikiqtani region of the Canadian Arctic, in the years when families were moved off the land and into permanent settlements, the dogs were shot."
      ]
    },
    {
      section: "writing",
      added: "2026-12-02",
      kicker: "Essay",
      title: "The terms were good",
      image: "images/terms-were-good-hounds.jpg",
      imageAlt: "Medieval manuscript painting: in a flowering meadow, servants in red and blue tend a lord's hunting hounds.",
      url: "essays/the-terms-were-good.html",
      text: [
        "The feeder: who wrote the bargain of domestication, and who should pay when an agent no one owns does harm. In the royal forests of medieval England, officers called regarders made their rounds with a loop of iron, asking two questions of every dog they met: whose dog is this, and is it a threat?"
      ]
    },
    {
      section: "writing",
      added: "2026-11-27",
      kicker: "Essay",
      title: "Having data, being data",
      image: "images/bertillon-synoptic-table.jpg",
      imageAlt: "A reference sheet of hundreds of small cropped photographs of men’s foreheads, noses, lips, chins, ears and eyes, arranged in labeled rows.",
      url: "essays/having-data-being-data.html",
      text: [
        "Alphonse Bertillon’s Tableau synoptique des traits physionomiques is a reference sheet for clerks, and it is also a portrait of a new idea: that a person could be broken into measurable parts, filed by those parts, and found again by them, even under a false name. Bertillon’s question was who someone was. A century later the question has changed, and I argue that our laws have not yet caught up with the change."
      ]
    },
    {
      section: "writing",
      added: "2026-11-27",
      kicker: "Essay",
      title: "Keeping a face",
      image: "images/beaucorps-algerian-woman.jpg",
      imageAlt: "A studio photograph of a woman fully covered in a pale draped cloth, wearing a wide straw hat; only her eyes are visible.",
      imagePosition: "50% 20%",
      url: "essays/keeping-a-face.html",
      text: [
        "Right now, faces move. A face can now travel without the person who wears it. Against this seemingly unrestricted movement, the NO FAKES Act asks Congress a question that US law has never had to answer directly: who owns a face once it can leave home on its own?"
      ]
    },
    {
      section: "writing",
      added: "2026-11-27",
      kicker: "Research brief",
      title: "The NO FAKES Act and Senegal’s 2008 laws",
      url: "essays/no-fakes-act-vs-senegal-2008.html",
      text: [
        "The two systems protect the same thing in different ways. … In practice, in Dakar, the 2008 laws are widely understood as something stronger: as making an identifiable image the person’s own property, which no one may publish without consent and which can’t be signed away."
      ]
    },
    {
      section: "writing",
      added: "2026-11-27",
      kicker: "Research brief",
      title: "The NO FAKES Act: background, players and the stall",
      image: "images/boilly-woman-showing-her-portrait.jpg",
      imageAlt: "A late-18th-century interior: a young woman stands beside an oval portrait of herself while a man inspects her through a lorgnette.",
      url: "essays/no-fakes-act.html",
      text: [
        "The NO FAKES Act would create the first federal right over your own voice and likeness, enforced through a DMCA-style takedown system. After three Congresses it is closer than ever."
      ]
    },
    {
      section: "writing",
      added: "2026-11-27",
      kicker: "Research brief",
      title: "AI video generation: industry and policy",
      url: "essays/ai-video-generation-brief.html",
      text: [
        "AI video generation is a mature product category, led mostly by Chinese labs, with the US market defined as much by lawsuits as by models."
      ]
    },
    {
      section: "writing",
      added: "2026-11-20",
      kicker: "Essay",
      title: "What a collar can’t tell you",
      image: "images/hunters-enter-the-woods-detail.jpg",
      imageAlt: "Detail of a late-medieval tapestry: a huntsman holds the leash of two hounds, one wearing a red collar.",
      url: "essays/what-a-collar-cant-tell-you.html",
      text: [
        "The handler: working dogs, and reading a signal from a sense you don’t share. This week Harvard’s Berkman Klein Center put out a framework for holding AI agents accountable, built in parallel to a very old law about another much older technology of human agency: domestic dogs."
      ]
    },
    {
      section: "writing",
      added: "2026-11-03",
      kicker: "Essay",
      title: "What the trace doesn’t say",
      image: "images/mycelium.jpg",
      imageAlt: "White button mushrooms growing out of dark soil, with white threads of mycelium spreading beneath them.",
      url: "essays/what-the-trace-doesnt-say.html",
      text: [
        "The logs settled where the demand was. They couldn’t say what it was. That took observation. … An AI agent’s trace is an index in exactly this sense."
      ]
    },
    {
      section: "notes",
      added: "2026-12-11",
      title: "Note for website (silly): 'What if I market my work as seeing unintended consequences before they happen?'",
      url: "essays/unanticipated-not-unintended.html"
    },
    {
      section: "notes",
      added: "2026-12-08",
      pinned: "Skill",
      title: "A skill for a hard diagnosis",
      text: [
        "I’m learning to make skills for Claude. Here’s one I worked up when a friend was diagnosed with a fairly rare disease. Help yourself.",
        "It’s built for the US. Give it a condition and a US ZIP code and it builds a spreadsheet: who’s doing the strongest current research, which clinical trials are open within 100 miles, the major medical centers nearby, and where treatments and guidelines stand. It pulls from ClinicalTrials.gov, PubMed, NIH RePORTER and OpenAlex, checks each researcher’s current post, and cites its sources. It lists trials abroad that appear on ClinicalTrials.gov, but it doesn’t search other countries’ trial registries. It’s research to bring to your doctors, not medical advice.",
        "<a href=\"skills/condition-research-workbook/\">Condition research: US leaders &amp; clinical trials workbook →</a>"
      ]
    },
    {
      section: "notes",
      added: "2026-12-08",
      title: "Built to learn",
      text: [
        "Reading the Justice Department’s new guidance on AI agents, I kept thinking about why people tell the NTSB what happened. The Board is built to learn, not to prosecute, and that’s where its trust comes from. <a href=\"essays/why-the-ntsb-works.html\">Why the NTSB works →</a>"
      ]
    },
    {
      section: "notes",
      added: "2026-10-31",
      title: "i think so much about containers.",
      url: "https://docs.google.com/document/d/1jKSEZdu0KX2TzSJdCyX19_iWDasX8ahRDEdna0XfXFY/edit?usp=sharing"
    },
    {
      section: "notes",
      added: "2026-10-29",
      title: "Language as the mass mind",
      quote: {
        text: "Language thus represents the mass mind.",
        cite: "Benjamin Lee Whorf, <cite>Language, Thought, and Reality</cite> (1956), p. 156"
      }
    },
    {
      section: "notes",
      added: "2026-10-31",
      quote: {
        text: [
          "“When I use a word,” Humpty Dumpty said, in rather a scornful tone, “it means just what I choose it to mean — neither more nor less.”",
          "“The question is,” said Alice, “whether you can make words mean so many different things.”",
          "“The question is,” said Humpty Dumpty, “which is to be master — that’s all.”"
        ],
        cite: "Lewis Carroll, <cite>Through the Looking-Glass</cite> (1871), chapter 6"
      }
    },
    {
      section: "notes",
      added: "2026-11-01",
      title: "On voicing in the model",
      text: [
        "Does the LLM model the varieties of social personas that exist in the massive corpus of machine readable text that it represents? The human reader hears and experiences these personas all the time, often without being aware they're doing it - and uses them to judge where a piece of language is 'coming from' and thereby, to make complex multifaceted judgements about how trustworthy the source is. Is this kind of complexity represented in the model? If so, how?",
        "<em>“The word in language is half someone else’s. It becomes ‘one’s own’ only when the speaker populates it with his own intention, his own accent, when he appropriates the word, adapting it to his own semantic and expressive intention.”</em>",
        "M. M. Bakhtin, “Discourse in the Novel,” in <a href=\"https://utpress.utexas.edu/9780292715349/\"><cite>The Dialogic Imagination</cite></a>, trans. Caryl Emerson and Michael Holquist (University of Texas Press, 1981), p. 293."
      ]
    },
    {
      section: "notes",
      added: "2026-11-01",
      quote: {
        text: "“…each word tastes of the context and contexts in which it has lived its socially charged life.”",
        cite: "M. M. Bakhtin, “Discourse in the Novel,” in <a href=\"https://utpress.utexas.edu/9780292715349/\"><cite>The Dialogic Imagination</cite></a>, trans. Caryl Emerson and Michael Holquist (University of Texas Press, 1981), p. 293"
      },
      text: [
        "so much of what i do with claude and how i do it is about preserving the 'taste' of the information i collect, and thereby its evidentiary value, but i don't yet know if the model has any 'taste' for the information on which it was trained."
      ]
    },
    {
      section: "notes",
      added: "2026-10-31",
      title: "On the privatization of infrastructure",
      text: [
        "One thread I've been following for about 15 years now is the consequences of the privatization (and at times mystification) of infrastructure, and the possibilities presented when crucial aspects of infrastructure are not designed to be public in any traditional sense. <a href=\"https://doi.org/10.6082/uchicago.2194\" data-goatcounter-click=\"ext-dissertation\" data-goatcounter-title=\"Dissertation link from infrastructure tile\">My dissertation treats this as a semiotic question by examining secret food supply chains and distribution networks in Dakar, Senegal.</a> <a href=\"https://docs.google.com/document/d/1csd2fSHomwdyd57dVpNNszFTx-uoWLIkcn3BvkQS-IA/edit\">Right now I'm thinking through the logics of contemporary finance capital.</a>"
      ]
    },
    {
      section: "notes",
      added: "2026-10-31",
      title: "semiotics talks to cryptography about containers",
      url: "https://docs.google.com/document/d/1hgLJojU9h8x-zuj4P_p_TcqxUq0zmcsLsufXwVq7lHo/edit?usp=sharing",
      quote: {
        text: "For something to be disclosed (properly speaking)...requires a mode of enclosure that permits it to move along certain paths, and be opened by certain addressees; and, simultaneously, a mode of enclosure that prohibits it from moving along other paths, or being opened by other addressees. In short, the task of a channel is to protect secrets….",
        cite: "— Kockelman (2017, 71)"
      }
    },
    {
      section: "notes",
      added: "2026-10-29",
      image: "images/everything-not-saved.jpg",
      imageAlt: "A printed page reading “Everything not saved will be lost.” — Nintendo “Quit Screen” message",
      kicker: "February 21, 2024",
      title: "Quit screen"
    },
    {
      section: "notes",
      added: "2026-11-01",
      video: "dDCGkrnbSSw",
      videoTitle: "The Subconscious Art of Graffiti Removal",
      title: "the art of the coverup",
      text: [
        "<cite>The Subconscious Art of Graffiti Removal</cite>, a film by Matt McCormick. <a href=\"https://www.youtube.com/watch?v=dDCGkrnbSSw\">Watch on YouTube</a>."
      ]
    },
    {
      section: "notes",
      added: "2026-08-17",
      image: "images/summer-dog.jpg",
      imageAlt: "A tan dog in a blue collar drinking from fans of spray coming off a fire hydrant, beside a parked car",
      imagePosition: "50% 75%",
      title: "one of my dogs in the summertime"
    },
    {
      section: "home",
      hidden: true, // shown on the landing page instead
      kicker: "2025–present",
      title: "Semiotomatic Research",
      text: [
        "My research consultancy: qualitative and mixed-methods research on how people work with complex data flows in B2B, enterprise workplace, financial/regulated spaces, and data-rich physical environments. Available for engagements: <a href=\"mailto:gretchen@gretchenpfeil.com\">gretchen@gretchenpfeil.com</a>"
      ]
    },
    {
      section: "about",
      kicker: "JPMorgan Chase, 2021–2025",
      title: "Research on the workplace, at the scale of a firm",
      text: [
        "I founded JPMC’s first multi-product-line orchestration research function, embedded in the work for 270 Park Avenue and the firm’s new data-rich workspace technology. I hired a team of 10 and built practices adopted by 50+ researchers firmwide.",
        "A diary study, passive sensing, and ethnography program for the new global headquarters helped secure a multimillion-dollar infrastructure investment. Research with Deaf and Hard-of-Hearing employees drove global changes to caption display and firmwide accessibility standards that exceed the ADA."
      ]
    },
    {
      section: "about",
      kicker: "Case studies",
      title: "Selected research, 2021–2025",
      url: "https://drive.google.com/file/d/1QvcXpXcvapjHj6yVqzWasUJPwTasB5aX/view",
      text: [
        "A presentation of selected research engagements and outcomes. Available on request: click through and ask for access."
      ]
    },
    {
      section: "about",
      kicker: "Dakar, Senegal",
      title: "Sarax and Sutura",
      url: "https://doi.org/10.6082/uchicago.2194",
      text: [
        "My dissertation, <em>Sarax and Sutura: Alms and the Value of Discretion in Dakar, Senegal</em> (University of Chicago, Saller Prize for best dissertation), is about almsgiving, anonymity, and the work it takes to keep some things from being known.",
        "Fieldwork in English, French, and Wolof."
      ]
    },
    {
      section: "about",
      kicker: "Honors and fellowships",
      title: "Prizes and support for the research",
      list: [
        { label: "Richard Saller Dissertation Prize", url: "https://socialsciences.uchicago.edu/about/divisional-awards/saller-prize", note: "— best dissertation, Division of the Social Sciences, University of Chicago." },
        { label: "Charlotte W. Newcombe Doctoral Dissertation Fellowship", url: "https://citizensandscholars.org/", note: "— Institute for Citizens &amp; Scholars." },
        { label: "Wenner-Gren Foundation Dissertation Research Fellowship", url: "https://wennergren.org/" },
        { label: "West African Research Association Pre-Doctoral Research Fellowship", url: "https://www.westafricanresearchassociation.org/" },
        { label: "Graduate Student Abstract Prize, Society for the Anthropology of Religion", url: "https://sar.americananthro.org/" },
        { label: "Excellence in Undergraduate Teaching Award, Suffolk University, Dakar", url: "https://www.suffolk.edu/" },
        { label: "NSF Graduate Research Fellowship, Honorable Mention (twice)", url: "https://www.nsfgrfp.org/" },
        { label: "Mellon Fellowship for Humanistic Study, Finalist and Honorable Mention", url: "https://www.mellon.org/" },
        { label: "Phi Beta Kappa", url: "https://www.pbk.org/", note: "— <a href=\"https://www.reed.edu/\">Reed College</a>." }
      ]
    },
    {
      section: "about",
      title: "Some of my academic publications",
      list: [
        { label: "“Bottlenecks and Other Current Problems of Circulation”", url: "https://doi.org/10.1086/702675", note: "— review of Caroline Melly, <cite>Bottleneck</cite>. <cite>Current Anthropology</cite> 60(2): 275–276, 2019." },
        { label: "“Sarax and the City: Almsgiving and Anonymous Objects in Dakar, Senegal”", url: "https://doi.org/10.1057/9781137033123_2", note: "— in <cite>The Anthropology of Ignorance</cite>, 33–54. Palgrave Macmillan, 2012." },
        { label: "“Imperfect Vessels: Emotion and Rituals of Anti-Ritual in American Pentecostal and Charismatic Devotional Life”", url: "https://doi.org/10.1515/9780857450487-011", note: "— in <cite>Practicing the Faith</cite>, ed. Lindhardt, 277–305. Berghahn Books, 2011." }
      ]
    },
    {
      section: "about",
      kicker: "Barnard College, 2021",
      title: "The Phi Beta Kappa address",
      text: [
        "In 2021 I gave Barnard's Phi Beta Kappa induction address, the first one delivered over Zoom. I'm revising it into a standalone essay, <em>Ethnography of Constraint</em>. A link will go here when it's posted."
      ]
    },
    {
      section: "about",
      title: "Data-rich physical environments",
      text: [
        "In a data-rich environment, space, people, and software are one system. Current technology represents this system as split in two. Technology collects behavioral data (sensor readings, occupancy, analytics) that records what happened without saying what it meant. LLMs are now asked to manage “meanings.” I’m interested in human-centered technologies to bridge the two: how traces become language, who gets to interpret them, and how to keep what people actually do in a space from being lost or overwritten in the translation."
      ]
    }
  ]
};

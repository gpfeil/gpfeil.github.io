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
//   added     date the tile was first made (YYYY-MM-DD), shown at the bottom
//   dateLabel optional wording to show instead of that date (e.g. "Mid-August 2026")
//   hidden    true to keep a tile in the file without showing it

window.SITE = {
  links: [
    { label: "GitHub", icon: "github", url: "https://github.com/gpfeil" },
    { label: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/in/gpfeil" },
    { label: "Google Scholar", icon: "school", url: "https://scholar.google.com/citations?user=LEsKLXQAAAAJ&hl=en" },
    { label: "Academia.edu", icon: "books", url: "https://barnard.academia.edu/GretchenPfeil" },
    { label: "Website", icon: "web", url: "https://gretchenpfeil.com" },
    { label: "Email", icon: "mail", url: "mailto:gpfeil@protonmail.com" }
  ],

  tiles: [
    {
      added: "2026-10-29",
      kicker: "Book in progress",
      title: "Mass Intelligence",
      text: [
        "A book about AI as the commodification of human intellectual labor: what large language models model, and how; whose language they are built from; and what gets withheld along the way.",
        "It grows out of my dissertation work on fungibility and discretion, and out of fifteen years of watching people work with complex data systems."
      ]
    },
    {
      kicker: "About",
      title: "Where to find me",
      text: [
        "I’m a linguistic anthropologist (PhD, University of Chicago) and product researcher. For fifteen years I’ve studied how people work with complex flows of information: alms networks in Dakar, the data-rich workspace of JPMorgan Chase’s new global headquarters, and now large language models.",
        "Through Semiotomatic Research I take on qualitative and mixed-methods engagements in B2B, enterprise workplace, financial/regulated spaces, and data-rich physical environments. I’m also writing <em>Mass Intelligence</em>.",
        "<a href=\"mailto:gpfeil@protonmail.com\">gpfeil@protonmail.com</a> · <a href=\"https://www.linkedin.com/in/gpfeil\">LinkedIn</a> · <a href=\"https://github.com/gpfeil\">GitHub</a> · <a href=\"https://gretchenpfeil.com\">gretchenpfeil.com</a>"
      ]
    },
    {
      added: "2026-11-02",
      title: "Data-rich physical environments",
      text: [
        "In a data-rich environment, space, people, and software are one system. Current technology represents this system as split in two. Technology collects behavioral data (sensor readings, occupancy, analytics) that records what happened without saying what it meant. LLMs are now asked to manage “meanings.” I’m interested in human-centered technologies to bridge the two: how traces become language, who gets to interpret them, and how to keep what people actually do in a space from being lost or overwritten in the translation."
      ]
    },
    {
      added: "2026-12-04",
      kicker: "Essay series",
      title: "The Charter of the AI Forest, three ways",
      text: [
        "Harvard’s Berkman Klein Center proposes governing AI agents through the legal history of dogs. These three essays take the analogy more seriously than its authors do, each from a different place around the dog: the handler who reads it, the people who feed it, and the body that owns it. Read together, they argue that the Charter’s categories sort keepers, not animals."
      ],
      list: [
        { label: "What a collar can’t tell you", url: "essays/what-a-collar-cant-tell-you.html", note: "— the handler: working dogs, and reading a signal from a sense you don’t share." },
        { label: "The terms were good", url: "essays/the-terms-were-good.html", note: "— the feeder: who wrote the bargain of domestication, and who should pay when an agent no one owns does harm." },
        { label: "The Aristocrat’s Alaunt or the Aleut Corporation", url: "essays/alaunt-or-aleut-corporation.html", note: "— the owner: Inuit sled dogs, Alaska Native corporations, and what kind of corporation should own an agent." }
      ]
    },
    {
      added: "2026-12-04",
      kicker: "Essay",
      title: "The Aristocrat’s Alaunt or the Aleut Corporation",
      url: "essays/alaunt-or-aleut-corporation.html",
      text: [
        "Inuit sled dogs were shot in the move into settlements because the law could not see a team as a keeper; what came after was incorporation. On qimmiit, Makivik and the Alaska Native corporations, and the AI agents that already have an owner: not whether a corporation owns them, but what kind."
      ]
    },
    {
      added: "2026-12-02",
      kicker: "Essay",
      title: "The terms were good",
      url: "essays/the-terms-were-good.html",
      text: [
        "The Charter of the AI Forest says wolves became dogs by a bargain they entered because the terms were good. The anthropology of dogs asks who wrote the terms. On village dogs, Inuit sled dogs, breed insurance and stud books, and who should pay when an agent no one owns does harm."
      ]
    },
    {
      added: "2026-11-27",
      kicker: "Essay",
      title: "Having data, being data",
      url: "essays/having-data-being-data.html",
      text: [
        "Personal-data law treats data as something we have: we can see it, correct it, delete it, maybe sell it. John Cheney-Lippold’s <em>We Are Data</em> argues it is something we are. An essay on how the two link, and the rights that being requires."
      ]
    },
    {
      added: "2026-11-27",
      kicker: "Essay",
      title: "Keeping a face",
      url: "essays/keeping-a-face.html",
      text: [
        "The NO FAKES Act would make likeness property you can license. Annette Weiner’s inalienable possessions, and a Dakar reading of Senegal’s 2008 laws, suggest a face is better treated as something to keep. What that would change in a US likeness law."
      ]
    },
    {
      added: "2026-11-27",
      kicker: "Research brief",
      title: "The NO FAKES Act and Senegal’s 2008 laws",
      url: "essays/no-fakes-act-vs-senegal-2008.html",
      text: [
        "The US bill would make your voice and likeness a licensable property right. Senegal’s 2008 laws treat them as part of the person: inalienable performers’ rights, a data regulator, and a crime of publishing an undisclosed montage. A comparison."
      ]
    },
    {
      added: "2026-11-27",
      kicker: "Research brief",
      title: "The NO FAKES Act: background, players and the stall",
      url: "essays/no-fakes-act.html",
      text: [
        "The US federal bill over AI replicas of a person’s voice and likeness: what it would do, the unusual coalition of Hollywood and big tech behind it, its civil-liberties critics, and why it stalled in the Senate in September 2026."
      ]
    },
    {
      added: "2026-11-27",
      kicker: "Research brief",
      title: "AI video generation: industry and policy",
      url: "essays/ai-video-generation-brief.html",
      text: [
        "Where AI video generation stands in late 2026: Chinese labs lead, OpenAI shut Sora down, and copyright suits now shape who may run an “open” model. Plus where labeling and likeness law stand in China, the EU and the US."
      ]
    },
    {
      added: "2026-11-20",
      kicker: "Essay",
      title: "What a collar can’t tell you",
      url: "essays/what-a-collar-cant-tell-you.html",
      text: [
        "A new Harvard framework sorts AI agents like dogs, from Pomeranian to Wolf, and asks who pays when one bites. An essay on the question working dogs raise instead: how to read a signal from a sense you don’t share, and how much of it is you."
      ]
    },
    {
      added: "2026-11-03",
      kicker: "Essay",
      title: "What the trace doesn’t say",
      url: "essays/what-the-trace-doesnt-say.html",
      text: [
        "An AI agent’s trace records every step it took, but not whether the work was good, what it really cost or when someone should have stepped in. An essay on reading agents the way an anthropologist reads any index: as evidence of what goes together, not a statement of what it means."
      ]
    },
    {
      added: "2026-10-31",
      title: "i think so much about containers.",
      url: "https://docs.google.com/document/d/1jKSEZdu0KX2TzSJdCyX19_iWDasX8ahRDEdna0XfXFY/edit?usp=sharing"
    },
    {
      added: "2026-10-29",
      title: "Language as the mass mind",
      quote: {
        text: "Language thus represents the mass mind.",
        cite: "Benjamin Lee Whorf, <cite>Language, Thought, and Reality</cite> (1956), p. 156"
      }
    },
    {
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
      added: "2026-11-01",
      title: "On voicing in the model",
      text: [
        "Does the LLM model the varieties of social personas that exist in the massive corpus of machine readable text that it represents? The human reader hears and experiences these personas all the time, often without being aware they're doing it - and uses them to judge where a piece of language is 'coming from' and thereby, to make complex multifaceted judgements about how trustworthy the source is. Is this kind of complexity represented in the model? If so, how?",
        "<em>“The word in language is half someone else’s. It becomes ‘one’s own’ only when the speaker populates it with his own intention, his own accent, when he appropriates the word, adapting it to his own semantic and expressive intention.”</em>",
        "M. M. Bakhtin, “Discourse in the Novel,” in <a href=\"https://utpress.utexas.edu/9780292715349/\"><cite>The Dialogic Imagination</cite></a>, trans. Caryl Emerson and Michael Holquist (University of Texas Press, 1981), p. 293."
      ]
    },
    {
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
      kicker: "JPMorgan Chase, 2021–2025",
      title: "Research on the workplace, at the scale of a firm",
      text: [
        "I founded JPMC’s first multi-product-line orchestration research function, embedded in the work for 270 Park Avenue and the firm’s new data-rich workspace technology. I hired a team of 10 and built practices adopted by 50+ researchers firmwide.",
        "A diary study, passive sensing, and ethnography program for the new global headquarters helped secure a multimillion-dollar infrastructure investment. Research with Deaf and Hard-of-Hearing employees drove global changes to caption display and firmwide accessibility standards that exceed the ADA."
      ]
    },
    {
      kicker: "Dakar, Senegal",
      title: "Sarax and Sutura",
      text: [
        "My dissertation, <em>Sarax and Sutura: Alms and the Value of Discretion in Dakar, Senegal</em> (University of Chicago, Saller Prize for best dissertation), is about almsgiving, anonymity, and the work it takes to keep some things from being known.",
        "Fieldwork in English, French, and Wolof."
      ]
    },
    {
      added: "2026-10-31",
      title: "On the privatization of infrastructure",
      text: [
        "One thread I've been following for about 15 years now is the consequences of the privatization (and at times mystification) of infrastructure, and the possibilities presented when crucial aspects of infrastructure are not designed to be public in any traditional sense. <a href=\"https://doi.org/10.6082/uchicago.2194\" data-goatcounter-click=\"ext-dissertation\" data-goatcounter-title=\"Dissertation link from infrastructure tile\">My dissertation treats this as a semiotic question by examining secret food supply chains and distribution networks in Dakar, Senegal.</a> <a href=\"https://docs.google.com/document/d/1csd2fSHomwdyd57dVpNNszFTx-uoWLIkcn3BvkQS-IA/edit\">Right now I'm thinking through the logics of contemporary finance capital.</a>"
      ]
    },
    {
      added: "2026-10-31",
      title: "semiotics talks to cryptography about containers",
      url: "https://docs.google.com/document/d/1hgLJojU9h8x-zuj4P_p_TcqxUq0zmcsLsufXwVq7lHo/edit?usp=sharing",
      quote: {
        text: "For something to be disclosed (properly speaking)...requires a mode of enclosure that permits it to move along certain paths, and be opened by certain addressees; and, simultaneously, a mode of enclosure that prohibits it from moving along other paths, or being opened by other addressees. In short, the task of a channel is to protect secrets….",
        cite: "— Kockelman (2017, 71)"
      }
    },
    {
      added: "2026-10-29",
      image: "images/everything-not-saved.jpg",
      imageAlt: "A printed page reading “Everything not saved will be lost.” — Nintendo “Quit Screen” message",
      kicker: "February 21, 2024",
      title: "Quit screen"
    },
    {
      added: "2026-11-01",
      video: "dDCGkrnbSSw",
      videoTitle: "The Subconscious Art of Graffiti Removal",
      title: "the art of the coverup",
      text: [
        "<cite>The Subconscious Art of Graffiti Removal</cite>, a film by Matt McCormick. <a href=\"https://www.youtube.com/watch?v=dDCGkrnbSSw\">Watch on YouTube</a>."
      ]
    },
    {
      added: "2026-08-17",
      image: "images/summer-dog.jpg",
      imageAlt: "A tan dog in a blue collar drinking from fans of spray coming off a fire hydrant, beside a parked car",
      imagePosition: "50% 75%",
      title: "one of my dogs in the summertime"
    },
    {
      kicker: "Barnard College, 2021",
      title: "The Phi Beta Kappa address",
      text: [
        "In 2021 I gave Barnard's Phi Beta Kappa induction address, the first one delivered over Zoom. I'm revising it into a standalone essay, <em>Ethnography of Constraint</em>. A link will go here when it's posted."
      ]
    },
    {
      added: "2026-10-29",
      title: "Some of my academic publications",
      list: [
        { label: "“Bottlenecks and Other Current Problems of Circulation”", note: "— review of Caroline Melly, <cite>Bottleneck</cite>. <cite>Current Anthropology</cite> 60(2), 2019." },
        { label: "“Sarax and the City: Almsgiving and Anonymous Objects in Dakar, Senegal”", note: "— in <cite>The Anthropology of Ignorance</cite>, Palgrave Macmillan, 2012." },
        { label: "“Imperfect Vessels”", note: "— in <cite>Practicing the Faith</cite>, ed. Lindhardt, 2011." }
      ]
    },
    {
      kicker: "2025–present",
      title: "Semiotomatic Research",
      url: "https://gretchenpfeil.com",
      text: [
        "My research consultancy: qualitative and mixed-methods research on how people work with complex data flows in B2B, enterprise workplace, financial/regulated spaces, and data-rich physical environments. Available for engagements: <a href=\"mailto:gpfeil@protonmail.com\">gpfeil@protonmail.com</a>"
      ]
    }
  ]
};

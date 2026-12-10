// All site copy lives here. Source: community/What is Bangali Adda.pdf and
// community/RULES_AND_REGULATIONS.md. Edit text here, not in the page files.

export type Festive = "red" | "yellow" | "lime" | "cyan" | "magenta" | "orange";

export const site = {
  name: "Bengali Adda",
  nameBn: "বাঙালি আড্ডা",
  org: "Bengali Welfare Society Lucknow",
  tagline: "Connect. Celebrate. Support. Together.",
  city: "Lucknow",
  families: "850+",
  logoAlt: "Bengali Adda (বাঙালি আড্ডা) Bengali Welfare Society logo",
  // Production URL, used for canonical and Open Graph links.
  url: "https://bengali-adda.vercel.app",
  description:
    "Bengali Adda brings together 850+ Bengali families in Lucknow through culture, festivals, friendship and community support.",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Our Journey" },
  { href: "/events", label: "Events" },
  { href: "/community-work", label: "Community Work" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/matrimonial", label: "Matrimonial" },
  { href: "/guidelines", label: "Guidelines" },
];

export const about = {
  intro: "From a simple Facebook post to a family of more than 850 Bengali families in Lucknow.",
  question: "Why can't we Bengalis in Lucknow stand united, just like other communities?",
  story: [
    "Every meaningful journey begins with a thought. For Bengali Adda, it began with a simple question.",
    "Around five years ago, this thought led to a Facebook post that gradually connected a few like-minded Bengalis. What followed was a small dinner gathering at La Martiniere College, where the idea of creating a common platform for the Bengali community began taking shape.",
    "The vision was clear from the beginning: to connect Bengalis across Lucknow, preserve our cultural heritage, support one another in times of need and establish a strong, positive presence in society.",
    "Most importantly, Bengali Adda was never created to compete with existing Bengali organisations. Instead, its philosophy was to respect, encourage and support every group working for the welfare and cultural enrichment of Bengalis in Lucknow.",
    "What started as a small gathering gradually evolved into Bengali Adda, under the Bengali Welfare Society Lucknow, bringing together families through friendship, cultural activities, community service and shared experiences.",
  ],
  principles: [
    "Create a common platform for Bengalis, irrespective of age, profession or background.",
    "Promote collaboration rather than competition among Bengali organisations.",
    "Stand beside fellow Bengalis during difficult times.",
    "Preserve Bengali language, culture, literature and traditions.",
    "Build a stronger, more visible and socially responsible Bengali community in Lucknow.",
  ],
  quote: "Jekhanei jao, keu na keu jana-shona dekha jabei!",
  quoteBn: "যেখানেই যাও, কেউ না কেউ জানা-শোনা দেখা যাবেই!",
  belonging: [
    "Today, Bengali Adda has grown into a community of more than 850 Bengali families. But the real achievement is not the number.",
    "It is the friendships that have developed, the families that have connected, the opportunities created for local talent and the support extended to those facing difficult times.",
    "One of the most beautiful aspects of being connected through Bengali Adda is that wherever we go in Lucknow, we increasingly find someone we know.",
  ],
  vision: [
    "As Bengali Adda moves forward, our vision remains unchanged.",
    "We want to build a community where every Bengali family feels welcome, where cultural organisations support one another, where talent is encouraged and where nobody feels alone during difficult times.",
    "We firmly believe that the strength of the Bengali community does not lie in the success of any one organisation. It lies in the collective success of all those working towards a common purpose.",
  ],
  visionPledge:
    "Our objective is not to become bigger than others, but to contribute towards making the entire Bengali community stronger.",
  moreThanAGroup: [
    "Looking back, it is remarkable how a simple Facebook post and a small dinner gathering could begin a journey that now connects hundreds of families.",
    "There have been challenges, countless hours of voluntary work, generous contributions and extraordinary efforts by members who believed in the idea.",
    "Bengali Adda is not merely about organising events. It is about creating connections that last beyond those events.",
  ],
  pairs: [
    ["competition", "collaboration"],
    ["individual recognition", "collective achievement"],
    ["simply celebrating our identity", "fulfilling our responsibilities towards one another and the society we live in"],
  ] as const,
  closing: "One Bengali, standing beside another.",
};

export const pillars: { title: string; titleBn: string; text: string; href: string; accent: Festive }[] = [
  {
    title: "Culture & music",
    titleBn: "সংস্কৃতি",
    text: "Jolshaghor, Poila Baisakh, Borsha and Rabindra Sandhya evenings for established and emerging talent.",
    href: "/events#culture",
    accent: "cyan",
  },
  {
    title: "Bong Fest",
    titleBn: "বং ফেস্ট",
    text: "Our signature festival celebrating Bengali culture in the City of Nawabs, now four seasons strong.",
    href: "/events#bong-fest",
    accent: "red",
  },
  {
    title: "Language & literature",
    titleBn: "ভাষা ও সাহিত্য",
    text: "Online Bengali classes for children and four editions of our trilingual magazine, SRIJON.",
    href: "/community-work#education",
    accent: "yellow",
  },
  {
    title: "Welfare & support",
    titleBn: "পাশে আছি",
    text: "Donation drives, blanket distribution and standing beside members in times of need.",
    href: "/community-work#welfare",
    accent: "orange",
  },
  {
    title: "Festivals & gatherings",
    titleBn: "উৎসব",
    text: "Picnics, Holi Mela, Republic Day and Durga Puja pandal-hopping across Lucknow.",
    href: "/events#gatherings",
    accent: "magenta",
  },
  {
    title: "Group tours",
    titleBn: "ভ্রমণ",
    text: "Family trips to Ayodhya, Chitrakoot and Nainital that build friendships across generations.",
    href: "/events#tours",
    accent: "lime",
  },
];

export type EventItem = { title: string; venue?: string; text: string; tag: string; accent: Festive };

export const culture: EventItem[] = [
  { title: "Cultural Evening", venue: "Sheroes Hangout", text: "One of the intimate gatherings where our journey began.", tag: "Culture", accent: "cyan" },
  { title: "Bijoya Sammilani", venue: "La Martiniere College", text: "Coming together after Puja, in the spirit of Bijoya.", tag: "Festival", accent: "red" },
  { title: "Jolshaghor Season 1", venue: "Sheroes Hangout", text: "Early programmes that encouraged members to come forward and participate.", tag: "Music", accent: "cyan" },
  { title: "Poila Baisakh", venue: "Sangeet Natak Akademi", text: "Welcoming the Bengali new year with music, dance and poetry.", tag: "New Year", accent: "orange" },
  { title: "Jolshaghor Season 2", venue: "CMS Gomti Nagar", text: "As participation grew, so did the scale of our programmes.", tag: "Music", accent: "cyan" },
  { title: "Borsha Seasons 1 & 2", text: "Celebrating the monsoon through Bengali music, dance, poetry and seasonal traditions.", tag: "Seasonal", accent: "lime" },
  { title: "Rabindra Sandhya", venue: "Kaifi Azmi Auditorium", text: "Tribute to the timeless legacy of Rabindranath Tagore, including a special performance by renowned Rabindra Sangeet artist Srabani Sen.", tag: "Tagore", accent: "magenta" },
];

export const bongFest = {
  intro:
    "One of Bengali Adda's most significant initiatives has been the creation of Bong Fest, a festival dedicated to celebrating Bengali culture in the City of Nawabs.",
  history:
    "Beginning with Bong Fest Season 1 at Sangeet Natak Academy, the festival grew through Seasons 2 and 3, bringing together music, dance, fashion, art, competitions, food and community participation. Each edition strengthened the idea of presenting Bengali traditions on a larger platform while encouraging collaboration, creativity and local talent.",
  latest: {
    title: "Bong Fest Season 4",
    day: "13–15",
    month: "Nov 2026",
    venue: "UP Darshan Park, Gomti Nagar",
    highlights: [
      "Cultural performances",
      "Rupolōkhi Fashion Show",
      "Art and dance competitions",
      "Literature fest",
      "Antakshari",
      "Dhunuchi and Dhak",
      "Live concert by Ananya Sarkar and her group from Kolkata",
    ],
  },
  next: "Season 5 is coming soon. Watch this space.",
  belief:
    "Bong Fest represents our belief that culture should not merely be preserved but actively celebrated and shared with the wider society.",
};

export const gatherings: EventItem[] = [
  { title: "Group picnics", text: "Informal days out that bring families together.", tag: "Outdoor", accent: "lime" },
  { title: "Republic Day", text: "Celebrating together as a community.", tag: "Celebration", accent: "orange" },
  { title: "Holi Mela", text: "Holi Mela and Holi celebrations in a warm, welcoming atmosphere.", tag: "Festival", accent: "magenta" },
  { title: "Durga Puja Pandal-Hopping", text: "Exploring puja celebrations across Lucknow while appreciating the efforts of various Bengali organisations.", tag: "Durga Puja", accent: "red" },
];

export const tours: EventItem[] = [
  { title: "Ayodhya", text: "Travel, relax and create shared memories.", tag: "Tour", accent: "yellow" },
  { title: "Chitrakoot", text: "Journeys that strengthen relationships across generations.", tag: "Tour", accent: "yellow" },
  { title: "Nainital", text: "Beyond sightseeing: friendships made on the road.", tag: "Tour", accent: "yellow" },
];

export const education = {
  intro: "Bengali Adda has also worked to connect younger generations with their cultural roots.",
  items: [
    {
      title: "Online Bengali Language Classes",
      text: "Conducted on two occasions, encouraging children and interested members to learn and practise their mother tongue.",
    },
    {
      title: "SRIJON magazine",
      text: "Our trilingual magazine, published in four editions with Bengali, Hindi and English contributions. A platform for literature, creative writing, community stories and emerging talent.",
    },
  ],
  outro:
    "These initiatives reflect our commitment to ensuring that Bengali language, literature and cultural values remain relevant to future generations.",
};

export const welfare = {
  intro:
    "One of the strongest pillars of Bengali Adda has been the belief that a Bengali should stand beside another Bengali in times of need.",
  items: [
    { title: "Boys' Anglo Bengali Inter College", text: "A donation drive supporting an important educational institution." },
    { title: "Blanket Distribution", text: "Providing warmth and assistance to people in need during winter." },
    { title: "Support for Cancer-Affected Children", text: "A charitable initiative to help children facing serious medical challenges." },
    { title: "Books for Leelavati Munshi Nirashrit Balgriha", text: "Supporting children's education through book donations." },
    { title: "Medical Assistance for a Member", text: "Mobilising community support during a medical emergency." },
    { title: "Support for a Member's Family", text: "Extending financial and emotional assistance during difficult circumstances." },
    { title: "Stray Dog Welfare", text: "A donation initiative reflecting compassion towards animals." },
  ],
  outro:
    "These efforts demonstrate that Bengali Adda is not limited to celebrations. It also strives to be a dependable support system.",
};

export const humanitarian = {
  title: "Raising our voice for humanitarian concerns",
  text: "Bengali Adda organised a peaceful protest rally at Mahatma Gandhi Smarak, Hazratganj, expressing concern over the treatment of Hindu minorities in Bangladesh. The initiative reflected the community's willingness to stand together and express solidarity on humanitarian issues.",
};

export const audiences = [
  { title: "New to Lucknow?", text: "Bengali Adda can offer familiar faces and a welcoming community." },
  { title: "For children", text: "Opportunities to experience Bengali traditions, language and festivals." },
  { title: "For talented individuals", text: "A platform for performers, writers and artists to reach an appreciative audience." },
  { title: "For families", text: "A network of friendship and support, in good times and difficult ones." },
];

// PLACEHOLDER: the community docs do not include contact details or links.
// Replace these before going live.
export const contact = {
  placeholder: true,
  email: "hello@example.org",
  phone: "+91 00000 00000",
  whatsapp: "#",
  facebook: "#",
  instagram: "#",
};

export const rules = {
  title: "WhatsApp Group Rules & Etiquette",
  items: [
    { title: "Group Purpose", text: "This group is meant for healthy Addabazi, cultural discussions, community updates, event information, and bonding among Bengalis of the city." },
    { title: "Respect Comes First", text: "Be respectful to all members. No personal attacks, offensive language, or disrespectful comments." },
    { title: "No Political or Religious Debates", text: "To maintain harmony, avoid political arguments, controversial religious debates, or sensitive topics." },
    { title: "No Forwarded Spam", text: "Please avoid unnecessary forwards, fake news, chain messages, or unrelated viral content." },
    { title: "Photos & Videos Policy", text: "Images and videos shared in the group will be deleted after a few hours, as excessive media clutters the group and important information often goes unnoticed. Members are requested to share personal photos, reels, and videos on Facebook or Instagram instead." },
    { title: "Limited Personal Posts", text: "Please avoid frequent personal updates, so we can keep the group informative and organized." },
    { title: "Promotions & Advertisements", text: "Business promotions, services, or advertisements are allowed only through Srijon or with prior admin permission." },
    { title: "Event-Related Messages Welcome", text: "Posts related to Bengali Adda events, cultural programs, meetings, and for Bengalis of the city are welcome." },
    { title: "Language & Tone", text: "Bangla, Hindi, or English—any language is welcome, but the tone should always be polite, friendly, and inclusive." },
    { title: "No Arguments in Group", text: "If any issue arises, please resolve it personally or contact the admins. Public arguments in the group should be strictly avoided." },
    { title: "Admin’s Decision is Final", text: "Admins reserve the right to delete any post or remove any member that disturbs the decorum of the group." },
  ],
  closing: "Let’s keep Bengali Adda a warm, positive, clutter-free, and culturally rich space for everyone.",
};

// Portfolio: a record of what Bengali Adda has done, drawn from the copy above.
export const portfolio = {
  lead: "Five years of programmes, festivals, publications and welfare drives, all made possible by volunteers who believed in the idea.",
  stats: [
    { value: site.families, label: "Bengali families connected" },
    { value: "4", label: "Seasons of Bong Fest" },
    { value: "4", label: "Editions of SRIJON" },
    { value: String(welfare.items.length), label: "Welfare initiatives" },
  ],
  projects: [
    {
      title: "Bong Fest",
      titleBn: "বং ফেস্ট",
      tag: "Festival",
      accent: "red",
      text: "Our signature festival of music, dance, fashion, art, literature and food, now four seasons strong.",
      href: "/events#bong-fest",
    },
    {
      title: "Jolshaghor",
      titleBn: "জলসাঘর",
      tag: "Music",
      accent: "cyan",
      text: "Musical evenings, from Sheroes Hangout to CMS Gomti Nagar, that gave members a stage to perform.",
      href: "/events#culture",
    },
    {
      title: "Rabindra Sandhya",
      titleBn: "রবীন্দ্র সন্ধ্যা",
      tag: "Tagore",
      accent: "magenta",
      text: "A tribute to Rabindranath Tagore at Kaifi Azmi Auditorium, with a performance by Srabani Sen.",
      href: "/events#culture",
    },
    {
      title: "SRIJON magazine",
      titleBn: "সৃজন",
      tag: "Literature",
      accent: "yellow",
      text: "Our trilingual magazine in Bengali, Hindi and English, published in four editions.",
      href: "/community-work#education",
    },
    {
      title: "Bengali language classes",
      titleBn: "বাংলা শিক্ষা",
      tag: "Education",
      accent: "lime",
      text: "Online classes, held twice, that helped children learn and practise their mother tongue.",
      href: "/community-work#education",
    },
    {
      title: "Welfare drives",
      titleBn: "পাশে আছি",
      tag: "Welfare",
      accent: "orange",
      text: "Donations, blanket distribution, books for children and support for members in times of need.",
      href: "/community-work#welfare",
    },
  ] as { title: string; titleBn: string; tag: string; accent: Festive; text: string; href: string }[],
  record: [
    { title: "Cultural programmes", items: culture.map((e) => (e.venue ? `${e.title}, ${e.venue}` : e.title)) },
    { title: "Festivals & gatherings", items: gatherings.map((e) => e.title) },
    { title: "Group tours", items: tours.map((e) => e.title) },
    { title: "Welfare & support", items: welfare.items.map((e) => e.title) },
  ],
};

// PLACEHOLDER: the community docs do not describe a matrimonial service.
// This is sample copy. The committee should confirm how it works before launch.
export const matrimonial = {
  placeholder: true,
  lead: "Many families hope to find a match within the community. Bengali Adda can help Bengali families in Lucknow get to know one another, in confidence and with respect.",
  intro: [
    "With more than 850 families in our community, a familiar name is often only one introduction away.",
    "Our matrimonial corner is a voluntary, family-to-family service. We do not run a profile website or charge a fee. We simply help families who are looking connect with each other.",
  ],
  steps: [
    "A parent, guardian or the candidate contacts the matrimonial coordinators.",
    "Share a short profile privately with the coordinators. Profiles are never posted in the WhatsApp group.",
    "Coordinators share a profile only with families who are also looking, and only with consent.",
    "Families who are interested take it forward directly, at their own pace.",
  ],
  principles: [
    { title: "Consent first", text: "Nothing is shared without the agreement of the candidate and their family." },
    { title: "Privacy", text: "Profiles, photos and contact details stay with the coordinators and the families concerned." },
    { title: "Adults only", text: "The service is for candidates of legal marriageable age who are actively looking." },
    { title: "Families verify", text: "Bengali Adda makes introductions only. Families should do their own checks before going ahead." },
    { title: "No pressure", text: "Any family may say no, or step back at any time, without explanation." },
    { title: "Not in the group", text: "Please keep matrimonial requests out of the WhatsApp group, in line with our guidelines." },
  ],
  disclaimer:
    "Bengali Adda does not verify profiles and is not responsible for decisions families make. Please make your own enquiries.",
};

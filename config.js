/* ============================================================
   infyLink — edit EVERYTHING about your page in this one file.
   Change the text, swap the avatar, add or remove links.
   No build step. Save, push, done.
   ============================================================ */

const CONFIG = {
  name: "Yang Kai",
  tagline: "Solopreneur & indie builder. I build free, self-hosted open source tools — and run the projects below.",
  avatar: "assets/avatar.jpg",
  location: "Dhaka, Bangladesh",

  /* Only the socials shown as round icon buttons under your name. */
  socials: [
    { label: "GitHub", icon: "github", url: "https://github.com/zhshimul815" },
    { label: "X", icon: "x", url: "https://x.com/yang158s" },
  ],

  /* Link sections, rendered top to bottom. Each link gets one big button.
     Set "url" to "" and add a "badge" (e.g. "Coming soon") for a project
     that is not live yet — it renders as a quiet, non-clickable button. */
  sections: [
    {
      title: "My projects",
      links: [
        {
          label: "infySite",
          description: "Free web hosting — subdomain, SSL & WordPress",
          icon: "globe",
          url: "https://infysite.zhshimul815.workers.dev",
        },
        {
          label: "meetBlogging",
          description: "Guides on blogging, AI builders & side hustles",
          icon: "pen",
          url: "https://meetblogging.tech",
        },
        {
          label: "GetFundedEdu",
          description: "Verified scholarships & study-abroad research",
          icon: "grad",
          url: "",
          badge: "Coming soon",
        },
      ],
    },
    {
      title: "Open source",
      links: [
        {
          label: "All my open source projects",
          description: "The full list, with demos & GitHub links",
          icon: "code",
          url: "https://meetblogging.tech/open-source/",
        },
        {
          label: "PushKit",
          description: "Self-hosted web push notifications",
          icon: "bell",
          url: "https://meetblogging.tech/open-source/pushkit/",
        },
        {
          label: "MailSuite",
          description: "Email inbox & booking on your own domain",
          icon: "mail",
          url: "https://meetblogging.tech/open-source/mailsuite/",
        },
        {
          label: "infyOutreach",
          description: "Self-hosted cold outreach & backlink campaigns",
          icon: "send",
          url: "https://github.com/zhshimul815/infyoutreach",
        },
      ],
    },
  ],

  /* Footer line. The link is where anyone can get this page for free. */
  footer: {
    text: "This page is open source —",
    linkText: "get it free on GitHub",
    url: "https://github.com/zhshimul815/infylink",
  },
};

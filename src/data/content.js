/* ---------------------------------------------------------------
   All page copy lives here. Components stay presentational —
   edit words in this file, never inside a component.
----------------------------------------------------------------*/

export const site = {
  name: 'CheriPic',
  joinUrl: 'http://app.cheripic.com',
  signInUrl: 'http://app.cheripic.com',
  whatsappNumber: '+971 52 758 5003',
  supportEmail: 'support@cheripic.com',
  privacyUrl: '#/legal/privacy',
  termsUrl: '#/legal',
  acceptableUseUrl: '#/legal/acceptable-use',
  communityUrl: '#/legal/community-guidelines',
  safetyUrl: '#/safety',
  lawEnforcementUrl: '#/legal/law-enforcement',
  subscriptionsUrl: '#/legal/subscriptions-refunds',
  deletionPolicyUrl: '#/legal/deletion',
  deleteAccountUrl: '#/delete-account',
  availabilityUrl: '#/service-availability',
  sexualViolenceUrl: '#/legal/sexual-violence',
  contactUrl: '#/contact',
  ctaLabel: 'Join Free — Start Your Journey Today',
  ctaMicrocopy: 'Free to join. No credit card required. For adults aged 21 and over.',
  legal: 'CheriPic — a division of Cave Xpert Inc. © 2026',
  operator: 'CheriPic is operated by Cave Xpert Inc., a Delaware-incorporated company.',
};

/**
 * Referral landing page (#/r/<CODE>) — the link members share from the app's
 * Invite & Earn screen. appStoreUrl: paste the App Store link once the iOS app
 * is live (until then the button shows "Coming soon").
 */
export const referral = {
  title: 'Join CheriPic',
  eyebrow: 'Invite & Earn',
  invitedEyebrow: 'A friend invited you',
  subtitle: 'Build meaningful connections with clarity, safety and purpose. Download the app to get started — it’s free to join.',
  codeLabel: 'Your friend’s referral code',
  codeHint: 'Enter this code in the app when it asks “Have a referral code?” — right after you sign in with your email.',
  appStoreUrl: '',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.cheripic.app',
  steps: [
    { title: 'Download CheriPic', body: 'Get the app from the App Store or Google Play.' },
    { title: 'Sign in with your email', body: 'We send you a one-time code — no password needed.' },
    { title: 'Enter the referral code', body: 'Type your friend’s code on “Have a referral code?”, then finish your profile.' },
  ],
  pillars: ['Verified members', 'Purposeful connections', 'Personal growth'],
  fine: 'For adults aged 21 and over. Referral codes can only be added while creating a new account.',
};

/** Footer policy links, in display order. Every page opens without signing in. */
export const footerLinks = [
  { label: 'Terms of Service', href: site.termsUrl },
  { label: 'Privacy Policy', href: site.privacyUrl },
  { label: 'Acceptable Use Policy', href: site.acceptableUseUrl },
  { label: 'Community Guidelines', href: site.communityUrl },
  { label: 'Safety & Child Protection', href: site.safetyUrl },
  // { label: 'Sexual Violence', href: site.sexualViolenceUrl },
  { label: 'Law Enforcement Guidelines', href: site.lawEnforcementUrl },
  { label: 'Subscriptions & Refunds', href: site.subscriptionsUrl },
  { label: 'Delete Account', href: site.deleteAccountUrl },
  { label: 'Service Availability & Regional Terms', href: site.availabilityUrl },
  { label: 'Contact Us', href: site.contactUrl },
];

/** Copy for the pre-launch overlay every Join CTA opens. */
export const comingSoon = {
  eyebrow: 'Coming Soon',
  titleLead: 'Something Rare Is',
  titleAccent: 'Taking Shape.',
  body: 'We are building CheriPic with the care this deserves. Early access opens shortly — you will be among the first to know.',
  contact: 'For any enquiries',
};

export const hero = {
  eyebrow: 'Relationship Intelligence',
  headlineLead: 'Tired of the same',
  headlineAccent: ' relationship patterns?',
  subheadLead: "It's time to build",
  subheadAccent: 'Relationship Intelligence.',
  sub: 'CheriPic is a Relationship Intelligence Platform for adults aged 21 and over. Singles can prepare for intentional romantic introductions. Engaged and married members can keep introductions switched off and focus on reflection and relationship growth as these features become available.',
  notice: [
    'CheriPic is a Relationship Intelligence Platform for adults aged 21 and over.',
    'Singles can prepare for intentional romantic introductions. Engaged and married members can keep introductions switched off and focus on reflection and relationship growth.',
    'Our journey is simple: Prepare → Connect → Grow Together.',
    'Features and partner offers vary by membership and country.',
  ],
  cards: [
    {
      id: 'what-is-ri',
      icon: 'bulb',
      title: 'What is Relationship Intelligence?',
      body: 'Relationship Intelligence is the practice of understanding your patterns, assessing your choices and communicating intentionally before and during a romantic relationship.',
    },
    {
      id: 'not-a-dating-app',
      icon: 'infinityHeart',
      titleLead: '',
      titleAccent: 'More than',
      titleTrail: 'a dating app.',
      body: 'CheriPic is a Relationship Intelligence Platform offering intentional romantic introductions for singles, with tools for relationship growth in development.',
      tagline: 'Clarity Before Connection.',
      taglineMicrocopy: 'Prepare → Connect → Grow Together.',
      taglineMicroCopy2: 'Features and partner offers vary by membership and country.',
    },
  ],
};

export const video = {
  badge: 'Watch — 83 sec',
  caption: '"Why good people keep ending up with the wrong ones."',
  /** Drop an embed or MP4 URL here to enable the player. */
  src: 'https://www.youtube.com/embed/UAx4HDNpJE4?rel=0&modestbranding=1',
  ctaLabel: 'Join Free — Build Your Relationship Intelligence',
  trust: [
    {
      id: 'patterns',
      title: 'Understand Your Patterns',
      body: 'Discover why the same challenges keep showing up and how to break them.',
    },
    {
      id: 'red-flags',
      title: 'Recognize Red Flags Earlier',
      body: 'Learn to identify unhealthy behaviours before you invest emotionally.',
    },
    {
      id: 'communication',
      title: 'Improve Communication',
      body: 'Gain tools to have healthier conversations and resolve recurring conflicts.',
    },
    {
      id: 'strengthen',
      title: 'Strengthen Your Current Relationship',
      body: 'Rebuild trust, deepen emotional connection, and grow together.',
    },
    {
      id: 'ai-guidance',
      title: 'Get Personalized AI Guidance',
      body: 'CheriAI helps you reflect, grow, and make wiser relationship decisions.',
    },
    {
      id: 'verified',
      title: 'Connect with Verified, Serious-Minded People',
      body: 'A safe, premium space for people who value long-term commitment, such as marriage.',
    },
    {
      id: 'readiness',
      title: 'Build Relationship Readiness',
      body: 'Take a free assessment to understand where you are and how to grow.',
    },
  ],
};

export const pain = {
  eyebrow: "You're not alone",
  title: "You're not the problem.",
  titleAccent: 'You just need deeper understanding.',
  ctaLabel: 'Join Free — Build Your Relationship Intelligence',
  items: [
    {
      id: 'patterns',
      title: 'You keep experiencing the same painful patterns',
      body: 'Different people, similar outcomes. You start hopeful, but end up feeling disappointed, confused, or hurt again.',
    },
    {
      id: 'conflict',
      title: 'You struggle to communicate without conflict',
      body: 'Conversations turn into misunderstandings, and you feel unheard, frustrated, or emotionally disconnected.',
    },
    {
      id: 'decisions',
      title: "You're unsure if you're making the right decisions",
      body: "You worry about red flags, emotional unavailability, or investing in someone who isn't truly aligned with your values and future goals.",
    },
    {
      id: 'stronger',
      title: 'You want a stronger, more fulfilling relationship',
      body: "Whether you're single, getting to know someone, or married, you want clarity, deeper connection, and a future built on trust, respect and shared commitment.",
    },
  ],
  closerLead: "You're not alone.",
  closer: "Better relationships start with understanding — and that's what CheriPic is here for.",
};

export const howItWorks = {
  eyebrow: 'How CheriPic works',
  title: 'Built to protect your time, your identity, and your heart.',
  steps: [
    {
      id: 'verified',
      icon: 'shieldCheck',
      title: 'Verified',
      body: 'Every profile is checked. Real people only — no fakes, no bots, no catfish.',
    },
    {
      id: 'readiness',
      icon: 'checkCircle',
      title: 'Readiness Check',
      body: 'A short, free assessment shows where you stand — and matches you with people just as ready as you.',
    },
    {
      id: 'connections',
      icon: 'chat',
      title: 'Real Connections',
      body: 'Meet people who actually want the same thing you do. No more dead-end chats.',
    },
  ],
};

export const perks = {
  eyebrowLead: "More",
  eyebrowAccent: 'NOT',
  eyebrowTrail: 'a dating app',
  title: "Here's what ",
  titleAccent: 'CheriPic brings you.',
  intro:
    'Intentional romantic introductions. Greater self-understanding. A clearer path to meaningful relationships - with more tools for growth on the way',
  ctaLabel: 'Join Free — Start Your Journey Today',
  items: [
    {
      id: 'community',
      icon: 'users',
      title: 'Intentional Connections. Verified Identities.',
      body: 'Discover identity-verified singles seeking a serious romantic relationship. Express interest, connect when it is mutual, and get to know each other in your private Red Room.',
    },
    {
      id: 'patterns',
      icon: 'chart',
      title: 'Understand Yourself. Recognize Your Patterns.',
      body: 'Start with a relationship readiness assessment to reflect on your choices, communication, and expectations. Build self-awareness before your next romantic connection.',
    },
    {
      id: 'guidance',
      icon: 'sparkle',
      title: 'Reflect and Grow with CheriAI',
      body: 'Explore relationship questions with CheriAI, our developing AI support feature. Start with reflection and conversation prompts, with more personalized guidance being developed over time.',
    },
    {
      id: 'every-stage',
      icon: 'heart',
      title: 'Your Romantic Relationship Journey',
      body: 'Whether you are single, dating, or married, relationship readiness starts with self-awareness. Explore intentional introductions if you are single, with more tools for growth as a couple being developed.',
    },
    {
      id: 'privacy',
      icon: 'lock',
      title: 'Privacy You Can Understand',
      body: 'Know how your information is used and what you share with other members. Read our Privacy Policy for details.',
    },
    {
      id: 'partners',
      icon: 'building',
      title: 'Shared Experiences with CheriPass',
      body: 'Explore offers from our growing network of selected partners, with availability currently limited to participating locations. Discover opportunities to spend meaningful time together, with more partners and experiences added as we grow.',
      // highlight: true,
    },
  ],
};

export const pricing = {
  eyebrow: 'Membership',
  title: 'Start with clarity. Grow at your pace.',
  subtitle: 'Join free. Upgrade when you’re ready for more.',
  intro: 'For singles seeking connection, and those nurturing the relationship they have.',
  plans: [
    {
      id: 'free',
      name: 'Free',
      price: 'USD 0',
      period: '/ month',
      note: 'No credit card required.',
      tagline: 'A thoughtful place to begin.',
      features: [
        'Relationship readiness reflection',
        'Limited conversations with CheriAI',
        'Up to 2 active introductions at a time',
        'Selected CheriPass offers, where available',
        'Keep Connect off for reflection and shared perks',
      ],
      ctaLabel: 'Join Free',
      microcopy: 'Create your free account.',
    },
    {
      id: 'premium-lite',
      name: 'Premium Lite',
      price: 'USD 24.99',
      period: '/ month',
      note: 'Billed monthly.',
      /** Auto-renewal terms shown directly under the purchase button. */
      renewal: {
        text: 'USD 24.99 per month. Renews automatically until cancelled. Cancel future renewals through Manage Subscription.',
        linkLead: 'See our',
        linkLabel: 'Subscription, Cancellation & Refund Policy',
        linkTrail: 'before purchasing.',
      },
      tagline: 'More room for reflection and connection.',
      features: [
        'Everything in Free, plus',
        'More conversations with CheriAI',
        'Up to 5 active introductions at a time',
        'Access to additional eligible CheriPass offers',
        'For singles, dating and married members',
      ],
      ctaLabel: 'Join Free',
      microcopy: 'Upgrade to Premium Lite when you’re ready.',
      /** Opens selected; the visitor can pick another. */
      defaultSelected: true,
    },
    {
      id: 'premium',
      name: 'Premium',
      badge: 'Coming soon',
      price: '$59.99',
      period: '/ month',
      note: 'Planned price. Not available for purchase.',
      tagline: 'More personalised possibilities.',
      features: [
        'Planned: everything in Premium Lite, plus',
        'More preference controls',
        'Up to 15 active introductions at a time',
        'Expanded CheriAI and optional Trust Radar',
        'Connection reviews and retreat opportunities',
      ],
      ctaLabel: 'Coming Soon',
      /** Not purchasable yet — renders an inert ghost button. */
      ctaDisabled: true,
      microcopy: 'Features subject to development and testing.',
    },
  ],
  disclaimers: [
    'Introductions are for eligible singles and depend on member availability. Limits are active introductions, not guaranteed weekly totals.',
    'CheriAI usage is limited. Partner purchases, retreats and travel cost extra; availability and partner terms apply.',
    'AI support does not guarantee compatibility, trustworthiness or safety.',
  ],
  footerLine: 'Clarity Before Connection · Prepare → Connect → Grow Together',
};

export const cheriAi = {
  eyebrow: 'Meet CheriAI',
  title: 'A space to reflect.',
  /**   keeps "A clearer" together so the lone "A" never ends a line. */
  titleAccent: 'A clearer way forward.',
  ctaLabel: 'Join Free — Start Your Journey Today',
  /** `**bold**` spans are rendered as <strong> by the Rich component. */
  body: [
    'Relationship advice is everywhere. Taking time to reflect on your choices, expectations, and communication is where **greater self-awareness can begin.**',
    "CheriAI is CheriPic's developing AI support feature for romantic relationships. Start with **relationship questions, reflection, and conversation prompts** as you explore what matters to you.",
    'Whether you are single, dating, engaged, or married, use CheriAI as a starting point for reflection. More personalized guidance and tools for ongoing growth are being developed over time.',
  ],
  disclaimer: 'AI responses can be mistaken. CheriAI does not replace professional counselling.',
  pillars: [
    { id: 'reflect', lead: 'Reflect', trail: 'on your choices' },
    { id: 'explore', lead: 'Explore', trail: 'relationship questions' },
    { id: 'consider', lead: 'Consider', trail: 'your next step' },
  ],
  panelLabel: 'CheriAI · Always here',
  conversation: [
    {
      id: 'q1',
      from: 'user',
      text: 'I keep feeling unheard when I try to explain my feelings. How can I change that?',
    },
    {
      id: 'a1',
      from: 'ai',
      tag: 'CheriAI',
      text: 'From your earlier assessment, I noticed you tend to hold back when conversations become emotionally difficult. Let’s try a simple approach: use "I feel… when… because… and I need…" to express yourself clearly and calmly. I can guide you through a real situation and check in afterward to see how it went.',
    },
  ],
  footnote: 'Available anytime. Judgment-free.',
};

export const finalCta = {
  eyebrow: 'Clarity before connection',
  title: 'Your Next Chapter',
  titleAccent: 'Starts with Clarity.',
  ctaLabel: 'Join Free — Start Your Journey Today',
  body: [
    'Understand yourself. Be clear about what you want. Meet identity-verified singles seeking a serious romantic relationship.',
    'Start with a relationship readiness assessment, explore intentional introductions, and connect through mutual interest. More tools for relationship growth are being developed as CheriPic grows.',
  ],
  microcopy: 'Free to join. No credit card required. For adults aged 21 and over.',
};

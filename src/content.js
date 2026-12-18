export const person = {
  name: 'Animesh Shrestha',
  email: 'ashrestha7@gsu.edu',
  city: 'Atlanta, Georgia',
  cv: '/assets/Animesh_CV.pdf',
  github: 'https://github.com/Animeshav14',
  linkedin: 'https://www.linkedin.com/in/animeshshr/',
};

export const penn = {
  where: 'University of Pennsylvania, Leonard Davis Institute & Wharton',
  program: 'Summer Undergraduate Mentored Research (SUMR)',
  profile: 'https://ldi.upenn.edu/education/penn-ldi-training-programs/sumr/sumr-scholars/animesh-shrestha/',
  mentors: 'Claudio Lucarelli (Wharton) and Divya Pandey (Penn Medicine)',
  when: 'May – Aug 2026',
};

export const writing = [
  {
    title: 'Keynesian Economics and Its Influence on U.S. Economic Policy',
    venue: 'Research paper',
    when: 'Dec 2025',
    summary: 'How Keynesian theory has shaped fiscal and monetary policy decisions in the United States.',
    href: 'https://drive.google.com/file/d/1wLSfM4lM7SYYrhLIzq4xkYsZZhbKpTZ6/view',
    kind: 'PDF',
  },
  {
    title: 'Nowcasting U.S. Recession Risk with the Yield Curve and Machine Learning',
    venue: 'Research memo',
    when: 'Nov 2025',
    summary: 'A comparison of logistic regression and a random forest using the Treasury spread.',
    href: 'https://github.com/Animeshav14/recession-nowcasting/blob/main/memo/memo.pdf',
    kind: 'PDF',
  },
  {
    title: 'The Digital Payment System in Nepal: From Cash to Cashless Economy',
    venue: 'Nepal Economic Forum',
    when: 'Nov 2023',
    summary: 'How policy and gaps in infrastructure shaped the adoption of digital payments in Nepal.',
    href: 'https://nepaleconomicforum.org/the-digital-payment-system-in-nepal-from-cash-to-cashless-economy/',
    kind: 'Article',
  },
];

export const poster = '/assets/shrestha_animesh_rimmes_poster.pdf';
export const memo = writing.find((w) => w.venue === 'Research memo');
export const repo = person.github + '/recession-nowcasting';
export const did = '/lab/difference-in-differences';
export const studies = [
  {
    slug: 'trade',
    method: 'Staggered adoption, event studies and sensitivity to departures from parallel trends.',
    title: 'U.S. free trade agreements and multinational activity',
    role: 'Research assistant',
    context: 'Georgia State University',
    mentor: 'Soojin Kim',
    question:
      'When a trade agreement takes effect, do U.S. multinationals change where they invest and hire?',
    contribution:
      'I reconstructed industry data from historical BEA tables and estimated event studies around the dates agreements took effect.',
    links: [['DiD simulator', did]],
  },
  {
    slug: 'health-ppp',
    method: 'Fisher and EKS indices for 26 countries.',
    title: 'Comparing health care prices across countries',
    role: 'SUMR scholar',
    context: 'University of Pennsylvania',
    mentor: 'Claudio Lucarelli',
    question:
      'When one country spends more on health care, how much of the gap reflects higher prices and how much reflects more care?',
    contribution:
      'I used OECD data for 26 countries to build and validate a purchasing power parity index for health services.',
    links: [['Penn LDI profile', penn.profile]],
  },
  {
    slug: 'yield-curve',
    method: 'Logistic regression and random forests with monthly Treasury data.',
    title: 'Forecasting recessions with the yield curve',
    role: 'Independent research',
    context: 'November 2025',
    question:
      'How much can the difference between long and short Treasury rates tell us about recession risk a year ahead?',
    contribution:
      'I compared forecasts from logistic regression and a random forest using the spread as the only predictor.',
    links: [
      ['Memo (PDF)', memo.href],
      ['Project data', repo],
    ],
  },
  {
    slug: 'nepali-diaspora',
    method: 'American Community Survey microdata, 2007–2020.',
    title: 'Nepali immigrants in the United States',
    role: 'RIMMES researcher',
    context: 'Georgia State University',
    mentor: 'Yichuan Zhao',
    question:
      'How do education, occupations and income vary across South Asian immigrant communities in the United States?',
    contribution:
      'I analyzed American Community Survey microdata and presented our poster at Georgia State’s Undergraduate Research Conference.',
    links: [['Poster (PDF)', poster]],
  },
];
export const presentations = [
  {
    title: 'Prices, Resources, and Redistribution in International Healthcare Comparisons',
    when: 'Summer 2026',
    venue: 'Penn LDI SUMR Research Symposium',
    href: penn.profile,
    kind: 'Program record',
  },
  {
    title: 'Nepalese Population in the United States: A Demographic and Socioeconomic Analysis',
    when: 'April 2025',
    venue: 'Georgia State Undergraduate Research Conference',
    href: poster,
    kind: 'Poster PDF',
  },
];
export const navigation = ['Research', 'Lab', 'Writing', 'About'];
export const legacy = {
  questions: '/research',
  research: '/research',
  fta: '/research/trade',
  diaspora: '/research/nepali-diaspora',
  'health-ppp': '/research/health-ppp',
  'yield-curve': '/research/yield-curve',
  'mental-models': '/research#mental-models',
  nowcasting: '/research/yield-curve',
  writing: '/writing',
  experience: '/about#experience',
  leadership: '/about#leadership',
  education: '/about#education',
  news: '/about#news',
  projects: '/research#projects',
  pmg: '/research#pmg',
  'monte-carlo': '/research#monte-carlo',
  'debt-relief': '/research#debt-relief',
  skills: '/about#skills',
  certifications: '/about#skills',
};

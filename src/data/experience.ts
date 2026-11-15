// Where Vamsi has worked and studied, from the live site's data, updated with his answers of
// 14 November 2026. Keep employer, client and university relationships exact (DESIGN.md).
// `start` and `end` are 'YYYY-MM' and drive the log strip beside each entry; `end: null` is now.
// `placeholder` marks an entry whose details are still to come; it renders highlighted and blocks release.

export type Entry = {
  org: string;
  role: string;
  when: string;
  where: string;
  start: string;
  end: string | null;
  note?: string;
  url?: string;
  placeholder?: string;
};

export const experience: Entry[] = [
  {
    org: 'AECOM',
    role: 'Software Engineer, AI for engineering',
    when: '2025 to now',
    where: 'London',
    start: '2025-10', // not confirmed
    end: null,
    url: 'https://aecom.com',
    placeholder: 'AECOM: exact title, start date and what can be said publicly about the work',
  },
  {
    org: 'IBM Research with UCL',
    role: 'Software Engineer',
    when: 'Jun to Sep 2025',
    where: 'London',
    start: '2025-06',
    end: '2025-09',
    note: 'Designed the architecture for an AI-driven system that remediates legacy code: agentic workflows in LangGraph, vLLM for inference, JaCoCo for test coverage.',
  },
  {
    org: 'University College London',
    role: 'Computer Science Student Ambassador',
    when: 'Jan to Sep 2025',
    where: 'London',
    start: '2025-01',
    end: '2025-09',
    note: 'Spoke for UCL at outreach events and helped run workshops and seminars.',
  },
  {
    org: 'Accenture, client: Cigna',
    role: 'Associate Software Engineer',
    when: 'Aug 2022 to May 2024',
    where: 'Hyderabad',
    start: '2022-08',
    end: '2024-05',
    note: 'Built an automated claims workflow that works out payments across pharmacy claims, with the test strategy and ETL automation around it, on AWS.',
  },
  {
    org: 'Blobcity',
    role: 'AI Intern',
    when: 'Jul to Sep 2021',
    where: 'Remote',
    start: '2021-07',
    end: '2021-09',
    note: 'Wrote machine learning and deep learning model templates with the data science team, published on GitHub.',
  },
];

export const education: Entry[] = [
  { org: 'University College London', role: 'MSc Software Systems Engineering', when: '2024 to 2025', where: 'London', start: '2024-09', end: '2025-09' },
  { org: 'GITAM (Deemed to be University)', role: 'B.Tech Computer Science', when: '2018 to 2022', where: 'Visakhapatnam', start: '2018-06', end: '2022-06' },
];

// Smaller projects, linked straight to their repositories.
export const otherProjects = [
  { name: 'Zoom Bot', href: 'https://github.com/vmc99/glearn-zoom-bot', note: 'Joined my scheduled online classes for me and reported to Discord. The whole 2022 CSE cohort at GITAM ended up using it during COVID-19.', stack: ['Python', 'Selenium', 'OpenCV', 'SQLite'] },
  { name: 'Unmasking Human Faces', href: 'https://github.com/vmc99/Mini-Project', note: 'A deep learning model that removes a face mask and paints in the face underneath.', stack: ['PyTorch', 'Detectron2', 'GANs'] },
  { name: 'Digit Recognizer', href: 'https://github.com/vmc99/digit-recognizer-mnist-app', note: 'Draw a digit on a canvas and it tells you which one, with the odds for each.', stack: ['PyTorch', 'Streamlit'] },
  { name: 'Pixely', href: 'https://github.com/vmc99/Pixely-Image-Modifier', note: 'Image filters and backgrounds in the browser, plus hiding messages inside images.', stack: ['JavaScript', 'Steganography'] },
];

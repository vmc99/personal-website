// Where Vamsi has worked and studied, from the live site's data, updated with his answers of
// 14 and 16 November 2026. Just the place, role, team, dates and location: what the work involved
// is on LinkedIn and the résumé. Keep employer, client and university relationships exact (DESIGN.md).
// `start` and `end` are 'YYYY-MM' and draw the months in the strip beside each entry; `end: null`
// is now. `placeholder` marks an entry with something still to confirm; its dates render
// highlighted and block release.

export type Entry = {
  org: string;
  role: string;
  team?: string;
  when: string;
  where: string;
  start: string;
  end: string | null;
  url?: string;
  placeholder?: string;
};

export const experience: Entry[] = [
  {
    org: 'AECOM',
    role: 'Software Engineer',
    team: 'AI for engineering',
    when: '2025 to now',
    where: 'London',
    start: '2025-10', // not confirmed
    end: null,
    url: 'https://aecom.com',
    placeholder: 'AECOM: start month (the strip assumes October 2025)',
  },
  { org: 'IBM Research with UCL', role: 'Software Engineer', when: 'Jun to Sep 2025', where: 'London', start: '2025-06', end: '2025-09' },
  { org: 'University College London', role: 'Computer Science Student Ambassador', when: 'Jan to Sep 2025', where: 'London', start: '2025-01', end: '2025-09' },
  { org: 'Accenture', role: 'Associate Software Engineer', team: 'Client: Cigna', when: 'Aug 2022 to May 2024', where: 'Hyderabad', start: '2022-08', end: '2024-05' },
  { org: 'Blobcity', role: 'AI Intern', when: 'Jul to Sep 2021', where: 'Remote', start: '2021-07', end: '2021-09' },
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

// Site-wide settings. Edit these first.
export const site = {
  name: 'Sailesh', // TODO: your display name
  handle: 'werewolf-65',
  role: 'L3 Solutions Engineer', // e.g. "Software engineer"
  company: 'Guardsix',
  city: 'Kathmandu',
  // One sentence for the homepage hero. Wrap the highlighted phrase in [[ ]].
  hello: "I like troubleshooting.",
  portraitAlt: 'The man in question. Although I have a longer hair now.', // describe your photo for screen readers
  description: 'Work, photographs, travel stories, poems, and what I’m reading and watching.',

  blogUrl: 'https://werewolf-13.medium.com/',
  mediumFeed: 'https://medium.com/feed/@werewolf-13',

  links: {
    instagram: 'https://www.instagram.com/corazon__clickz/',
    github: 'https://github.com/werewolf-65',
    // linkedin: 'https://www.linkedin.com/in/…',
    // email: 'mailto:…',
  },

  // Skills on /work, grouped. Keep each list short.
  skills: {
    Languages: ['Bash','Python','C','Java'],
    Tools: ['strace', 'async-profiler','visualvm','arthas','gdb','jdb'],
    //Practices: ['[Practice]', '[Practice]'],
  } as Record<string, string[]>,
};

// Menu: jump links to the sections of the page, then the blog.
export const nav = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#photos', label: 'Photos' },
  // { href: '#travel', label: 'Travel' },
  // { href: '#poems', label: 'Poems' },
  { href: '#shelf', label: 'Shelf' },
  { href: site.blogUrl, label: 'Blog', external: true },
];

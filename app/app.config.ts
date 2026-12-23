export default defineAppConfig({
  global: {
    picture: {
      dark: '/assets/images/about.jpg',
      light: '/assets/images/about.jpg',
      alt: 'My profile picture'
    },
    meetingLink: 'https://cal.com/aghiljosecareer/15min',
    bookingOptions: [
      {
        minutes: 15,
        label: '15 min',
        subtitle: 'Quick intro & chat',
        url: 'https://cal.com/aghiljosecareer/15min'
      },
      {
        minutes: 30,
        label: '30 min',
        subtitle: 'Role discussion & technical chat',
        url: 'https://cal.com/aghiljosecareer/30min'
      },
      {
        minutes: 60,
        label: '60 min',
        subtitle: 'Deep dive, architecture or mentoring',
        url: 'https://cal.com/aghiljosecareer/60min'
      }
    ],
    email: 'career@aghiljose.com',
    available: true
  },
  ui: {
    colors: {
      primary: 'blue',
      neutral: 'neutral'
    },
    pageHero: {
      slots: {
        container: 'py-18 sm:py-24 lg:py-32',
        title: 'mx-auto max-w-xl text-pretty text-3xl sm:text-4xl lg:text-5xl',
        description: 'mt-2 text-md mx-auto max-w-2xl text-pretty sm:text-md text-muted'
      }
    }
  },
  footer: {
    credits: `All rights reserved © ${new Date().getFullYear()}`,
    colorMode: false,
    links: [{
      'icon': 'i-simple-icons-medium',
      'to': 'https://medium.com/@aghiljv',
      'target': '_blank',
      'rel': 'noopener noreferrer',
      'aria-label': 'Medium'
    }, {
      'icon': 'i-simple-icons-linkedin',
      'to': 'https://www.linkedin.com/in/aghil-jose/',
      'target': '_blank',
      'rel': 'noopener noreferrer',
      'aria-label': 'Linkedin'
    }, {
      'icon': 'i-simple-icons-github',
      'to': 'https://github.com/aghiljv',
      'target': '_blank',
      'rel': 'noopener noreferrer',
      'aria-label': 'GitHub'
    }]
  }
})

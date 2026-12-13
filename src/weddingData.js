
import weddingCouple from './assets/wedding-couple.png';

export const weddingDetails = {
  groom: 'Vishal',
  bride: 'Vaishnavi',

  weddingDate: '2027-02-28',
  weddingTime: '11:00 AM',

  invitationMessage:
    'We joyfully invite you to celebrate the beginning of our forever.',

  website: {
    navbarSubtitle: 'Wedding Invitation',
    heroLabel: 'THE WEDDING INVITATION',
    welcomeText: 'Together with our families',
    saveDateButton: 'Save the Date',
    eventsHeading: 'Wedding Celebrations',
    directionsLabel: 'Get Directions',
    directionsHint: 'Scroll down to find venue locations',
    countdownHeading: 'The Big Day Awaits',
    countdownMessage: 'Counting every moment until we say "I do"',
    venueWelcome: 'Celebrate With Us',
    venueHeading: 'Our Wedding Locations',
    venueDescription: 'We look forward to celebrating these special moments with you.',
    footerText: 'Made with love ❤️'
  },

  image: weddingCouple,

  events: [
    {
      id: 1,
      name: 'Haldi Ceremony',
      icon: '🌼',
      date: '2027-02-24',
      time: '7:00 PM',
      venueId: 3,
      type: 'home'
    },
    {
      id: 2,
      name: 'Mehendi Ceremony',
      icon: '🌿',
      date: '2027-02-26',
      time: '7:00 PM',
      venueId: 4,
      type: 'home'
    },
    {
      id: 3,
      name: 'Wedding Ceremony',
      icon: '💍',
      date: '2027-02-28',
      time: '11:00 AM',
      venueId: 1,
      type: 'wedding'
    },
    {
      id: 4,
      name: 'Reception',
      icon: '✨',
      date: '2027-03-02',
      time: '8:00 PM',
      venueId: 2,
      type: 'reception'
    }
  ],

  venues: [
    {
      id: 3,
      name: 'Home Sweet Home',
      location: 'Digras, Maharashtra'
    },
    {
      id: 4,
      name: 'Home Sweet Home',
      location: 'Digras, Maharashtra'
    },
    {
      id: 1,
      title: 'THE WEDDING',
      icon: '💍',
      name: 'Ganraj Function Hall',
      location: 'Bhokar, Maharashtra',
      mapLink: 'https://www.google.com/maps/search/?api=1&query=Ganraj+Function+Hall+Bhokar',
      buttonLabel: 'View Wedding Location'
    },
    {
      id: 2,
      title: 'THE RECEPTION',
      icon: '✨',
      name: 'Ayushaman Hall',
      location: 'Digras, Maharashtra',
      mapLink: 'https://maps.app.goo.gl/c2qkWrucGmoa5hwaA',
      buttonLabel: 'View Reception Location'
    }
  ]
};

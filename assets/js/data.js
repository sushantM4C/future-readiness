/* ==========================================================================
   Future Readiness — shared content
   Edit copy, themes and links here. Nothing else needs to change.
   ========================================================================== */

/* 👉 REPLACE with the live Google Form link before launch */
const SHARE_FORM_URL = 'https://forms.gle/REPLACE-WITH-YOUR-FORM-ID';

/* The five domains ------------------------------------------------------- */
const DOMAINS = [
  {
    id: 'agency',
    name: 'Agency',
    color: '#F59A3D',
    blurb: 'The belief and capacity to take action to shape one\u2019s own life and contribute to the world.',
    full: 'A young person who exercises agency can make informed choices, act on their aspirations, and influence the circumstances around them.',
    tags: ['Confidence', 'Leadership', 'Creativity']
  },
  {
    id: 'awareness',
    name: 'Awareness',
    color: '#00B1FF',
    blurb: 'Understanding oneself, others, and the broader systems shaping society.',
    full: 'This includes self-awareness, empathy, and social and civic understanding \u2014 knowing not only who you are, but how the world around you works.',
    tags: ['Critical Thinking', 'Empathy']
  },
  {
    id: 'connectedness',
    name: 'Connectedness',
    color: '#38C68B',
    blurb: 'The quality of relationships a child builds with themselves, peers, educators, and communities.',
    full: 'These relationships are the social fabric that makes learning and wellbeing possible in the first place.',
    tags: ['Communication', 'Collaboration']
  },
  {
    id: 'wellbeing',
    name: 'Well-being',
    color: '#FFCB37',
    blurb: 'A state of holistic physical and mental health that allows students to flourish and engage fully.',
    full: 'Well-being operates both as an outcome of good schooling and as a condition for learning to happen at all.',
    tags: ['Mental Health', 'Sports']
  },
  {
    id: 'mastery',
    name: 'Mastery',
    color: '#C1EBF4',
    blurb: 'The academic knowledge and foundational skills necessary to navigate the world.',
    full: 'Including literacy and numeracy \u2014 the foundations that open the door to all further learning.',
    tags: ['Financial Literacy', 'Life Skills', 'Problem Solving']
  }
];

/* Campaign themes → the twelve game pieces -------------------------------- */
const THEMES = [
  { name: 'Communication',      icon: '\u{1F4AC}', domain: 'connectedness' },
  { name: 'Confidence',         icon: '\u{1F31F}', domain: 'agency' },
  { name: 'Creativity',         icon: '\u{1F3A8}', domain: 'agency' },
  { name: 'Critical Thinking',  icon: '\u{1F50D}', domain: 'awareness' },
  { name: 'Mental Health',      icon: '\u{1F49A}', domain: 'wellbeing' },
  { name: 'Leadership',         icon: '\u{1F9ED}', domain: 'agency' },
  { name: 'Collaboration',      icon: '\u{1F91D}', domain: 'connectedness' },
  { name: 'Sports',             icon: '\u26BD',     domain: 'wellbeing' },
  { name: 'Financial Literacy', icon: '\u{1F4B0}', domain: 'mastery' },
  { name: 'Empathy',            icon: '\u{1F49B}', domain: 'awareness' },
  { name: 'Problem Solving',    icon: '\u{1F9E9}', domain: 'mastery' },
  { name: 'Life Skills',        icon: '\u{1F392}', domain: 'mastery' }
];

/* Placeholder stories — swap for real submissions ------------------------- */
const STORIES = [
  {
    art: 'assets/img/illus-7.png',
    tag: 'Confidence',
    title: 'School taught me the answers. It never taught me to raise my hand.',
    text: 'A reflection on the gap between knowing something and believing you are allowed to say it out loud.',
    by: 'Story placeholder \u00b7 replace with a real submission'
  },
  {
    art: 'assets/img/illus-4.png',
    tag: 'Collaboration',
    title: 'The group project I dreaded became the skill I use every day.',
    text: 'On learning that working with people you did not choose is not a detour from the work \u2014 it is the work.',
    by: 'Story placeholder \u00b7 replace with a real submission'
  },
  {
    art: 'assets/img/illus-3.png',
    tag: 'Life Skills',
    title: 'I could solve for x. I could not open a bank account.',
    text: 'What happens when a strong academic foundation meets a world that asks entirely different questions.',
    by: 'Story placeholder \u00b7 replace with a real submission'
  }
];

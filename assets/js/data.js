/* ==========================================================================
   Future Readiness — content
   Everything editable lives in this file.
   ========================================================================== */

const SHARE_FORM_URL = 'https://forms.gle/3pfGg8tM3wnVAJq76';

const SOCIALS = [
  { name: 'Instagram', url: 'https://www.instagram.com/mantra4change/',       handle: '@mantra4change' },
  { name: 'LinkedIn',  url: 'https://www.linkedin.com/company/mantra4change', handle: 'Mantra4Change' },
  { name: 'Twitter',   url: 'https://twitter.com/mantra4change',              handle: '@mantra4change' },
  { name: 'Facebook',  url: 'https://www.facebook.com/mantra4change',         handle: 'Mantra4Change' },
  { name: 'YouTube',   url: 'https://www.youtube.com/@Mantra4Change/videos',  handle: '@Mantra4Change' }
];

/* ---------------------------------------------------------------------------
   The five domains
   --------------------------------------------------------------------------- */
const DOMAINS = [
  {
    id: 'agency',
    name: 'Agency',
    color: '#F59A3D',
    icon: 'assets/img/icon-agency.png',
    blurb: 'The belief and capacity to take action to shape one\u2019s own life and contribute to the world.',
    full: 'A young person who exercises agency can make informed choices, act on their aspirations, and influence circumstances around them.',
    themes: ['Confidence', 'Leadership', 'Creativity', 'Decision Making', 'Taking Initiative', 'Goal Setting', 'Speaking Up']
  },
  {
    id: 'awareness',
    name: 'Awareness',
    color: '#00B1FF',
    icon: 'assets/img/icon-awareness.png',
    blurb: 'The ability to understand oneself, others, and the broader systems shaping society.',
    full: 'Including self-awareness, empathy, and social and civic understanding \u2014 knowing not only who you are, but how the world around you works.',
    themes: ['Critical Thinking', 'Empathy', 'Self-Awareness', 'Civic Sense', 'Media Literacy', 'Seeing Other Views', 'Climate Awareness']
  },
  {
    id: 'connectedness',
    name: 'Connectedness',
    color: '#38C68B',
    icon: 'assets/img/icon-connectedness.png',
    blurb: 'The quality of relationships a child builds with themselves, peers, educators, and communities.',
    full: 'The social fabric that enables learning and wellbeing \u2014 without it, very little else takes hold.',
    themes: ['Communication', 'Collaboration', 'Teamwork', 'Resolving Conflict', 'Listening', 'Belonging', 'Mentorship']
  },
  {
    id: 'wellbeing',
    name: 'Well-being',
    color: '#FFCB37',
    icon: 'assets/img/icon-wellbeing.png',
    blurb: 'A state of holistic physical and mental health that allows students to flourish and engage fully.',
    full: 'Well-being operates both as an outcome of good schooling and as a condition for learning to happen at all.',
    themes: ['Mental Health', 'Sports', 'Rest & Sleep', 'Managing Emotions', 'Resilience', 'Nutrition', 'Play']
  },
  {
    id: 'mastery',
    name: 'Mastery',
    color: '#273F7D',
    icon: 'assets/img/icon-mastery.png',
    blurb: 'The academic knowledge and foundational skills necessary to navigate the world.',
    full: 'Including literacy and numeracy \u2014 the foundations that make all further learning possible.',
    themes: ['Literacy', 'Numeracy', 'Financial Literacy', 'Digital Skills', 'Problem Solving', 'Life Skills', 'Scientific Thinking']
  }
];

/* ---------------------------------------------------------------------------
   GAME — "What would you do?"  (written for 15-16 year olds)
   Each option feeds one or two domains.
   --------------------------------------------------------------------------- */
const SCENARIOS = [
  {
    tag: 'Thursday, 11pm',
    q: 'Your group project is due tomorrow. One teammate hasn\u2019t sent their part and isn\u2019t replying.',
    options: [
      { t: 'Redo their section yourself and say nothing.',                gain: { mastery: 2 },                      fb: 'You got it submitted \u2014 but the problem comes back next term.' },
      { t: 'Call them once, then split what\u2019s left with the others.', gain: { connectedness: 3, agency: 2 },     fb: 'You solved it with people rather than around them.' },
      { t: 'Submit without their part and flag it to the teacher.',       gain: { agency: 2, awareness: 1 },         fb: 'Honest and clear. Sometimes that is the right call.' },
      { t: 'Post about it in the class group.',                           gain: { awareness: -1 },                   fb: 'Venting felt good for a minute. It cost you a working relationship.' }
    ]
  },
  {
    tag: 'Results day',
    q: 'You studied harder than ever and still scored 54%. Your friend barely revised and got 71%.',
    options: [
      { t: 'Decide you\u2019re just bad at this subject.',                gain: { wellbeing: -1 },                   fb: 'That story will follow you. It also isn\u2019t true.' },
      { t: 'Ask the teacher to show you where you lost marks.',           gain: { mastery: 3, agency: 2 },           fb: 'You went after the information instead of the feeling.' },
      { t: 'Ask your friend how they actually studied.',                  gain: { connectedness: 2, mastery: 2 },    fb: 'Method matters more than hours. Good instinct.' },
      { t: 'Say nothing and push it down.',                              gain: { wellbeing: -2 },                   fb: 'Unprocessed disappointment tends to resurface later.' }
    ]
  },
  {
    tag: 'Lunch break',
    q: 'A student who joined last week is eating alone again. Your friends have already saved you a seat.',
    options: [
      { t: 'Wave them over to your table.',                              gain: { connectedness: 3, awareness: 2 },  fb: 'Ninety seconds of your day. Possibly their whole term.' },
      { t: 'Sit with them tomorrow instead.',                            gain: { awareness: 1 },                    fb: 'Kind intention. Tomorrow has a habit of not arriving.' },
      { t: 'Assume they prefer being alone.',                            gain: {},                                  fb: 'Maybe. Assumptions are cheaper than asking.' },
      { t: 'Invite them over, even if your friends find it odd.',         gain: { connectedness: 3, agency: 3 },     fb: 'You did the right thing with an audience. That is the hard version.' }
    ]
  },
  {
    tag: 'Your birthday',
    q: 'A relative gives you \u20b92,000. No conditions attached.',
    options: [
      { t: 'Spend it on the headphones you\u2019ve wanted.',              gain: { wellbeing: 1 },                    fb: 'Enjoying money is a legitimate use of money.' },
      { t: 'Save all of it without a plan.',                             gain: { mastery: 1 },                      fb: 'Saving beats spending. Saving with a goal beats both.' },
      { t: 'Split it \u2014 some now, some toward something bigger.',     gain: { mastery: 3, agency: 2 },           fb: 'That is financial literacy in a single decision.' },
      { t: 'Lend it to a friend who keeps asking.',                      gain: { connectedness: 1, awareness: -1 }, fb: 'Generous. Also how friendships get complicated.' }
    ]
  },
  {
    tag: 'Class group, 9:40pm',
    q: 'Someone forwards a screenshot claiming a classmate cheated. It\u2019s spreading fast.',
    options: [
      { t: 'Forward it to one person only.',                             gain: { awareness: -2 },                   fb: 'That is still how it spreads. One person at a time.' },
      { t: 'Ask where the screenshot came from before believing it.',     gain: { awareness: 3, mastery: 2 },        fb: 'Checking the source is a skill most adults still lack.' },
      { t: 'Say in the group that this shouldn\u2019t be shared.',        gain: { agency: 3, connectedness: 2 },     fb: 'Uncomfortable, and exactly what stops it.' },
      { t: 'Mute the group and stay out of it.',                         gain: { wellbeing: 1 },                    fb: 'Protects you. Does nothing for them.' }
    ]
  },
  {
    tag: 'Two weeks to go',
    q: 'You\u2019re offered the lead role in the school play. You freeze up in front of crowds.',
    options: [
      { t: 'Turn it down. Not worth the panic.',                          gain: {},                                  fb: 'Safe. Also how the fear keeps its size.' },
      { t: 'Accept, and ask for extra rehearsal time.',                   gain: { agency: 3, wellbeing: 2 },         fb: 'Courage plus a plan. That combination is rare.' },
      { t: 'Accept and hope it works out on the night.',                  gain: { agency: 2, wellbeing: -1 },        fb: 'Bold. Preparation would have cost you less stress.' },
      { t: 'Take a smaller role to build up to it.',                      gain: { agency: 2, awareness: 2 },         fb: 'You know your own pace. That is self-awareness.' }
    ]
  },
  {
    tag: '2:14am, again',
    q: 'Fifth night this week scrolling past 2am. First class is at 8.',
    options: [
      { t: 'Keep going. You\u2019ll catch up at the weekend.',            gain: { wellbeing: -2 },                   fb: 'Sleep debt does not work like that, unfortunately.' },
      { t: 'Leave the phone in another room tonight.',                    gain: { wellbeing: 3, agency: 2 },         fb: 'You changed the setup instead of relying on willpower.' },
      { t: 'Set a 30-minute limit and mostly ignore it.',                 gain: { wellbeing: 1 },                    fb: 'Noticing the problem is a real first step.' },
      { t: 'Talk to someone about why you can\u2019t switch off.',        gain: { wellbeing: 3, connectedness: 3 },  fb: 'Asking for help is a strength move, not a weak one.' }
    ]
  },
  {
    tag: 'Period 4',
    q: 'You are lost three chapters back. Everyone else seems to be following fine.',
    options: [
      { t: 'Nod along and hope it clicks.',                               gain: {},                                  fb: 'It rarely clicks on its own. It usually compounds.' },
      { t: 'Raise your hand and ask.',                                    gain: { agency: 3, mastery: 3 },           fb: 'Half the room was lost too. You just went first.' },
      { t: 'Find it online tonight and work it out yourself.',             gain: { mastery: 3, agency: 2 },           fb: 'Self-directed learning \u2014 a skill that outlasts school.' },
      { t: 'Ask a classmate to explain at break.',                        gain: { connectedness: 3, mastery: 2 },    fb: 'Peer learning works, and it is easier to ask.' }
    ]
  }
];

/* ---------------------------------------------------------------------------
   QUIZ — How well do you know Future Readiness?
   --------------------------------------------------------------------------- */
const QUIZ = [
  {
    q: 'Which domain is about the relationships a child builds with peers, educators and community?',
    options: ['Agency', 'Connectedness', 'Mastery', 'Awareness'],
    answer: 1,
    why: 'Connectedness is the social fabric that makes learning and wellbeing possible.'
  },
  {
    q: 'According to ASER 2024, how many Grade 3 children in government schools can read a Grade 2-level text?',
    options: ['About 1 in 4', 'About half', 'About 3 in 4', 'Almost all'],
    answer: 0,
    why: 'Just 23.4% \u2014 roughly one in four. Enrolment is near-universal; reading is not.'
  },
  {
    q: 'What does NEP 2020 identify as the highest priority for the education system?',
    options: ['Digital classrooms', 'Foundational Literacy and Numeracy', 'Board exam reform', 'English instruction'],
    answer: 1,
    why: 'NEP 2020 names Foundational Literacy and Numeracy as the top priority. Foundations come first.'
  },
  {
    q: 'True or false: future readiness is a checklist of skills you tick off.',
    options: ['True', 'False'],
    answer: 1,
    why: 'It is not a subject or a checklist. It is a capacity built across five interconnected domains.'
  },
  {
    q: 'Roughly what share of Indian children aged 6\u201314 are enrolled in school?',
    options: ['About 72%', 'About 85%', 'About 98%', 'About 60%'],
    answer: 2,
    why: '98.1% \u2014 one of India\u2019s greatest educational achievements. Access, though, is only the beginning.'
  },
  {
    q: 'Well-being is best described as\u2026',
    options: ['Only an outcome of good schooling', 'Only a condition for learning', 'Both an outcome and a condition', 'Separate from academic learning'],
    answer: 2,
    why: 'It works both ways: children learn better when they are well, and learn to be well.'
  },
  {
    q: 'Which domain covers literacy and numeracy?',
    options: ['Mastery', 'Agency', 'Well-being', 'Connectedness'],
    answer: 0,
    why: 'Mastery holds the academic knowledge and foundational skills that open the door to further learning.'
  },
  {
    q: 'From which grade onwards did NAS 2021 find learning levels beginning to decline?',
    options: ['Grade 1', 'Grade 3', 'Grade 6', 'Grade 9'],
    answer: 1,
    why: 'From Grade 3 onwards, across subjects \u2014 which is why the early years matter so much.'
  }
];

const QUIZ_RANKS = [
  { min: 8, title: 'Future Readiness champion', note: 'You could run this session yourself. Send it to someone who needs it.' },
  { min: 6, title: 'Sharp and well informed',   note: 'You know the framework and the evidence behind it. Nicely done.' },
  { min: 4, title: 'Getting there',              note: 'Solid instincts. Scroll back through the five domains and try again.' },
  { min: 0, title: 'Just getting started',       note: 'Perfect reason to read the five domains above \u2014 then come back.' }
];

/* ---------------------------------------------------------------------------
   Stories — replace with real submissions
   --------------------------------------------------------------------------- */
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

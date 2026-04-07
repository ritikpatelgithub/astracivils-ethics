// ============================================================
// UPSC ETHICS PLATFORM — MASTER CONTENT DATA
// ============================================================

const ETHICS_DATA = {

  topics: [
    {
      id: 'ethics-human-interface',
      title: 'Ethics & Human Interface',
      icon: '⚖️',
      color: ['hsl(250,70%,55%)', 'hsl(200,70%,55%)'],
      desc: 'Nature of ethics, sources of moral authority, determinants of ethical conduct',
      subtopics: 18,
      page: 'pages/ethics-human-interface.html'
    },
    {
      id: 'human-values',
      title: 'Human Values',
      icon: '💎',
      color: ['hsl(165,70%,45%)', 'hsl(200,70%,50%)'],
      desc: 'Role of family, society and educational institutions in inculcating values',
      subtopics: 15,
      page: 'pages/human-values.html'
    },
    {
      id: 'attitude',
      title: 'Attitude',
      icon: '🧭',
      color: ['hsl(35,85%,55%)', 'hsl(15,80%,55%)'],
      desc: 'Content, structure, function and its influence on thought and behaviour',
      subtopics: 14,
      page: 'pages/attitude.html'
    },
    {
      id: 'aptitude-foundational',
      title: 'Aptitude & Foundational Values',
      icon: '🏛️',
      color: ['hsl(280,65%,55%)', 'hsl(320,65%,55%)'],
      desc: 'Civil services aptitude, foundational values, codes and ethics in administration',
      subtopics: 16,
      page: 'pages/aptitude-foundational.html'
    },
    {
      id: 'emotional-intelligence',
      title: 'Emotional Intelligence',
      icon: '🧠',
      color: ['hsl(195,75%,48%)', 'hsl(165,70%,45%)'],
      desc: 'Concepts, models, importance and application in administration',
      subtopics: 12,
      page: 'pages/emotional-intelligence.html'
    },
    {
      id: 'moral-thinkers',
      title: 'Moral Thinkers & Philosophers',
      icon: '📜',
      color: ['hsl(45,85%,55%)', 'hsl(30,80%,52%)'],
      desc: 'Contributions of Indian and Western ethical thinkers',
      subtopics: 20,
      page: 'pages/moral-thinkers.html'
    },
    {
      id: 'public-service-values',
      title: 'Public Service Values',
      icon: '🎯',
      color: ['hsl(145,65%,45%)', 'hsl(175,65%,45%)'],
      desc: 'Integrity, impartiality, non-partisanship, dedication to public service',
      subtopics: 14,
      page: 'pages/public-service-values.html'
    },
    {
      id: 'probity-governance',
      title: 'Probity in Governance',
      icon: '🔍',
      color: ['hsl(0,70%,55%)', 'hsl(25,75%,55%)'],
      desc: 'Concept and importance of probity, philosophical basis of governance',
      subtopics: 16,
      page: 'pages/probity-governance.html'
    },
    {
      id: 'case-studies',
      title: 'Case Studies',
      icon: '📋',
      color: ['hsl(220,70%,58%)', 'hsl(250,70%,58%)'],
      desc: 'UPSC-style ethical dilemmas with stakeholder analysis and justification',
      subtopics: 12,
      page: 'pages/case-studies.html'
    }
  ],

  // ── QUIZ DATA ──
  quiz: [
    // Ethics & Human Interface
    {
      q: "Which of the following best defines 'Ethics'?",
      opts: [
        "Rules imposed by society on individuals",
        "A branch of philosophy that deals with questions about what is morally right or wrong",
        "Legal code of conduct for government employees",
        "The study of human psychology"
      ],
      ans: 1,
      exp: "Ethics (from Greek 'ethos') is a branch of philosophy that systematically reflects on what is morally right, wrong, good, or bad. It is different from law (which is enforced externally) and involves internal moral codes.",
      topic: "Ethics & Human Interface"
    },
    {
      q: "The term 'Meta-ethics' refers to:",
      opts: [
        "Ethics applied to public administration",
        "Examination of the nature, scope and meaning of moral judgement",
        "Rules for conducting ethical case studies",
        "Standards set by the Supreme Court"
      ],
      ans: 1,
      exp: "Meta-ethics investigates the nature of moral judgements — asking questions like 'What is goodness?' It is contrasted with normative ethics (what should we do?) and applied ethics (specific moral issues).",
      topic: "Ethics & Human Interface"
    },
    {
      q: "According to Immanuel Kant's Categorical Imperative, an action is moral if:",
      opts: [
        "It produces the greatest happiness for the greatest number",
        "It can be universalized as a law applicable to everyone",
        "It is approved by the majority",
        "It maximizes personal benefit without harming others"
      ],
      ans: 1,
      exp: "Kant's Categorical Imperative states: 'Act only according to that maxim by which you can at the same time will that it should become a universal law.' It is a duty-based (deontological) ethics.",
      topic: "Ethics & Human Interface"
    },
    // Human Values
    {
      q: "Which of the following best captures the role of 'family' in value formation?",
      opts: [
        "Family only provides material needs",
        "Family is the primary agent of socialization transmitting cultural values, empathy, and moral reasoning",
        "Family values are irrelevant in a modern democratic state",
        "Family instills only religious values"
      ],
      ans: 1,
      exp: "Family is the first and most powerful agent of socialization. It shapes personality, moral reasoning, empathy, and integrity through lived experiences — far more enduring than formal education.",
      topic: "Human Values"
    },
    {
      q: "Ram Mohan Roy's contribution to values was primarily in the field of:",
      opts: [
        "Economic liberalism",
        "Scientific temperament and abolition of social evils like Sati",
        "Military ethics",
        "Environmental conservation"
      ],
      ans: 1,
      exp: "Raja Ram Mohan Roy championed human dignity, abolition of sati, women's rights, and rationalism. He represents how civic action driven by values can reform society. Relevant in 'moral thinkers' and 'human values' sections.",
      topic: "Human Values"
    },
    // Attitude
    {
      q: "The three components of an attitude are known as the ABC model. Which of the following correctly identifies them?",
      opts: [
        "Ability, Behaviour, Consistency",
        "Affective, Behavioural, Cognitive",
        "Aptitude, Belief, Conduct",
        "Authority, Balance, Character"
      ],
      ans: 1,
      exp: "The ABC model: Affective (emotional feelings), Behavioural (predisposition to act), Cognitive (beliefs, knowledge). All three components interact to form a complete attitude toward an object or situation.",
      topic: "Attitude"
    },
    {
      q: "Which technique refers to changing behaviour first, expecting attitude change to follow?",
      opts: [
        "Persuasion",
        "Cognitive dissonance reduction",
        "Foot-in-the-door technique",
        "Counter-attitudinal advocacy"
      ],
      ans: 2,
      exp: "The Foot-in-the-Door technique (Freedman & Fraser, 1966) starts with a small request. Once complied, larger requests follow. It exploits the consistency principle — people change attitudes to match behaviour.",
      topic: "Attitude"
    },
    // EI
    {
      q: "Daniel Goleman's Emotional Intelligence framework includes which of the following core domains?",
      opts: [
        "Self-awareness, Self-regulation, Motivation, Empathy, Social skills",
        "Intelligence, Memory, Creativity, Logic, Speed",
        "Confidence, Courage, Compassion, Control, Communication",
        "Perception, Reason, Understand, Manage, Act"
      ],
      ans: 0,
      exp: "Goleman's EI model (1995) has 5 domains: Self-Awareness (knowing emotions), Self-Regulation (managing them), Motivation (inner drive), Empathy (others' feelings), Social Skills (relationship management). Essential for UPSC paper IV.",
      topic: "Emotional Intelligence"
    },
    {
      q: "Which model of EI was proposed by Mayer, Salovey, and Caruso?",
      opts: [
        "Trait model",
        "Mixed model",
        "Ability model",
        "Competency model"
      ],
      ans: 2,
      exp: "The Ability Model (MSCEIT) by Mayer, Salovey & Caruso treats EI as a cognitive ability: perceiving, using, understanding, and managing emotions. It is the most scientifically validated model.",
      topic: "Emotional Intelligence"
    },
    // Probity
    {
      q: "Which of the following is NOT a component of probity in governance?",
      opts: [
        "Integrity",
        "Transparency",
        "Nepotism",
        "Accountability"
      ],
      ans: 2,
      exp: "Nepotism (favouring relatives) is antithetical to probity. Probity encompasses integrity, transparency, accountability, non-partisanship, commitment to public service, and upholding the rule of law.",
      topic: "Probity in Governance"
    },
    {
      q: "The 2nd Administrative Reforms Commission (ARC) recommended which code to promote ethics in civil services?",
      opts: [
        "Citizens' Charter",
        "Code of Ethics for civil servants",
        "Right to Service Act",
        "Public Goods Act"
      ],
      ans: 1,
      exp: "The 2nd ARC (4th Report: Ethics in Governance) recommended a statutory Code of Ethics for civil servants incorporating integrity, accountability, transparency, and responsiveness. This is a frequently tested PYQ area.",
      topic: "Probity in Governance"
    },
    // Public Service Values
    {
      q: "The concept of 'Nolan Principles' refers to:",
      opts: [
        "Principles of criminal law in UK",
        "Seven principles of public life: selflessness, integrity, objectivity, accountability, openness, honesty, leadership",
        "Principles of international humanitarian law",
        "Economic principles for resource allocation"
      ],
      ans: 1,
      exp: "Lord Nolan's Committee (1995) established 7 principles of public life relevant to all holding public office — foundational for UPSC ethics. India's ARC uses similar principles for civil service reform.",
      topic: "Public Service Values"
    },
    // Case studies type
    {
      q: "A civil servant receives a gift of ₹5,000 from a grateful citizen. What should he do?",
      opts: [
        "Accept it as it is within the limit",
        "Politely decline and explain that accepting gifts violates service rules",
        "Accept and donate to a charity",
        "Accept but declare it later"
      ],
      ans: 1,
      exp: "Under CCS (Conduct) Rules, a government servant cannot accept gifts above ₹5,000 (from non-relatives) and even then requires sanction. The ethically correct response is to politely decline to avoid conflict of interest and maintain impartiality.",
      topic: "Public Service Values"
    },
    {
      q: "Which of the following best describes 'cognitive dissonance' in the context of attitude?",
      opts: [
        "Harmony between thoughts and actions",
        "A state of psychological discomfort when beliefs and behaviours conflict",
        "Using logic to change others' attitudes",
        "Consistency in moral reasoning over time"
      ],
      ans: 1,
      exp: "Cognitive dissonance (Festinger, 1957): discomfort felt when holding contradictory beliefs or when actions contradict beliefs. Resolution: change the belief, change the behaviour, or rationalise. Critical for understanding bureaucratic ethics.",
      topic: "Attitude"
    },
    {
      q: "The term 'Conflict of Interest' in public administration means:",
      opts: [
        "Disagreement between two government departments",
        "A situation where personal interests may improperly influence official duties",
        "Conflict between state and central governments",
        "Disagreement between minister and bureaucrat"
      ],
      ans: 1,
      exp: "Conflict of Interest arises when a public official's personal, financial, or other interests could improperly influence their official actions. It is a key probity issue and must be disclosed and managed proactively.",
      topic: "Probity in Governance"
    },
    {
      q: "Who said: 'Be the change you wish to see in the world'?",
      opts: [
        "Jawaharlal Nehru",
        "Rabindranath Tagore",
        "Mahatma Gandhi",
        "B.R. Ambedkar"
      ],
      ans: 2,
      exp: "This quote is attributed to Mahatma Gandhi, embodying his philosophy of personal moral transformation as a precondition to social transformation. Relevant to 'Moral Thinkers' and 'Human Values' sections.",
      topic: "Moral Thinkers"
    },
    {
      q: "In Kohlberg's theory of moral development, the highest stage is characterised by:",
      opts: [
        "Obedience to authority to avoid punishment",
        "Following social norms to maintain approval",
        "Adherence to universal ethical principles even against law",
        "Self-interest guided by mutual benefit"
      ],
      ans: 2,
      exp: "Kohlberg's Stage 6 (Post-conventional level): morality is based on universal ethical principles — justice, equality, and human dignity. A person at this stage would disobey an unjust law. Example: Mahatma Gandhi's civil disobedience.",
      topic: "Ethics & Human Interface"
    },
    {
      q: "The concept of 'Dharma' in Indian Ethics primarily refers to:",
      opts: [
        "Religious rituals",
        "The eternal moral order — duty, righteousness, and right conduct",
        "Political authority",
        "Economic obligations"
      ],
      ans: 1,
      exp: "Dharma (Sanskrit) = that which upholds or sustains. It is a multifaceted concept encompassing moral duty, righteousness, law, and cosmic order. In Gita, Krishna defines Dharma as svadharma — duty according to one's role and nature.",
      topic: "Ethics & Human Interface"
    },
    {
      q: "Which philosopher proposed the 'Greatest Happiness Principle'?",
      opts: [
        "Immanuel Kant",
        "John Stuart Mill",
        "Aristotle",
        "Plato"
      ],
      ans: 1,
      exp: "John Stuart Mill (and Jeremy Bentham before him) proposed Utilitarianism: the morally right action is the one that produces the greatest happiness (utility) for the greatest number. Mill refined Bentham's version by distinguishing qualitative differences in pleasures.",
      topic: "Moral Thinkers"
    },
    {
      q: "Right to Information (RTI) Act primarily promotes which value in governance?",
      opts: [
        "Efficiency",
        "Transparency and accountability",
        "Economic growth",
        "National security"
      ],
      ans: 1,
      exp: "RTI Act 2005 empowers citizens to seek information from public authorities, promoting transparency and accountability — cornerstones of probity in governance. It's a tool to fight corruption and ensure citizens can hold government accountable.",
      topic: "Probity in Governance"
    }
  ],

  // ── FLASHCARDS (Revision) ──
  flashcards: [
    { term: "Ethics", def: "Systematic reflection on what is morally right/wrong/good/bad (from Greek 'ethos' = character)" },
    { term: "Normative Ethics", def: "Branch that prescribes moral standards — 'what ought to be done?'" },
    { term: "Applied Ethics", def: "Application of ethical theory to specific real-world situations (medical, environmental, admin)" },
    { term: "Categorical Imperative", def: "Kant: Act only as you would will all people to act in the same situation" },
    { term: "Utilitarianism", def: "Greatest happiness for the greatest number (Bentham & Mill)" },
    { term: "Teleological Ethics", def: "Morality judged by ends/consequences (e.g., consequentialism)" },
    { term: "Deontological Ethics", def: "Morality based on rules/duties irrespective of consequences (Kant)" },
    { term: "Virtue Ethics", def: "Character-based ethics — cultivate virtues like courage, justice, temperance (Aristotle)" },
    { term: "Dharma", def: "Indian concept: eternal moral order, duty, righteous conduct — upholds cosmic/social order" },
    { term: "Ahimsa", def: "Non-violence in thought, word, deed — central to Gandhi's ethics" },
    { term: "EI (Emotional Intelligence)", def: "Ability to perceive, use, understand and manage emotions (Goleman's 5 domains)" },
    { term: "Self-Awareness", def: "Knowing your emotions, strengths, weaknesses, drives and their impact on others" },
    { term: "Empathy", def: "Understanding and sharing others' feelings — key to effective governance" },
    { term: "Cognitive Dissonance", def: "Psychological discomfort from conflicting beliefs/actions (Festinger, 1957)" },
    { term: "ABC Model", def: "Attitude = Affective + Behavioural + Cognitive components" },
    { term: "Probity", def: "Complete integrity and strong moral uprightness — cornerstone of governance" },
    { term: "Conflict of Interest", def: "Personal interest that may improperly influence official duty" },
    { term: "Nolan Principles", def: "7 principles of public life: Selflessness, Integrity, Objectivity, Accountability, Openness, Honesty, Leadership" },
    { term: "Whistleblowing", def: "Reporting misconduct within an organization in public interest" },
    { term: "Kohlberg's Stage 6", def: "Highest moral stage: universal ethical principles (justice, equality) supersede positive law" },
    { term: "Svadharma", def: "Bhagavad Gita: one's own duty according to nature and station in life — do it without ego" },
    { term: "Kautilya's Arthashastra", def: "Ancient governance text: ruler must serve public good; dharma and artha must be balanced" }
  ]
};

// Export for use in other files
if (typeof module !== 'undefined') module.exports = ETHICS_DATA;

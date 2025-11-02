// Expanded Career Database with more diverse careers and accurate trait profiles
const careers = [
    {
        id: 1,
        title: "Software Engineer",
        description: "Design, develop and maintain software systems using programming languages and development tools.",
        requiredSubjects: ["Mathematics", "Computer Science", "Physics"],
        salaryRange: "R300,000 - R800,000",
        traits: { analytic: 9, creative: 6, social: 3, technical: 10, leadership: 4, stability: 7 },
        educationPath: "Bachelor's degree in Computer Science or related field",
        jobGrowth: 8,
        dayInLife: "Morning standup meetings, coding sessions, debugging, code reviews, planning future features"
    },
    {
        id: 2,
        title: "Data Scientist",
        description: "Analyze complex data to help companies make better business decisions.",
        requiredSubjects: ["Mathematics", "Statistics", "Computer Science"],
        salaryRange: "R400,000 - R900,000",
        traits: { analytic: 10, creative: 5, social: 4, technical: 8, leadership: 5, stability: 7 },
        educationPath: "Bachelor's degree in Data Science, Statistics, or related field",
        jobGrowth: 9,
        dayInLife: "Data cleaning, statistical analysis, machine learning model development, presenting findings"
    },
    {
        id: 3,
        title: "Civil Engineer",
        description: "Design and supervise the construction of infrastructure like roads, bridges, and buildings.",
        requiredSubjects: ["Mathematics", "Physics", "Engineering Graphics"],
        salaryRange: "R350,000 - R700,000",
        traits: { analytic: 8, creative: 5, social: 6, technical: 8, leadership: 6, stability: 9 },
        educationPath: "Bachelor's degree in Civil Engineering",
        jobGrowth: 6,
        dayInLife: "Site visits, design calculations, project management, client meetings, ensuring compliance"
    },
    {
        id: 4,
        title: "Mechanical Engineer",
        description: "Design and develop mechanical systems and devices for various industries.",
        requiredSubjects: ["Mathematics", "Physics", "Engineering Graphics"],
        salaryRange: "R350,000 - R750,000",
        traits: { analytic: 7, creative: 6, social: 4, technical: 9, leadership: 5, stability: 8 },
        educationPath: "Bachelor's degree in Mechanical Engineering",
        jobGrowth: 7,
        dayInLife: "CAD design, prototyping, testing, problem-solving, collaborating with other engineers"
    },
    {
        id: 5,
        title: "Doctor (General Practitioner)",
        description: "Diagnose and treat illnesses, provide preventive care and health education.",
        requiredSubjects: ["Biology", "Chemistry", "Physics"],
        salaryRange: "R600,000 - R1,200,000",
        traits: { analytic: 7, creative: 3, social: 10, technical: 6, leadership: 6, stability: 9 },
        educationPath: "MBChB degree followed by internship and community service",
        jobGrowth: 8,
        dayInLife: "Patient consultations, diagnoses, prescribing treatments, administrative work, staying updated on medical research"
    },
    {
        id: 6,
        title: "Nurse",
        description: "Provide patient care, administer medications, and assist doctors in medical procedures.",
        requiredSubjects: ["Biology", "Chemistry", "Physical Science"],
        salaryRange: "R200,000 - R400,000",
        traits: { analytic: 5, creative: 3, social: 10, technical: 6, leadership: 4, stability: 8 },
        educationPath: "Bachelor's degree in Nursing or diploma in Nursing",
        jobGrowth: 8,
        dayInLife: "Patient monitoring, medication administration, wound care, patient education, shift work"
    },
    {
        id: 7,
        title: "Architect",
        description: "Design buildings and structures, balancing aesthetics with functionality and safety.",
        requiredSubjects: ["Mathematics", "Art", "Engineering Graphics"],
        salaryRange: "R300,000 - R700,000",
        traits: { analytic: 6, creative: 10, social: 5, technical: 6, leadership: 6, stability: 7 },
        educationPath: "Bachelor's degree in Architecture followed by practical training",
        jobGrowth: 6,
        dayInLife: "Client meetings, design work, site visits, coordinating with engineers, preparing blueprints"
    },
    {
        id: 8,
        title: "Industrial Designer",
        description: "Create and develop concepts for manufactured products like cars, home appliances, and electronics.",
        requiredSubjects: ["Art", "Design", "Engineering Graphics"],
        salaryRange: "R250,000 - R600,000",
        traits: { analytic: 4, creative: 10, social: 4, technical: 7, leadership: 4, stability: 6 },
        educationPath: "Bachelor's degree in Industrial Design",
        jobGrowth: 6,
        dayInLife: "Sketching ideas, 3D modeling, creating prototypes, user testing, collaborating with engineers"
    },
    {
        id: 9,
        title: "Teacher (High School)",
        description: "Educate students in specific subjects, prepare lesson plans, and assess student progress.",
        requiredSubjects: ["Varies by teaching subject", "Education", "Psychology"],
        salaryRange: "R200,000 - R400,000",
        traits: { analytic: 5, creative: 6, social: 9, technical: 4, leadership: 6, stability: 8 },
        educationPath: "Bachelor's degree in Education or subject-specific degree with teaching qualification",
        jobGrowth: 6,
        dayInLife: "Teaching classes, grading assignments, parent meetings, lesson planning, extracurricular activities"
    },
    {
        id: 10,
        title: "Lawyer",
        description: "Advise clients on legal matters, represent them in court, and prepare legal documents.",
        requiredSubjects: ["History", "English", "Business Studies"],
        salaryRange: "R400,000 - R1,000,000",
        traits: { analytic: 9, creative: 4, social: 6, technical: 3, leadership: 8, stability: 7 },
        educationPath: "LLB degree followed by admission as an attorney",
        jobGrowth: 6,
        dayInLife: "Client consultations, legal research, drafting documents, court appearances, negotiations"
    },
    {
        id: 11,
        title: "Graphic Designer",
        description: "Create visual concepts to communicate ideas through typography, color, and images.",
        requiredSubjects: ["Art", "Design", "Computer Studies"],
        salaryRange: "R150,000 - R400,000",
        traits: { analytic: 3, creative: 10, social: 4, technical: 5, leadership: 3, stability: 6 },
        educationPath: "Diploma or degree in Graphic Design",
        jobGrowth: 6,
        dayInLife: "Client briefings, concept development, digital design, revisions, preparing files for production"
    },
    {
        id: 12,
        title: "Film Director",
        description: "Direct the making of films by overseeing artistic and technical elements.",
        requiredSubjects: ["Art", "Drama", "Media Studies"],
        salaryRange: "R200,000 - R1,000,000+",
        traits: { analytic: 4, creative: 10, social: 7, technical: 5, leadership: 10, stability: 3 },
        educationPath: "Degree in Film Studies or related field, often combined with practical experience",
        jobGrowth: 6,
        dayInLife: "Script analysis, casting, rehearsing actors, directing scenes, post-production supervision"
    },
    {
        id: 13,
        title: "Financial Analyst",
        description: "Analyze financial data to help businesses make investment decisions.",
        requiredSubjects: ["Mathematics", "Accounting", "Economics"],
        salaryRange: "R350,000 - R700,000",
        traits: { analytic: 10, creative: 3, social: 4, technical: 6, leadership: 5, stability: 8 },
        educationPath: "Bachelor's degree in Finance, Accounting, or Economics",
        jobGrowth: 7,
        dayInLife: "Financial modeling, market research, preparing reports, meeting with clients, presenting findings"
    },
    {
        id: 14,
        title: "Marketing Manager",
        description: "Develop and implement marketing strategies to promote products or services.",
        requiredSubjects: ["Business Studies", "Marketing", "Psychology"],
        salaryRange: "R400,000 - R800,000",
        traits: { analytic: 6, creative: 8, social: 8, technical: 4, leadership: 9, stability: 6 },
        educationPath: "Bachelor's degree in Marketing or Business Administration",
        jobGrowth: 7,
        dayInLife: "Campaign planning, team meetings, market research, content creation, performance analysis"
    },
    {
        id: 15,
        title: "Psychologist",
        description: "Assess and treat mental and emotional disorders to help improve well-being.",
        requiredSubjects: ["Psychology", "Biology", "Statistics"],
        salaryRange: "R300,000 - R600,000",
        traits: { analytic: 7, creative: 5, social: 10, technical: 4, leadership: 5, stability: 8 },
        educationPath: "Master's degree in Psychology, followed by professional registration",
        jobGrowth: 8,
        dayInLife: "Patient consultations, therapy sessions, research, report writing, continuing education"
    },
    {
        id: 16,
        title: "Electrician",
        description: "Install, maintain, and repair electrical systems in residential and commercial buildings.",
        requiredSubjects: ["Physical Science", "Mathematics", "Technical Drawing"],
        salaryRange: "R180,000 - R350,000",
        traits: { analytic: 6, creative: 3, social: 5, technical: 9, leadership: 4, stability: 8 },
        educationPath: "Technical college diploma or apprenticeship program",
        jobGrowth: 6,
        dayInLife: "Site visits, electrical installations, troubleshooting, maintenance work, customer consultations"
    },
    {
        id: 17,
        title: "Chef",
        description: "Plan menus, prepare meals, and oversee kitchen operations in restaurants.",
        requiredSubjects: ["Consumer Studies", "Business Management", "Hygiene"],
        salaryRange: "R150,000 - R400,000",
        traits: { analytic: 4, creative: 9, social: 6, technical: 7, leadership: 8, stability: 5 },
        educationPath: "Culinary school diploma or apprenticeship",
        jobGrowth: 6,
        dayInLife: "Menu planning, food preparation, staff management, inventory control, quality assurance"
    },
    {
        id: 18,
        title: "Accountant",
        description: "Prepare and examine financial records, ensure taxes are paid properly and on time.",
        requiredSubjects: ["Mathematics", "Accounting", "Business Studies"],
        salaryRange: "R250,000 - R500,000",
        traits: { analytic: 9, creative: 2, social: 4, technical: 6, leadership: 5, stability: 9 },
        educationPath: "Bachelor's degree in Accounting or related field",
        jobGrowth: 6,
        dayInLife: "Financial record keeping, tax preparation, audits, client consultations, report generation"
    },
    {
        id: 19,
        title: "Journalist",
        description: "Research, write, and report news stories for various media outlets.",
        requiredSubjects: ["English", "History", "Media Studies"],
        salaryRange: "R180,000 - R400,000",
        traits: { analytic: 6, creative: 7, social: 8, technical: 4, leadership: 5, stability: 5 },
        educationPath: "Bachelor's degree in Journalism or Communications",
        jobGrowth: 5,
        dayInLife: "Researching stories, conducting interviews, writing articles, meeting deadlines, fact-checking"
    },
    {
        id: 20,
        title: "Pharmacist",
        description: "Dispense prescription medications and advise patients on their use.",
        requiredSubjects: ["Physical Science", "Life Sciences", "Mathematics"],
        salaryRange: "R400,000 - R700,000",
        traits: { analytic: 8, creative: 3, social: 8, technical: 7, leadership: 5, stability: 9 },
        educationPath: "Bachelor's degree in Pharmacy",
        jobGrowth: 7,
        dayInLife: "Dispensing medications, patient counseling, inventory management, collaborating with doctors"
    },
    {
        id: 21,
        title: "Veterinarian",
        description: "Diagnose and treat medical conditions in animals.",
        requiredSubjects: ["Biology", "Chemistry", "Physical Science"],
        salaryRange: "R400,000 - R800,000",
        traits: { analytic: 8, creative: 4, social: 7, technical: 7, leadership: 5, stability: 8 },
        educationPath: "Bachelor's degree in Veterinary Science",
        jobGrowth: 7,
        dayInLife: "Animal examinations, diagnoses, treatments, surgeries, owner consultations"
    },
    {
        id: 22,
        title: "Pilot",
        description: "Fly aircraft, transporting passengers and cargo around the world.",
        requiredSubjects: ["Mathematics", "Physical Science", "Geography"],
        salaryRange: "R500,000 - R1,000,000",
        traits: { analytic: 7, creative: 5, social: 6, technical: 9, leadership: 8, stability: 7 },
        educationPath: "Commercial pilot license and specialized training",
        jobGrowth: 6,
        dayInLife: "Pre-flight checks, flying aircraft, communicating with air traffic control, monitoring systems"
    },
    {
        id: 23,
        title: "Dentist",
        description: "Diagnose and treat problems with patients' teeth, gums, and related parts of the mouth.",
        requiredSubjects: ["Biology", "Chemistry", "Physical Science"],
        salaryRange: "R500,000 - R900,000",
        traits: { analytic: 7, creative: 5, social: 7, technical: 9, leadership: 6, stability: 9 },
        educationPath: "Bachelor's degree in Dentistry",
        jobGrowth: 7,
        dayInLife: "Patient examinations, diagnoses, treatments, surgeries, administrative work"
    },
    {
        id: 24,
        title: "UX Designer",
        description: "Design digital products to provide optimal user experience.",
        requiredSubjects: ["Design", "Psychology", "Computer Studies"],
        salaryRange: "R300,000 - R600,000",
        traits: { analytic: 6, creative: 9, social: 7, technical: 6, leadership: 5, stability: 6 },
        educationPath: "Bachelor's degree in Design or related field",
        jobGrowth: 8,
        dayInLife: "User research, wireframing, prototyping, testing, collaborating with developers"
    },
    {
        id: 25,
        title: "Environmental Scientist",
        description: "Study and develop solutions to environmental problems.",
        requiredSubjects: ["Biology", "Chemistry", "Geography"],
        salaryRange: "R250,000 - R500,000",
        traits: { analytic: 8, creative: 6, social: 6, technical: 7, leadership: 5, stability: 7 },
        educationPath: "Bachelor's degree in Environmental Science",
        jobGrowth: 8,
        dayInLife: "Field research, data analysis, report writing, consulting with stakeholders, policy development"
    },
    {
        id: 26,
        title: "Game Developer",
        description: "Design, program, and test video games for various platforms.",
        requiredSubjects: ["Computer Science", "Mathematics", "Art"],
        salaryRange: "R250,000 - R600,000",
        traits: { analytic: 7, creative: 9, social: 4, technical: 9, leadership: 5, stability: 6 },
        educationPath: "Bachelor's degree in Computer Science or Game Development",
        jobGrowth: 8,
        dayInLife: "Coding, debugging, game testing, team meetings, creative brainstorming"
    },
    {
        id: 27,
        title: "Physiotherapist",
        description: "Help patients recover from injury and illness through physical rehabilitation.",
        requiredSubjects: ["Biology", "Physical Science", "Psychology"],
        salaryRange: "R250,000 - R450,000",
        traits: { analytic: 6, creative: 4, social: 9, technical: 7, leadership: 5, stability: 8 },
        educationPath: "Bachelor's degree in Physiotherapy",
        jobGrowth: 8,
        dayInLife: "Patient assessments, developing treatment plans, administering therapies, progress tracking"
    },
    {
        id: 28,
        title: "Biomedical Engineer",
        description: "Design and develop medical devices and equipment.",
        requiredSubjects: ["Biology", "Physics", "Mathematics"],
        salaryRange: "R400,000 - R700,000",
        traits: { analytic: 9, creative: 6, social: 4, technical: 9, leadership: 5, stability: 7 },
        educationPath: "Bachelor's degree in Biomedical Engineering",
        jobGrowth: 8,
        dayInLife: "Research, design, testing, collaborating with medical professionals, regulatory compliance"
    },
    {
        id: 29,
        title: "Urban Planner",
        description: "Develop plans and programs for land use in urban areas.",
        requiredSubjects: ["Geography", "Urban Studies", "Mathematics"],
        salaryRange: "R300,000 - R600,000",
        traits: { analytic: 7, creative: 7, social: 8, technical: 5, leadership: 7, stability: 7 },
        educationPath: "Bachelor's degree in Urban Planning",
        jobGrowth: 7,
        dayInLife: "Site analysis, plan development, community consultations, presenting proposals, policy research"
    },
    {
        id: 30,
        title: "Cybersecurity Analyst",
        description: "Protect computer systems and networks from cyber threats.",
        requiredSubjects: ["Computer Science", "Mathematics", "Information Technology"],
        salaryRange: "R400,000 - R800,000",
        traits: { analytic: 9, creative: 5, social: 4, technical: 10, leadership: 6, stability: 8 },
        educationPath: "Bachelor's degree in Computer Science or related field",
        jobGrowth: 9,
        dayInLife: "Monitoring systems, identifying threats, implementing security measures, incident response"
    }
];

// Quiz Questions - More personal and fun
const quizQuestions = [
    {
        question: "If you were a color, which would you be?",
        options: [
            { text: "Red - Bold, passionate, and always ready for action", traits: { leadership: 2, social: 1 } },
            { text: "Blue - Calm, analytical, and thoughtful", traits: { analytic: 2, stability: 1 } },
            { text: "Green - Creative, growing, and balanced", traits: { creative: 2, social: 1 } },
            { text: "Black - Technical, precise, and detail-oriented", traits: { technical: 2, analytic: 1 } }
        ]
    },
    {
        question: "What's your ideal weekend activity?",
        options: [
            { text: "Building something with your hands", traits: { technical: 2 } },
            { text: "Hosting a party for friends", traits: { social: 2, leadership: 1 } },
            { text: "Solving puzzles or brain teasers", traits: { analytic: 2 } },
            { text: "Painting, writing, or creating art", traits: { creative: 2 } }
        ]
    },
    {
        question: "If you were an F1 team role, which would you be?",
        options: [
            { text: "Race Strategist - Analyzing data to make split-second decisions", traits: { analytic: 2, technical: 1 } },
            { text: "Team Principal - Leading the team to victory", traits: { leadership: 2, social: 1 } },
            { text: "Car Designer - Creating the perfect racing machine", traits: { creative: 2, technical: 1 } },
            { text: "Mechanic - Hands-on work with precision tools", traits: { technical: 2, stability: 1 } }
        ]
    },
    {
        question: "What's your superpower?",
        options: [
            { text: "Mind reading - Understanding what others need", traits: { social: 2 } },
            { text: "Time control - Perfect planning and organization", traits: { analytic: 1, stability: 2 } },
            { text: "Infinite creativity - Never running out of ideas", traits: { creative: 2 } },
            { text: "Technical mastery - Understanding how everything works", traits: { technical: 2 } }
        ]
    },
    {
        question: "How do you approach a new challenge?",
        options: [
            { text: "Research it thoroughly before starting", traits: { analytic: 2 } },
            { text: "Jump in and figure it out as you go", traits: { creative: 1, leadership: 1 } },
            { text: "Ask experts for their advice", traits: { social: 2 } },
            { text: "Break it down into small, manageable steps", traits: { technical: 1, stability: 1 } }
        ]
    },
    {
        question: "What's your dream vacation?",
        options: [
            { text: "A tech conference or innovation expo", traits: { technical: 2, analytic: 1 } },
            { text: "An art retreat in a creative community", traits: { creative: 2 } },
            { text: "Volunteering for a cause you care about", traits: { social: 2 } },
            { text: "A quiet cabin in nature to recharge", traits: { stability: 2, analytic: 1 } }
        ]
    },
    {
        question: "If you were a social media platform, which would you be?",
        options: [
            { text: "LinkedIn - Professional and achievement-focused", traits: { leadership: 2, analytic: 1 } },
            { text: "Instagram - Visual and creative", traits: { creative: 2 } },
            { text: "Reddit - Technical discussions and deep dives", traits: { technical: 2, analytic: 1 } },
            { text: "Facebook - Connecting with friends and community", traits: { social: 2 } }
        ]
    },
    {
        question: "What's your favorite type of movie?",
        options: [
            { text: "Documentaries about how things work", traits: { technical: 2, analytic: 1 } },
            { text: "Inspiring stories of leaders changing the world", traits: { leadership: 2, social: 1 } },
            { text: "Avant-garde films that push boundaries", traits: { creative: 2 } },
            { text: "Feel-good movies about community", traits: { social: 2 } }
        ]
    },
    {
        question: "How do you handle stress?",
        options: [
            { text: "Make a detailed plan and follow it", traits: { analytic: 1, stability: 2 } },
            { text: "Talk it through with friends", traits: { social: 2 } },
            { text: "Create something to express yourself", traits: { creative: 2 } },
            { text: "Focus on solving the root cause", traits: { technical: 2, leadership: 1 } }
        ]
    },
    {
        question: "If you could have any job for a day, what would it be?",
        options: [
            { text: "CEO of a major company", traits: { leadership: 2 } },
            { text: "Research scientist discovering something new", traits: { analytic: 2 } },
            { text: "Artist creating a masterpiece", traits: { creative: 2 } },
            { text: "Engineer building something revolutionary", traits: { technical: 2 } }
        ]
    }
];

// F1 team colors for the garage visualization
const f1TeamColors = [
    { name: "Red Bull", primary: "#1E41FF", secondary: "#0600EF" },
    { name: "Ferrari", primary: "#DC0000", secondary: "#F91536" },
    { name: "Mercedes", primary: "#00D2BE", secondary: "#27F4D2" },
    { name: "McLaren", primary: "#FF8700", secondary: "#F58020" },
    { name: "Alpine", primary: "#0090FF", secondary: "#FF0090" },
    { name: "Aston Martin", primary: "#006F62", secondary: "#358C75" },
    { name: "Williams", primary: "#005AFF", secondary: "#64C4FF" },
    { name: "Alfa Romeo", primary: "#900000", secondary: "#B41E2E" },
    { name: "Haas", primary: "#FFFFFF", secondary: "#B6BABD" },
    { name: "AlphaTauri", primary: "#2B4562", secondary: "#4E7C9F" },
    { name: "AlphaTauri", primary: "#F596C8", secondary: "#C8102E" },
    { name: "AlphaTauri", primary: "#5E8FAE", secondary: "#356CAD" }
];

// Global variables
let currentQuestion = 0;
let userTraits = {
    analytic: 0,
    creative: 0,
    social: 0,
    technical: 0,
    leadership: 0,
    stability: 0
};
let quizResults = [];

// Initialize the app
function init() {
    // Hide loading screen
    setTimeout(() => {
        const loadingScreen = document.getElementById('loadingScreen');
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 1500);

    // Display all careers in careers section
    displayAllCareers();
}

// Show section
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected section
    document.getElementById(sectionId).classList.add('active');
    
    // Special handling for specific sections
    if (sectionId === 'universe' && quizResults.length > 0) {
        setupUniverse();
    }
}

// Start the quiz
function startQuiz() {
    currentQuestion = 0;
    userTraits = {
        analytic: 0,
        creative: 0,
        social: 0,
        technical: 0,
        leadership: 0,
        stability: 0
    };
    showSection('quiz');
    showQuestion();
}

// Show current question
function showQuestion() {
    if (currentQuestion >= quizQuestions.length) {
        calculateResults();
        return;
    }

    const question = quizQuestions[currentQuestion];
    document.getElementById('questionText').textContent = question.question;
    document.getElementById('questionNumber').textContent = currentQuestion + 1;
    document.getElementById('currentLap').textContent = currentQuestion + 1;
    
    // Update progress bar
    const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;
    document.getElementById('progressFill').style.width = `${progress}%`;
    
    // Update speedometer
    const speedNeedle = document.getElementById('speedNeedle');
    const rotation = -90 + (progress * 1.8); // Convert to degrees
    speedNeedle.style.transform = `rotate(${rotation}deg)`;

    // Clear previous options
    const answerOptions = document.getElementById('answerOptions');
    answerOptions.innerHTML = '';

    // Add new options - 2 per row
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'answer-option';
        optionElement.textContent = option.text;
        optionElement.onclick = () => selectAnswer(option);
        answerOptions.appendChild(optionElement);
    });
}

// Handle answer selection
function selectAnswer(option) {
    // Update user traits
    for (const trait in option.traits) {
        userTraits[trait] += option.traits[trait];
    }

    // Move car along track
    const progress = (currentQuestion + 1) / quizQuestions.length;
    const trackWidth = document.querySelector('.track').offsetWidth - 60;
    const carPosition = trackWidth * progress;
    document.getElementById('raceCar').style.left = `${carPosition}px`;

    currentQuestion++;
    setTimeout(() => showQuestion(), 500);
}

// Calculate quiz results with improved algorithm
function calculateResults() {
    // Normalize user traits to 0-10 scale
    const maxPossibleScore = quizQuestions.length * 2; // Maximum points per trait
    const normalizedUserTraits = {};
    
    for (const trait in userTraits) {
        normalizedUserTraits[trait] = (userTraits[trait] / maxPossibleScore) * 10;
    }
    
    // Calculate match percentage for each career using weighted scoring
    quizResults = careers.map(career => {
        let totalMatchScore = 0;
        let weightedSum = 0;
        
        // Calculate match for each trait with weighting
        for (const trait in normalizedUserTraits) {
            const userValue = normalizedUserTraits[trait];
            const careerValue = career.traits[trait];
            
            // Calculate trait match using inverse of difference
            const difference = Math.abs(userValue - careerValue);
            const traitMatch = Math.max(0, 10 - difference);
            
            // Apply weighting based on trait importance
            let weight = 1;
            if (trait === 'analytic' || trait === 'technical') {
                weight = 1.2; // Give slightly more weight to analytical and technical traits
            }
            
            totalMatchScore += traitMatch * weight;
            weightedSum += 10 * weight;
        }
        
        // Calculate final match percentage
        const matchPercentage = Math.round((totalMatchScore / weightedSum) * 100);
        
        return {
            ...career,
            matchPercentage
        };
    });

    // Sort by match percentage
    quizResults.sort((a, b) => b.matchPercentage - a.matchPercentage);

    // Show results
    showResults();
}

// Show results
function showResults() {
    showSection('results');

    // Create podium
    const podium = document.getElementById('podium');
    podium.innerHTML = '';
    const top3 = quizResults.slice(0, 3);
    const positions = ['second', 'first', 'third'];
    const heights = ['170px', '220px', '120px'];
    
    top3.forEach((career, index) => {
        const position = document.createElement('div');
        position.className = 'podium-position';
        
        const stand = document.createElement('div');
        stand.className = `podium-stand ${positions[index]}`;
        stand.style.height = heights[index];
        stand.textContent = `${career.matchPercentage}%`;
        
        const title = document.createElement('h3');
        title.textContent = career.title;
        
        const description = document.createElement('p');
        description.textContent = career.description;
        
        position.appendChild(stand);
        position.appendChild(title);
        position.appendChild(description);
        podium.appendChild(position);
    });

    // Create career list
    const careerList = document.getElementById('careerList');
    careerList.innerHTML = '';
    quizResults.slice(0, 9).forEach((career, index) => {
        const card = document.createElement('div');
        card.className = 'career-card';
        
        card.innerHTML = `
            <h3>${career.title}</h3>
            <div class="match-percentage">
                <span>${career.matchPercentage}% Match</span>
                <span>${career.salaryRange}</span>
            </div>
            <p>${career.description}</p>
            <div class="subjects">
                <h4>Required Subjects:</h4>
                <div class="subject-tags">
                    ${career.requiredSubjects.map(subject => `<span class="subject-tag">${subject}</span>`).join('')}
                </div>
            </div>
            <button class="action-btn" onclick="exploreCareer(${career.id})">
                <span>EXPLORE</span>
            </button>
        `;
        
        careerList.appendChild(card);
    });
}

// Display all careers
function displayAllCareers() {
    const allCareersDiv = document.getElementById('allCareers');
    allCareersDiv.innerHTML = '';
    
    careers.forEach((career, index) => {
        const card = document.createElement('div');
        card.className = 'career-card';
        
        card.innerHTML = `
            <h3>${career.title}</h3>
            <p>${career.description}</p>
            <div class="match-percentage">
                <span>${career.salaryRange}</span>
            </div>
            <div class="subjects">
                <h4>Required Subjects:</h4>
                <div class="subject-tags">
                    ${career.requiredSubjects.map(subject => `<span class="subject-tag">${subject}</span>`).join('')}
                </div>
            </div>
            <button class="action-btn" onclick="exploreCareer(${career.id})">
                <span>EXPLORE</span>
            </button>
        `;
        
        allCareersDiv.appendChild(card);
    });
}

// Setup universe section (now F1 Garage)
function setupUniverse() {
    // Create F1 cars in garage
    const garageContainer = document.getElementById('universeContainer');
    garageContainer.innerHTML = '';
    quizResults.slice(0, 12).forEach((career, index) => {
        const carContainer = document.createElement('div');
        carContainer.className = 'f1-car';
        
        // Assign F1 team colors based on index
        const teamColor = f1TeamColors[index % f1TeamColors.length];
        
        carContainer.style.left = `${10 + (index % 4) * 22}%`;
        carContainer.style.top = `${10 + Math.floor(index / 4) * 30}%`;
        
        carContainer.innerHTML = `
            <div class="f1-car-body" style="background: ${teamColor.primary}; box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);"></div>
            <div class="f1-car-wing-front" style="background: ${teamColor.secondary};"></div>
            <div class="f1-car-wing-rear" style="background: ${teamColor.secondary};"></div>
            <div class="f1-car-wheel f1-wheel-front-left"></div>
            <div class="f1-car-wheel f1-wheel-front-right"></div>
            <div class="f1-car-wheel f1-wheel-rear-left"></div>
            <div class="f1-car-wheel f1-wheel-rear-right"></div>
            <div class="f1-car-cockpit"></div>
            <div class="f1-car-number">${index + 1}</div>
            <div class="f1-car-label">${career.title}</div>
        `;
        
        carContainer.onclick = () => exploreCareer(career.id);
        garageContainer.appendChild(carContainer);
    });
    
    // Draw radar chart
    drawRadarChart();
    
    // Show alternative careers
    showAlternativeCareers();
}

// Draw radar chart
function drawRadarChart() {
    const canvas = document.getElementById('radarCanvas');
    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 100;
    const sides = 6;
    const labels = ['Analytic', 'Creative', 'Social', 'Technical', 'Leadership', 'Stability'];
    const values = [
        userTraits.analytic,
        userTraits.creative,
        userTraits.social,
        userTraits.technical,
        userTraits.leadership,
        userTraits.stability
    ];
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw grid
    for (let i = 1; i <= 5; i++) {
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
        
        for (let j = 0; j <= sides; j++) {
            const angle = (Math.PI * 2 / sides) * j - Math.PI / 2;
            const x = centerX + Math.cos(angle) * radius * (i / 5);
            const y = centerY + Math.sin(angle) * radius * (i / 5);
            
            if (j === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }
        
        ctx.closePath();
        ctx.stroke();
    }
    
    // Draw axes
    for (let i = 0; i < sides; i++) {
        const angle = (Math.PI * 2 / sides) * i - Math.PI / 2;
        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius;
        
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(x, y);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.stroke();
        
        // Draw labels
        const labelX = centerX + Math.cos(angle) * (radius + 20);
        const labelY = centerY + Math.sin(angle) * (radius + 20);
        
        ctx.font = '12px Rajdhani';
        ctx.fillStyle = 'white';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(labels[i], labelX, labelY);
    }
    
    // Draw data
    ctx.beginPath();
    ctx.fillStyle = 'rgba(225, 6, 0, 0.3)';
    ctx.strokeStyle = '#e10600';
    ctx.lineWidth = 2;
    
    for (let i = 0; i <= sides; i++) {
        const angle = (Math.PI * 2 / sides) * (i % sides) - Math.PI / 2;
        const value = values[i % sides] / (quizQuestions.length * 2);
        const x = centerX + Math.cos(angle) * radius * value;
        const y = centerY + Math.sin(angle) * radius * value;
        
        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }
    
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
}

// Show alternative careers
function showAlternativeCareers() {
    const alternativeCareersDiv = document.getElementById('alternativeCareers');
    alternativeCareersDiv.innerHTML = '';
    
    const alternativeCareersList = careers
        .filter(career => !quizResults.find(result => result.id === career.id))
        .slice(0, 6);
    
    alternativeCareersList.forEach((career, index) => {
        const card = document.createElement('div');
        card.className = 'career-card';
        
        card.innerHTML = `
            <h3>${career.title}</h3>
            <p>${career.description}</p>
            <div class="match-percentage">
                <span>${career.salaryRange}</span>
            </div>
            <button class="action-btn" onclick="exploreCareer(${career.id})">
                <span>EXPLORE</span>
            </button>
        `;
        
        alternativeCareersDiv.appendChild(card);
    });
}

// Explore specific career
function exploreCareer(careerId) {
    const career = careers.find(c => c.id === careerId);
    if (!career) return;
    
    const modal = document.getElementById('careerModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalContent = document.getElementById('modalContent');
    
    modalTitle.textContent = career.title;
    modalContent.innerHTML = `
        <p>${career.description}</p>
        <div class="career-details">
            <div class="detail-row">
                <h3>Salary Range</h3>
                <p>${career.salaryRange}</p>
            </div>
            <div class="detail-row">
                <h3>Job Growth Score</h3>
                <div class="progress-bar-container">
                    <div class="progress-bar-small" style="width: ${career.jobGrowth * 10}%"></div>
                    <span>${career.jobGrowth}/10</span>
                </div>
            </div>
            <div class="detail-row">
                <h3>Required Subjects</h3>
                <div class="subject-tags">
                    ${career.requiredSubjects.map(subject => `<span class="subject-tag">${subject}</span>`).join('')}
                </div>
            </div>
            <div class="detail-row">
                <h3>Education Path</h3>
                <p>${career.educationPath}</p>
            </div>
            <div class="detail-row">
                <h3>A Day in the Life</h3>
                <p>${career.dayInLife}</p>
            </div>
            <div class="detail-row">
                <h3>Personality Traits</h3>
                <div class="traits-list">
                    ${Object.entries(career.traits).map(([trait, value]) => `
                        <div class="trait-item">
                            <span class="trait-name">${trait}:</span>
                            <div class="trait-bar">
                                <div class="trait-progress" style="width: ${value * 10}%"></div>
                                <span class="trait-value">${value}/10</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
    
    modal.style.display = 'flex';
}

// Close modal
function closeModal() {
    document.getElementById('careerModal').style.display = 'none';
}

// Restart quiz
function restartQuiz() {
    startQuiz();
}

// Toggle chatbot
function toggleChatbot() {
    const chatbot = document.getElementById('chatbot');
    chatbot.style.display = chatbot.style.display === 'flex' ? 'none' : 'flex';
    if (chatbot.style.display === 'flex') {
        document.getElementById('chatbotInput').focus();
    }
}

// Send chat message
function sendChatMessage() {
    const input = document.getElementById('chatbotInput');
    const message = input.value.trim();
    if (!message) return;
    
    const messagesDiv = document.getElementById('chatbotMessages');
    
    // Add user message
    const userMessage = document.createElement('div');
    userMessage.className = 'message user-message';
    userMessage.innerHTML = `
        <div class="message-content">
            <p>${message}</p>
        </div>
        <div class="message-avatar">
            <div class="avatar-helmet-small"></div>
        </div>
    `;
    messagesDiv.appendChild(userMessage);
    
    input.value = '';
    
    // Generate bot response
    setTimeout(() => {
        const botMessage = document.createElement('div');
        botMessage.className = 'message bot-message';
        
        const lowerMessage = message.toLowerCase();
        let response = '';
        
        if (lowerMessage.includes('career') || lowerMessage.includes('job')) {
            response = "Based on your quiz results, I recommend exploring the top matches in your results. Each career has detailed information about requirements and paths.";
        } else if (lowerMessage.includes('salary')) {
            response = "Salaries vary by career. Technical careers like Software Engineering range from R300,000-R800,000, while Medical careers can reach R1,200,000.";
        } else if (lowerMessage.includes('education')) {
            response = "Most careers require a bachelor's degree. Technical fields need specific degrees, while creative fields may accept diplomas with portfolios.";
        } else if (lowerMessage.includes('quiz') || lowerMessage.includes('test')) {
            response = "The quiz consists of 10 fun, personal questions that help identify your personality traits and match you with suitable careers. Ready to start your race?";
        } else {
            response = "I'm here to help with career guidance. Ask me about careers, education, salaries, or take the quiz to get personalized recommendations!";
        }
        
        botMessage.innerHTML = `
            <div class="message-avatar">
                <div class="avatar-helmet-small"></div>
            </div>
            <div class="message-content">
                <p>${response}</p>
            </div>
        `;
        messagesDiv.appendChild(botMessage);
        messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }, 1000);
}

// Add styles for F1 cars in garage
const carStyles = document.createElement('style');
carStyles.textContent = `
    .f1-car-label {
        position: absolute;
        bottom: -25px;
        left: 50%;
        transform: translateX(-50%);
        font-family: 'Oswald', sans-serif;
        font-size: 0.8rem;
        color: white;
        white-space: nowrap;
        text-align: center;
        width: 100%;
    }
    
    .career-details {
        margin-top: 20px;
    }
    
    .detail-row {
        margin-bottom: 20px;
    }
    
    .detail-row h3 {
        font-family: 'Oswald', sans-serif;
        font-size: 1.1rem;
        margin-bottom: 10px;
        color: var(--f1-red);
        font-weight: 600;
    }
    
    .progress-bar-container {
        display: flex;
        align-items: center;
        gap: 10px;
    }
    
    .progress-bar-small {
        height: 10px;
        background: var(--f1-red);
        border-radius: 5px;
        flex: 1;
    }
    
    .traits-list {
        display: flex;
        flex-direction: column;
        gap: 10px;
    }
    
    .trait-item {
        display: flex;
        align-items: center;
        gap: 10px;
    }
    
    .trait-name {
        width: 100px;
        text-transform: capitalize;
        font-family: 'Oswald', sans-serif;
    }
    
    .trait-bar {
        flex: 1;
        height: 10px;
        background: var(--f1-gray);
        border-radius: 5px;
        position: relative;
        overflow: hidden;
    }
    
    .trait-progress {
        height: 100%;
        background: var(--f1-red);
        border-radius: 5px;
    }
    
    .trait-value {
        margin-left: 10px;
        font-size: 0.9rem;
        font-family: 'Oswald', sans-serif;
    }
`;
document.head.appendChild(carStyles);

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('careerModal');
    if (event.target === modal) {
        closeModal();
    }
}

// Handle Enter key in chatbot
document.getElementById('chatbotInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        sendChatMessage();
    }
});
import { useState } from "react";
import "../styles/interview.scss";

const sampleData = {
  matchScore: 88,
  technicalQuestions: [
    {
      question:
        "Explain the different phases of a React component's lifecycle and how you manage them using hooks.",
      intention:
        "To assess the candidate's fundamental understanding of React's lifecycle methods and hooks.",
      answer:
        "Explain the major phases: Mounting (useEffect with empty dependency array), Updating (useEffect with specific dependencies), Unmounting (cleanup return in useEffect).",
    },
    {
      question:
        "How do you handle asynchronous operations in JavaScript, particularly in the context of fetching data from APIs?",
      intention:
        "To evaluate the candidate's proficiency in handling asynchronous JavaScript operations.",
      answer:
        "Callbacks → Promises (.then/.catch/.finally) → Async/Await (syntactic sugar over Promises with try/catch).",
    },
    {
      question:
        "Explain how JWT authentication works in a MERN stack application.",
      intention:
        "Assesses practical knowledge of implementing secure authentication mechanisms.",
      answer:
        "Login → Server creates JWT → Client stores token → Sends in Authorization header → Server verifies signature and expiration.",
    },
    {
      question: "What are middleware functions in Express.js?",
      intention:
        "Check the candidate's understanding of Express.js architecture.",
      answer:
        "Functions with access to req, res, next. Used for logging, auth, body parsing, error handling.",
    },
    {
      question:
        "Explain the fundamental differences between SQL and NoSQL databases.",
      intention:
        "Gauge the candidate's understanding of different database paradigms.",
      answer:
        "SQL: relational, schema-based, vertical scale. NoSQL: flexible schema, horizontal scale. Choose MongoDB for hierarchical data, rapid iteration, MERN stack alignment.",
    },
  ],
  behavioralQuestions: [
    {
      question:
        "Tell me about a challenging technical problem you faced in one of your projects.",
      intention:
        "Understand the candidate's problem-solving skills and resilience.",
      answer:
        "Use STAR method. Describe a specific project challenge, the steps taken, and the positive outcome.",
    },
    {
      question:
        "How do you stay updated with new technologies and best practices in web development?",
      intention: "Assess initiative and passion for continuous learning.",
      answer:
        "Follow industry blogs, online courses, docs, developer communities, personal experiments.",
    },
    {
      question:
        "Describe a time when you had to learn a new technology quickly for a project.",
      intention: "Evaluate adaptability and self-directed learning.",
      answer:
        "Describe context, what you needed to learn, resources used, and successful application.",
    },
    {
      question: "Why are you interested in a MERN Stack Developer role?",
      intention:
        "Understand motivation for pursuing a MERN Stack role and alignment with requirements.",
      answer:
        "Express genuine enthusiasm for full-stack development, highlight how projects align with MERN technologies.",
    },
  ],
  skillGaps: [
    { skill: "Redux or Context API experience", severity: "medium" },
    { skill: "Deployment experience (Vercel, Netlify, AWS)", severity: "medium" },
    { skill: "HTML/CSS deep knowledge and responsive design", severity: "low" },
  ],
  preparationPlans: [
    {
      day: 1,
      topic: "JavaScript Fundamentals & ES6+",
      tasks:
        "Review closures, 'this', prototypes, event loop. Practice ES6+ features. Solve 2-3 intermediate JavaScript coding challenges.",
    },
    {
      day: 2,
      topic: "React.js Basics & Hooks",
      tasks:
        "Solidify React basics: components, props, state. Understand useState, useEffect. Build a small functional component.",
    },
    {
      day: 3,
      topic: "Advanced React & State Management",
      tasks:
        "Context API, React Router, component lifecycle, performance optimization (memo, useCallback, useMemo). Briefly read about Redux.",
    },
    {
      day: 4,
      topic: "Node.js & Express.js",
      tasks:
        "Setting up a server, routing, middleware, request/response cycle. Build simple RESTful API endpoints.",
    },
    {
      day: 5,
      topic: "MongoDB, Mongoose & API Security",
      tasks:
        "Data modeling, schemas, CRUD. Implement JWT-based authentication and basic RBAC.",
    },
    {
      day: 6,
      topic: "Version Control, Deployment & DSA Review",
      tasks:
        "Git commands, GitHub workflow. Research deployment strategies. Review common DSA with time/space complexity.",
    },
    {
      day: 7,
      topic: "Mock Interviews & Project Presentation",
      tasks:
        "Conduct mock interviews (technical + behavioral). Practice explaining projects. Prepare questions for interviewer.",
    },
  ],
};

const SECTIONS = {
  TECHNICAL: "technical",
  BEHAVIORAL: "behavioral",
  ROADMAP: "roadmap",
};

const severityClass = (severity) => {
  if (severity === "high") return "badge badge--high";
  if (severity === "medium") return "badge badge--medium";
  return "badge badge--low";
};

const Interview = ({ data = sampleData }) => {
  const [activeSection, setActiveSection] = useState(SECTIONS.TECHNICAL);
  const [expandedIdx, setExpandedIdx] = useState(null);

  const toggleExpand = (idx) => {
    setExpandedIdx((prev) => (prev === idx ? null : idx));
  };

  const renderContent = () => {
    switch (activeSection) {
      case SECTIONS.TECHNICAL:
        return (
          <div className="questions-list">
            {data.technicalQuestions.map((q, i) => (
              <div
                key={i}
                className={`question-card ${expandedIdx === i ? "question-card--open" : ""}`}
              >
                <button
                  className="question-card__header"
                  onClick={() => toggleExpand(i)}
                >
                  <span className="question-card__num">Q{i + 1}</span>
                  <span className="question-card__text">{q.question}</span>
                  <span className="question-card__chevron">
                    {expandedIdx === i ? "▲" : "▼"}
                  </span>
                </button>
                {expandedIdx === i && (
                  <div className="question-card__body">
                    <div className="question-card__intention">
                      <span className="label">Intention:</span> {q.intention}
                    </div>
                    <div className="question-card__answer">
                      <span className="label">Answer Guide:</span> {q.answer}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        );

      case SECTIONS.BEHAVIORAL:
        return (
          <div className="questions-list">
            {data.behavioralQuestions.map((q, i) => (
              <div
                key={i}
                className={`question-card ${expandedIdx === i ? "question-card--open" : ""}`}
              >
                <button
                  className="question-card__header"
                  onClick={() => toggleExpand(i)}
                >
                  <span className="question-card__num">B{i + 1}</span>
                  <span className="question-card__text">{q.question}</span>
                  <span className="question-card__chevron">
                    {expandedIdx === i ? "▲" : "▼"}
                  </span>
                </button>
                {expandedIdx === i && (
                  <div className="question-card__body">
                    <div className="question-card__intention">
                      <span className="label">Intention:</span> {q.intention}
                    </div>
                    <div className="question-card__answer">
                      <span className="label">Answer Guide:</span> {q.answer}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        );

      case SECTIONS.ROADMAP:
        return (
          <div className="roadmap-list">
            {data.preparationPlans.map((plan, i) => (
              <div key={i} className="roadmap-card">
                <div className="roadmap-card__day">Day {plan.day}</div>
                <div className="roadmap-card__content">
                  <div className="roadmap-card__topic">{plan.topic}</div>
                  <div className="roadmap-card__tasks">{plan.tasks}</div>
                </div>
              </div>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="interview-page">
      {/* Score Banner */}
      <div className="score-banner">
        <span className="score-banner__label">Match Score</span>
        <span className="score-banner__value">{data.matchScore}%</span>
      </div>

      <div className="interview-layout">
        {/* Left Sidebar */}
        <aside className="interview-sidebar">
          <nav className="sidebar-nav">
            <button
              className={`sidebar-nav__item ${activeSection === SECTIONS.TECHNICAL ? "sidebar-nav__item--active" : ""}`}
              onClick={() => {
                setActiveSection(SECTIONS.TECHNICAL);
                setExpandedIdx(null);
              }}
            >
              Technical Questions
            </button>
            <button
              className={`sidebar-nav__item ${activeSection === SECTIONS.BEHAVIORAL ? "sidebar-nav__item--active" : ""}`}
              onClick={() => {
                setActiveSection(SECTIONS.BEHAVIORAL);
                setExpandedIdx(null);
              }}
            >
              Behavioral Questions
            </button>
            <button
              className={`sidebar-nav__item ${activeSection === SECTIONS.ROADMAP ? "sidebar-nav__item--active" : ""}`}
              onClick={() => {
                setActiveSection(SECTIONS.ROADMAP);
                setExpandedIdx(null);
              }}
            >
              Road Map
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="interview-main">
          <div className="interview-main__title">
            {activeSection === SECTIONS.TECHNICAL && "Technical Questions"}
            {activeSection === SECTIONS.BEHAVIORAL && "Behavioral Questions"}
            {activeSection === SECTIONS.ROADMAP && "Preparation Road Map"}
          </div>
          {renderContent()}
        </main>

        {/* Right Sidebar */}
        <aside className="interview-right">
          <div className="skill-gaps">
            <div className="skill-gaps__title">Skill Gaps</div>
            <div className="skill-gaps__list">
              {data.skillGaps.map((gap, i) => (
                <span key={i} className={severityClass(gap.severity)}>
                  {gap.skill}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Interview;

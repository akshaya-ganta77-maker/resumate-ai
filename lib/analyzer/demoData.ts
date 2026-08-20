export interface DemoSample {
  id: string;
  name: string;
  role: string;
  resumeFileName: string;
  resumeText: string;
  jobDescriptionText: string;
}

export const DEMO_SAMPLES: DemoSample[] = [
  {
    id: "fullstack-developer",
    name: "Full Stack Engineer (React + Node.js)",
    role: "Full Stack Software Engineer",
    resumeFileName: "Alex_Chen_Software_Engineer_Resume.pdf",
    resumeText: `ALEX CHEN
alex.chen.dev@gmail.com | (415) 890-2341 | San Francisco, CA
linkedin.com/in/alexchen-dev | github.com/alexchen-eng | alexchen.dev

PROFESSIONAL SUMMARY
Proactive Full-Stack Software Engineer with 2+ years of experience designing, developing, and deploying scalable web applications using React, TypeScript, Node.js, and PostgreSQL. Passionate about performant system architecture, clean code, and intuitive user experiences.

TECHNICAL SKILLS
• Programming Languages: JavaScript (ES6+), TypeScript, Python, SQL, HTML5, CSS3, C++
• Frontend Frameworks: React, Next.js, Redux Toolkit, Tailwind CSS, Vite
• Backend & APIs: Node.js, Express, REST APIs, GraphQL, Fastify
• Databases: PostgreSQL, MongoDB, Redis, SQLite
• Cloud & DevOps: Docker, Git, GitHub Actions, AWS (S3, EC2), Linux, CI/CD
• Testing & Practices: Jest, Cypress, Agile, Scrum, TDD, Microservices

WORK EXPERIENCE
Full Stack Developer Intern | CloudScale Solutions
June 2023 - Present | San Francisco, CA
• Architected and deployed a customer analytics dashboard in Next.js and TypeScript, reducing page load times by 42% for 25,000+ monthly active users.
• Developed 18+ reusable React components styled with Tailwind CSS, establishing a unified design system across 4 web apps.
• Engineered scalable RESTful API endpoints in Node.js and Express with PostgreSQL, optimizing complex relational queries to reduce database latency by 35%.
• Integrated Redis caching layer for session tokens and high-frequency queries, cutting API response times from 420ms to 65ms.
• Configured automated GitHub Actions CI/CD pipelines for automated unit tests (Jest) and linting, accelerating release cycle by 2x.

Software Engineering Project Lead | University Tech Incubator
September 2022 - May 2023 | Berkeley, CA
• Led a team of 4 engineers to build an open-source collaborative task management tool using React, Node.js, and MongoDB.
• Implemented real-time WebSocket notifications and synchronized state across concurrent users with sub-50ms latency.
• Containerized frontend and backend services using Docker and orchestrated development environments with Docker Compose.

KEY PROJECTS
DevPulse - Real-time Developer Productivity Platform | React, TypeScript, Node.js, PostgreSQL, Docker
• Spearheaded development of a real-time developer metrics aggregator tracking GitHub PR velocity and test coverage.
• Built interactive data visualizations using Chart.js and Tailwind CSS with dark-mode support.
• Deployed microservices on AWS EC2 and configured S3 buckets for media assets, scaling to 1,200+ registered developers.

AI Resume Optimizer | Python, FastAPI, React, Tailwind CSS
• Built a web tool utilizing natural language processing to score student resumes against internship postings.
• Extracted key technical skills and computed match percentages with 92% parsing accuracy.

EDUCATION
Bachelor of Science in Computer Science
University of California, Berkeley | Expected May 2024
Relevant Coursework: Data Structures & Algorithms, Operating Systems, Database Systems, Computer Networks, Software Engineering.`,

    jobDescriptionText: `Position: Full Stack Software Engineer (React / Node.js / Cloud)
Company: Nexus Innovations
Location: Hybrid / Remote

About the Role:
We are seeking a talented Full Stack Software Engineer to join our core product team. In this role, you will build and scale high-performance web applications, design intuitive user interfaces, and develop robust backend APIs.

Responsibilities:
• Develop responsive, accessible web interfaces using React, Next.js, TypeScript, and modern CSS/Tailwind CSS.
• Design, implement, and maintain scalable REST APIs and microservices using Node.js and Express or FastAPI.
• Work with relational and non-relational databases including PostgreSQL, MySQL, and MongoDB.
• Implement cloud infrastructure and CI/CD pipelines using AWS, Docker, Kubernetes, and GitHub Actions.
• Collaborate with cross-functional teams in an Agile/Scrum environment to deliver high-quality features.
• Write clean, testable code with comprehensive unit and integration testing (Jest, Cypress).

Required Qualifications:
• Bachelor's degree in Computer Science, Software Engineering, or related field (or equivalent practical experience).
• Strong proficiency in JavaScript, TypeScript, React, and Node.js.
• Experience designing relational database schemas in PostgreSQL or SQL.
• Solid understanding of version control with Git and GitHub.
• Familiarity with containerization tools such as Docker.
• Excellent communication skills and passion for continuous learning.

Preferred Qualifications:
• Experience with cloud platforms (AWS, Azure, or GCP).
• Knowledge of caching mechanisms with Redis.
• Familiarity with Python, Next.js App Router, or GraphQL.
• Experience with Kubernetes and automated CI/CD deployment pipelines.`,
  },
  {
    id: "data-ai-intern",
    name: "Machine Learning / Data Science Intern",
    role: "Data Science & AI Intern",
    resumeFileName: "Maya_Patel_Data_Science_Resume.pdf",
    resumeText: `MAYA PATEL
maya.patel.ai@gmail.com | (206) 555-0192 | Seattle, WA
linkedin.com/in/mayapatel-ds | github.com/mayapatel-ai

SUMMARY
Motivated Computer Science & Data Science student with expertise in Python, Machine Learning, Pandas, Scikit-Learn, and PyTorch. Experienced in statistical modeling, exploratory data analysis, and deploying ML pipelines.

TECHNICAL SKILLS
• Languages: Python, SQL, R, C++, Bash
• ML & Data Science: Machine Learning, Deep Learning, Pandas, NumPy, Scikit-Learn, TensorFlow, PyTorch, Matplotlib, Seaborn
• Tools & Cloud: Git, GitHub, Docker, AWS S3, Jupyter, PostgreSQL, Tableau

PROJECTS
Customer Churn Prediction Engine | Python, Scikit-Learn, Pandas, XGBoost
• Developed a predictive ML model on 50,000+ telecom customer records to identify churn risk with 88% ROC-AUC score.
• Engineered 24 new features and performed cross-validation hyperparameter tuning.
• Deployed interactive inference dashboard using Streamlit and Docker.

Neural Image Classification | PyTorch, NumPy, OpenCV
• Built a Convolutional Neural Network (CNN) in PyTorch to classify medical imaging datasets with 94.2% accuracy.
• Applied data augmentation techniques reducing overfitting by 18%.

EDUCATION
B.S. in Data Science & Artificial Intelligence
University of Washington | GPA: 3.85 | Class of 2025`,

    jobDescriptionText: `Role: Machine Learning & Data Science Intern
Company: Synthetix AI Labs

We are looking for an ML Intern to join our research and development team. You will work on predictive models, data extraction, and machine learning pipelines.

Key Requirements:
• Strong programming skills in Python and SQL.
• Hands-on experience with Pandas, NumPy, and Scikit-Learn.
• Understanding of deep learning frameworks such as PyTorch or TensorFlow.
• Experience with version control (Git / GitHub) and containerization (Docker).
• Background in statistics, data cleaning, and feature engineering.`,
  }
];

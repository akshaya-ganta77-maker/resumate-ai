export interface SkillDefinition {
  name: string;
  category: "Languages" | "Frontend" | "Backend" | "Database" | "Cloud & DevOps" | "AI & Data" | "Tools & Practices";
  aliases: string[];
  description: string;
  recommendationTip?: string;
}

export const SKILL_DATABASE: SkillDefinition[] = [
  // Programming Languages
  {
    name: "Python",
    category: "Languages",
    aliases: ["python", "python3", "py"],
    description: "Versatile high-level programming language widely used in web development, automation, and AI/ML.",
    recommendationTip: "Highlight Python frameworks (Django/FastAPI) or data libraries you've used in production or projects."
  },
  {
    name: "Java",
    category: "Languages",
    aliases: ["java", "core java", "j2ee"],
    description: "Object-oriented language popular for enterprise applications, Android development, and distributed systems.",
    recommendationTip: "Specify your experience with Spring Boot, JVM performance, or microservices architecture."
  },
  {
    name: "JavaScript",
    category: "Languages",
    aliases: ["javascript", "js", "ecmascript", "es6", "es6+"],
    description: "Core scripting language of the modern web for building interactive client-side and server-side applications.",
    recommendationTip: "Mention modern ES6+ features, async/await patterns, and DOM manipulation or Node.js runtime experience."
  },
  {
    name: "TypeScript",
    category: "Languages",
    aliases: ["typescript", "ts"],
    description: "Typed superset of JavaScript providing static type checking and enhanced developer tooling.",
    recommendationTip: "Mention experience with TypeScript interfaces, generics, and strict type safety in large codebases."
  },
  {
    name: "C",
    category: "Languages",
    aliases: ["c lang", "\\bc\\b"],
    description: "Low-level procedural language fundamental to systems programming, embedded systems, and OS development.",
    recommendationTip: "Reference memory management, pointers, and performance-critical systems implementations."
  },
  {
    name: "C++",
    category: "Languages",
    aliases: ["c\\+\\+", "cpp"],
    description: "High-performance systems language with OOP and generic programming capabilities.",
    recommendationTip: "Showcase STL usage, multi-threading, modern C++ (C++17/20), and low-latency algorithmic solutions."
  },
  {
    name: "C#",
    category: "Languages",
    aliases: ["c#", "csharp", "c-sharp"],
    description: "Modern, object-oriented language developed by Microsoft for .NET applications and game development.",
    recommendationTip: "Highlight .NET Core, ASP.NET Web APIs, or Unity development."
  },
  {
    name: "Go",
    category: "Languages",
    aliases: ["golang", "\\bgo\\b"],
    description: "Google's open-source compiled language designed for concurrency, cloud services, and microservices.",
    recommendationTip: "Mention goroutines, channels, REST/gRPC microservices, and backend performance."
  },
  {
    name: "Rust",
    category: "Languages",
    aliases: ["rust", "rustlang"],
    description: "Systems programming language focused on safety, memory speed, and concurrency without a garbage collector.",
    recommendationTip: "Highlight memory safety patterns, Tokio async runtime, or WebAssembly (Wasm) integration."
  },
  {
    name: "PHP",
    category: "Languages",
    aliases: ["php", "php8"],
    description: "Server-side scripting language primarily suited for web development and content management platforms.",
    recommendationTip: "Reference Laravel or Symfony framework experience."
  },
  {
    name: "SQL",
    category: "Languages",
    aliases: ["sql", "structured query language", "pl/sql", "t-sql"],
    description: "Standard language for querying, managing, and manipulating relational database management systems.",
    recommendationTip: "Highlight complex joins, indexing, query optimization, and stored procedures."
  },

  // Frontend
  {
    name: "React",
    category: "Frontend",
    aliases: ["react", "react.js", "reactjs"],
    description: "Declarative component-based UI library for building responsive Single Page Applications (SPAs).",
    recommendationTip: "Include custom hooks, state management (Redux/Zustand), and component lifecycle optimization."
  },
  {
    name: "Next.js",
    category: "Frontend",
    aliases: ["next.js", "nextjs", "next js"],
    description: "Full-stack React framework enabling Server-Side Rendering (SSR), Static Site Generation, and API routes.",
    recommendationTip: "Mention App Router, Server Components, SSR/SSG caching, and SEO optimization."
  },
  {
    name: "HTML",
    category: "Frontend",
    aliases: ["html", "html5"],
    description: "Standard markup language for structuring web pages and web applications with semantic tags.",
    recommendationTip: "Emphasize semantic HTML5, accessibility (ARIA), and SEO structure."
  },
  {
    name: "CSS",
    category: "Frontend",
    aliases: ["css", "css3"],
    description: "Style sheet language used for describing the visual presentation and responsive layout of web documents.",
    recommendationTip: "Highlight responsive Flexbox/Grid layouts, CSS variables, and fluid animations."
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    aliases: ["tailwind", "tailwindcss", "tailwind css"],
    description: "Utility-first CSS framework for rapid and maintainable modern UI development.",
    recommendationTip: "Mention building custom design systems, dark mode theming, and responsive component layouts."
  },
  {
    name: "Angular",
    category: "Frontend",
    aliases: ["angular", "angularjs", "angular 2+"],
    description: "Comprehensive enterprise framework by Google for building single-page client applications.",
    recommendationTip: "Highlight TypeScript, RxJS observables, dependency injection, and modular component architecture."
  },
  {
    name: "Vue",
    category: "Frontend",
    aliases: ["vue", "vue.js", "vuejs", "vue3"],
    description: "Progressive JavaScript framework for building user interfaces with high reactivity.",
    recommendationTip: "Reference Composition API, Pinia state management, and Vite tooling."
  },
  {
    name: "Redux",
    category: "Frontend",
    aliases: ["redux", "redux toolkit", "rtk"],
    description: "Predictable state container for JavaScript applications with centralized state logic.",
    recommendationTip: "Mention Redux Toolkit, asynchronous thunks, and state normalization."
  },

  // Backend
  {
    name: "Node.js",
    category: "Backend",
    aliases: ["node.js", "nodejs", "node"],
    description: "Event-driven asynchronous JavaScript runtime built on Chrome's V8 engine for backend systems.",
    recommendationTip: "Mention building scalable REST APIs, WebSocket real-time feeds, or event-driven workers."
  },
  {
    name: "Express",
    category: "Backend",
    aliases: ["express", "express.js", "expressjs"],
    description: "Fast, unopinionated, minimalist web framework for Node.js backend development.",
    recommendationTip: "Reference custom middleware, authentication pipelines, and route structuring."
  },
  {
    name: "Django",
    category: "Backend",
    aliases: ["django", "django rest framework", "drf"],
    description: "High-level Python web framework encouraging rapid development and clean, pragmatic design.",
    recommendationTip: "Highlight Django ORM, REST Framework APIs, and built-in security features."
  },
  {
    name: "FastAPI",
    category: "Backend",
    aliases: ["fastapi", "fast-api"],
    description: "Modern, high-performance web framework for building APIs with Python based on standard type hints.",
    recommendationTip: "Mention asynchronous endpoints (asyncio), Pydantic validation, and OpenAPI documentation."
  },
  {
    name: "Flask",
    category: "Backend",
    aliases: ["flask"],
    description: "Lightweight Python micro-framework for building modular web services and microservices.",
    recommendationTip: "Highlight microservices architecture, blueprint structure, and SQLAlchemy integration."
  },
  {
    name: "Spring Boot",
    category: "Backend",
    aliases: ["spring boot", "springboot", "spring framework"],
    description: "Enterprise Java framework for creating standalone, production-grade microservices.",
    recommendationTip: "Mention dependency injection, Spring Security, Spring Data JPA, and microservices."
  },
  {
    name: "REST API",
    category: "Backend",
    aliases: ["rest", "rest api", "restful", "restful api", "rest apis"],
    description: "Architectural style for network-based hypermedia systems and HTTP endpoint communication.",
    recommendationTip: "Highlight CRUD design, status codes, JWT authentication, rate limiting, and documentation."
  },
  {
    name: "GraphQL",
    category: "Backend",
    aliases: ["graphql", "apollo graphql"],
    description: "Query language for APIs that gives clients power to request exactly what they need.",
    recommendationTip: "Mention schema design, resolvers, and caching with Apollo Client/Server."
  },

  // Databases
  {
    name: "MySQL",
    category: "Database",
    aliases: ["mysql"],
    description: "Popular open-source relational database management system powered by SQL.",
    recommendationTip: "Mention relational schema modeling, foreign keys, transaction ACIDity, and indexing."
  },
  {
    name: "PostgreSQL",
    category: "Database",
    aliases: ["postgresql", "postgres", "psql"],
    description: "Advanced open-source object-relational database with high extensibility and SQL compliance.",
    recommendationTip: "Highlight JSONB columns, complex joins, indexing strategies, and connection pooling."
  },
  {
    name: "MongoDB",
    category: "Database",
    aliases: ["mongodb", "mongo", "nosql"],
    description: "Document-oriented NoSQL database designed for scalability and developer agility with JSON-like documents.",
    recommendationTip: "Mention aggregation pipelines, schema validation with Mongoose, and replica sets."
  },
  {
    name: "Redis",
    category: "Database",
    aliases: ["redis"],
    description: "In-memory data structure store used as a database, cache, message broker, and streaming engine.",
    recommendationTip: "Highlight caching strategies, TTL management, pub/sub queues, and session storage."
  },
  {
    name: "SQLite",
    category: "Database",
    aliases: ["sqlite", "sqlite3"],
    description: "Lightweight, serverless, self-contained SQL database engine embedded in client/local applications.",
    recommendationTip: "Mention local storage, embedded devices, or fast local testing workflows."
  },

  // Cloud & DevOps
  {
    name: "AWS",
    category: "Cloud & DevOps",
    aliases: ["aws", "amazon web services", "ec2", "s3", "lambda", "cloudwatch"],
    description: "Comprehensive cloud computing platform offering compute, storage, databases, and serverless.",
    recommendationTip: "Specify specific services used such as S3, EC2, Lambda, DynamoDB, or IAM policies."
  },
  {
    name: "Azure",
    category: "Cloud & DevOps",
    aliases: ["azure", "microsoft azure"],
    description: "Microsoft's cloud computing service for building, testing, deploying, and managing applications.",
    recommendationTip: "Mention Azure App Services, Azure Functions, or Blob Storage experience."
  },
  {
    name: "GCP",
    category: "Cloud & DevOps",
    aliases: ["gcp", "google cloud", "google cloud platform"],
    description: "Google's suite of cloud computing services including Compute Engine, BigQuery, and Kubernetes Engine.",
    recommendationTip: "Highlight Cloud Run, BigQuery, or GKE deployments."
  },
  {
    name: "Docker",
    category: "Cloud & DevOps",
    aliases: ["docker", "containerization", "dockerfile", "docker-compose"],
    description: "Platform for developing, shipping, and running applications inside isolated lightweight containers.",
    recommendationTip: "Reference multi-stage builds, Docker Compose orchestration, and image optimization."
  },
  {
    name: "Kubernetes",
    category: "Cloud & DevOps",
    aliases: ["kubernetes", "k8s"],
    description: "Open-source system for automating deployment, scaling, and management of containerized applications.",
    recommendationTip: "Mention Helm charts, ingress controllers, pod scaling, and deployment manifests."
  },
  {
    name: "Git",
    category: "Cloud & DevOps",
    aliases: ["git", "version control", "vcs"],
    description: "Distributed version control system for tracking changes in source code during software development.",
    recommendationTip: "Showcase branching strategies (Gitflow/Trunk-based), rebasing, and merge conflict resolution."
  },
  {
    name: "GitHub",
    category: "Cloud & DevOps",
    aliases: ["github", "github actions", "gitlab"],
    description: "Code hosting platform for collaboration, CI/CD pipelines, and pull request code reviews.",
    recommendationTip: "Mention automated CI/CD workflows, automated testing, and open-source contributions."
  },
  {
    name: "CI/CD",
    category: "Cloud & DevOps",
    aliases: ["ci/cd", "continuous integration", "continuous deployment", "jenkins", "github actions"],
    description: "Automated practices to continuously integrate code changes, run automated tests, and deploy.",
    recommendationTip: "Highlight automated build pipelines, unit/integration test runners, and zero-downtime deployment."
  },
  {
    name: "Linux",
    category: "Cloud & DevOps",
    aliases: ["linux", "ubuntu", "bash", "shell scripting", "unix"],
    description: "Open-source Unix-like operating system kernel powering server infrastructure and developer environments.",
    recommendationTip: "Mention shell scripting, systemd service configuration, and server administration."
  },

  // AI & Data
  {
    name: "Machine Learning",
    category: "AI & Data",
    aliases: ["machine learning", "ml", "supervised learning", "unsupervised learning"],
    description: "Subfield of AI focusing on algorithms that learn from data and improve accuracy over time.",
    recommendationTip: "Mention model training, validation metrics (F1/AUC), feature engineering, and inference pipelines."
  },
  {
    name: "Pandas",
    category: "AI & Data",
    aliases: ["pandas"],
    description: "Fast, powerful, and flexible open-source Python data analysis and manipulation library.",
    recommendationTip: "Highlight data cleaning, grouping/aggregations, handling missing data, and DataFrame transformations."
  },
  {
    name: "NumPy",
    category: "AI & Data",
    aliases: ["numpy"],
    description: "Fundamental package for scientific computing with Python, offering N-dimensional array objects.",
    recommendationTip: "Mention vectorized operations, matrix math, and performance array processing."
  },
  {
    name: "TensorFlow",
    category: "AI & Data",
    aliases: ["tensorflow", "tf", "keras"],
    description: "End-to-end open-source machine learning platform by Google for deep neural network models.",
    recommendationTip: "Highlight neural network architecture design, model training, and exporting models (TFLite/ONNX)."
  },
  {
    name: "PyTorch",
    category: "AI & Data",
    aliases: ["pytorch", "torch"],
    description: "Popular open-source machine learning framework by Meta based on the Torch library with dynamic computation.",
    recommendationTip: "Mention GPU acceleration, custom PyTorch modules, loss functions, and transfer learning."
  },
  {
    name: "Scikit-Learn",
    category: "AI & Data",
    aliases: ["scikit-learn", "sklearn"],
    description: "Simple and efficient Python tools for predictive data analysis and classic ML algorithms.",
    recommendationTip: "Mention regression, classification, clustering, cross-validation, and hyperparameter tuning."
  },
  {
    name: "Deep Learning",
    category: "AI & Data",
    aliases: ["deep learning", "neural networks", "cnn", "rnn", "transformer"],
    description: "Subset of machine learning based on artificial neural networks with representation learning.",
    recommendationTip: "Reference convolutional or transformer architectures and hyperparameter tuning."
  },
  {
    name: "NLP",
    category: "AI & Data",
    aliases: ["nlp", "natural language processing", "spacy", "nltk", "tokenization"],
    description: "Field of AI focused on the interaction between computers and human language through text and speech.",
    recommendationTip: "Mention text preprocessing, TF-IDF, embeddings, sentiment analysis, or LLM prompting."
  }
];

export function normalizeText(text: string): string {
  return text.toLowerCase().replace(/[\r\n\t]+/g, " ").replace(/[^\w\s\+#\.\-]/g, " ").replace(/\s+/g, " ").trim();
}

export function detectSkillsInText(text: string): { skill: SkillDefinition; count: number; matchedAlias: string }[] {
  const normalized = ` ${normalizeText(text)} `;
  const results: { skill: SkillDefinition; count: number; matchedAlias: string }[] = [];

  for (const skill of SKILL_DATABASE) {
    let totalCount = 0;
    let foundAlias = "";

    for (const alias of skill.aliases) {
      let pattern: RegExp;
      const cleanAlias = alias.toLowerCase().trim();
      
      if (cleanAlias === "c" || cleanAlias === "go") {
        pattern = new RegExp(`\\b${cleanAlias}\\b`, "gi");
      } else if (cleanAlias.includes("+") || cleanAlias.includes("#") || cleanAlias.includes(".")) {
        const escaped = cleanAlias.replace(/[.+^${}()|[\]\\]/g, "\\$&");
        pattern = new RegExp(`(?:^|\\s|[,;()\\/])${escaped}(?:$|\\s|[,;()\\/])`, "gi");
      } else {
        pattern = new RegExp(`\\b${cleanAlias}\\b`, "gi");
      }

      const matches = normalized.match(pattern);
      if (matches && matches.length > 0) {
        totalCount += matches.length;
        if (!foundAlias) foundAlias = alias;
      }
    }

    if (totalCount > 0) {
      results.push({ skill, count: totalCount, matchedAlias: foundAlias });
    }
  }

  return results;
}

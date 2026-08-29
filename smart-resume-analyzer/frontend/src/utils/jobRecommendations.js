const CATEGORIES = {
  frontend: {
    name: 'Frontend Development',
    icon: 'Monitor',
    color: 'cyan',
    keywords: ['javascript', 'typescript', 'react', 'vue', 'angular', 'html', 'css', 'tailwind', 'next.js', 'nuxt.js', 'svelte', 'redux', 'webpack', 'vite', 'jquery', 'bootstrap', 'material ui', 'sass', 'less', 'figma'],
    roles: [
      { title: 'Frontend Developer', salary: '$70k - $120k', description: 'Build responsive user interfaces and interactive web applications using modern JavaScript frameworks.' },
      { title: 'React Developer', salary: '$80k - $140k', description: 'Specialize in building scalable React applications with state management and component architecture.' },
      { title: 'UI Engineer', salary: '$90k - $150k', description: 'Bridge the gap between design and engineering, creating pixel-perfect interfaces with great UX.' },
      { title: 'Frontend Architect', salary: '$130k - $180k', description: 'Design and implement frontend architecture, build systems, and developer tooling for large-scale apps.' },
      { title: 'Web Performance Engineer', salary: '$110k - $160k', description: 'Optimize web application performance, Core Web Vitals, and loading strategies.' },
    ],
    skillsToLearn: [
      { name: 'TypeScript', reason: 'Industry standard for type-safe frontend development' },
      { name: 'Next.js / Nuxt.js', reason: 'SSR frameworks are in high demand for production apps' },
      { name: 'Testing (Jest, Cypress)', reason: 'Testing skills make you stand out in interviews' },
      { name: 'Web Accessibility (a11y)', reason: 'Growing legal and UX requirement across industries' },
      { name: 'State Management (Zustand, Jotai)', reason: 'Modern alternatives to Redux gaining traction' },
      { name: 'GraphQL', reason: 'Common in modern frontend-backend communication' },
    ],
    certifications: [
      { name: 'Meta Front-End Developer Certificate', provider: 'Coursera / Meta' },
      { name: 'AWS Certified Cloud Practitioner', provider: 'Amazon Web Services' },
      { name: 'Google UX Design Certificate', provider: 'Google / Coursera' },
      { name: 'JavaScript Algorithms & DS', provider: 'freeCodeCamp' },
    ],
    careerTips: [
      'Build a portfolio with 3-5 polished projects showcasing different frameworks and patterns.',
      'Contribute to open-source UI libraries to build credibility and network with other developers.',
      'Learn basic backend skills (Node.js, REST APIs) to become a more versatile candidate.',
      'Stay updated with the React/Vue/Angular ecosystem — follow release blogs and changelogs.',
    ],
  },

  backend: {
    name: 'Backend Development',
    icon: 'Server',
    color: 'purple',
    keywords: ['node.js', 'express', 'nestjs', 'python', 'django', 'flask', 'fastapi', 'java', 'spring boot', 'c#', '.net', 'php', 'laravel', 'ruby', 'rails', 'go', 'golang', 'rust', 'graphql', 'rest api', 'microservices'],
    roles: [
      { title: 'Backend Developer', salary: '$80k - $130k', description: 'Design and build server-side logic, APIs, and database integrations for web applications.' },
      { title: 'API Engineer', salary: '$90k - $145k', description: 'Design, build, and maintain RESTful and GraphQL APIs serving millions of requests.' },
      { title: 'Platform Engineer', salary: '$120k - $170k', description: 'Build internal platforms, developer tools, and infrastructure abstractions for engineering teams.' },
      { title: 'Backend Architect', salary: '$140k - $200k', description: 'Design scalable system architectures, define coding standards, and lead technical decisions.' },
      { title: 'Distributed Systems Engineer', salary: '$130k - $190k', description: 'Build fault-tolerant, high-throughput distributed systems handling massive scale.' },
    ],
    skillsToLearn: [
      { name: 'System Design', reason: 'Critical for senior roles and architecture interviews' },
      { name: 'Message Queues (Kafka, RabbitMQ)', reason: 'Essential for async processing at scale' },
      { name: 'Caching (Redis, Memcached)', reason: 'Key to building performant backend systems' },
      { name: 'Containerization (Docker, K8s)', reason: 'Industry standard for deployment and scaling' },
      { name: 'API Security (OAuth, JWT)', reason: 'Security expertise is always in demand' },
      { name: 'gRPC / Protocol Buffers', reason: 'High-performance inter-service communication' },
    ],
    certifications: [
      { name: 'AWS Certified Developer Associate', provider: 'Amazon Web Services' },
      { name: 'Oracle Certified Java Programmer', provider: 'Oracle' },
      { name: 'MongoDB Certified Developer', provider: 'MongoDB University' },
      { name: 'Google Cloud Professional Developer', provider: 'Google Cloud' },
    ],
    careerTips: [
      'Master at least one language deeply rather than being shallow across many.',
      'Practice system design problems — they are the #1 differentiator for senior backend roles.',
      'Build projects that handle real concurrency, caching, and database optimization challenges.',
      'Learn to read and write technical RFCs — it demonstrates architectural thinking.',
    ],
  },

  fullstack: {
    name: 'Full Stack Development',
    icon: 'Layers',
    color: 'blue',
    keywords: ['fullstack', 'full-stack', 'full stack', 'mern', 'mean', 'react', 'node.js', 'django', 'spring boot', 'web developer'],
    roles: [
      { title: 'Full Stack Developer', salary: '$90k - $150k', description: 'Build end-to-end web applications handling both frontend interfaces and backend services.' },
      { title: 'Full Stack Engineer', salary: '$100k - $160k', description: 'Own features from database to UI, working across the entire technology stack.' },
      { title: 'Software Engineer', salary: '$95k - $155k', description: 'Versatile engineering role building features across frontend, backend, and infrastructure.' },
      { title: 'Technical Lead', salary: '$140k - $190k', description: 'Lead a team of engineers, make architectural decisions, and mentor junior developers.' },
      { title: 'Startup Engineer', salary: '$100k - $170k', description: 'Wear multiple hats in a fast-paced startup, building products from zero to one.' },
    ],
    skillsToLearn: [
      { name: 'DevOps (CI/CD, Docker)', reason: 'Full stack engineers are expected to deploy their own code' },
      { name: 'Cloud Services (AWS/GCP)', reason: 'Understanding cloud infrastructure makes you more impactful' },
      { name: 'Testing (Unit, Integration, E2E)', reason: 'Full coverage testing is essential for owning features end-to-end' },
      { name: 'Performance Optimization', reason: 'Bottleneck identification across the stack is a rare and valued skill' },
      { name: 'WebSockets / Real-time', reason: 'Real-time features are increasingly common in modern apps' },
      { name: 'Serverless (Lambda, Vercel)', reason: 'Lightweight deployment patterns for rapid prototyping' },
    ],
    certifications: [
      { name: 'AWS Certified Solutions Architect', provider: 'Amazon Web Services' },
      { name: 'Meta Full-Stack Engineer Certificate', provider: 'Coursera / Meta' },
      { name: 'Google Cloud Associate Engineer', provider: 'Google Cloud' },
      { name: 'Certified Kubernetes App Developer', provider: 'CNCF' },
    ],
    careerTips: [
      'Depth beats breadth — pick one frontend and one backend framework and master them.',
      'Ship side projects end-to-end (with auth, database, deployment) to prove full stack ability.',
      'Learn infrastructure basics — being able to deploy and monitor your own apps is a force multiplier.',
      'Contribute to both frontend and backend PRs at work to build a track record across the stack.',
    ],
  },

  datascience: {
    name: 'Data Science & ML',
    icon: 'BarChart3',
    color: 'green',
    keywords: ['python', 'machine learning', 'deep learning', 'tensorflow', 'pytorch', 'pandas', 'numpy', 'scikit-learn', 'data science', 'nlp', 'computer vision', 'statistics', 'r', 'jupyter', 'matplotlib', 'keras', 'data analysis', 'big data', 'spark', 'hadoop', 'tableau', 'power bi', 'ai', 'artificial intelligence', 'neural network'],
    roles: [
      { title: 'Data Scientist', salary: '$100k - $160k', description: 'Extract insights from data using statistical analysis, ML models, and visualization techniques.' },
      { title: 'Machine Learning Engineer', salary: '$120k - $190k', description: 'Build, train, and deploy ML models into production systems at scale.' },
      { title: 'AI/ML Research Engineer', salary: '$130k - $200k', description: 'Push the boundaries of AI by implementing and improving state-of-the-art models.' },
      { title: 'Data Analyst', salary: '$65k - $110k', description: 'Analyze business data to provide actionable insights and inform strategic decisions.' },
      { title: 'MLOps Engineer', salary: '$110k - $170k', description: 'Build and maintain ML pipelines, model serving infrastructure, and monitoring systems.' },
    ],
    skillsToLearn: [
      { name: 'MLOps (MLflow, Kubeflow)', reason: 'Deploying models is as important as building them' },
      { name: 'LLMs & Prompt Engineering', reason: 'Generative AI skills are the hottest market demand right now' },
      { name: 'SQL & Data Engineering', reason: 'Data pipelines are the foundation of every ML project' },
      { name: 'Cloud ML (SageMaker, Vertex AI)', reason: 'Cloud-native ML platforms are standard in industry' },
      { name: 'A/B Testing & Experimentation', reason: 'Quantifying impact is critical for data science credibility' },
      { name: 'Feature Engineering', reason: 'Often the biggest lever for improving model performance' },
    ],
    certifications: [
      { name: 'Google Professional ML Engineer', provider: 'Google Cloud' },
      { name: 'AWS Certified ML Specialty', provider: 'Amazon Web Services' },
      { name: 'TensorFlow Developer Certificate', provider: 'Google / TensorFlow' },
      { name: 'IBM Data Science Professional', provider: 'IBM / Coursera' },
    ],
    careerTips: [
      'Build an end-to-end ML portfolio project — from data collection to deployed model with monitoring.',
      'Publish your work on Kaggle, write blog posts, or present at meetups to build visibility.',
      'Learn to communicate results to non-technical stakeholders — storytelling with data is a superpower.',
      'Stay current with papers on arXiv and follow top ML researchers on social media.',
    ],
  },

  mba: {
    name: 'Business & Management (MBA)',
    icon: 'TrendingUp',
    color: 'orange',
    keywords: ['mba', 'business administration', 'management', 'marketing', 'finance', 'operations', 'human resources', 'hr', 'strategy', 'consulting', 'business development', 'stakeholder management', 'financial modeling', 'market research', 'supply chain', 'project management'],
    roles: [
      { title: 'Product Manager', salary: '$110k - $170k', description: 'Lead product strategy, define roadmaps, and collaborate with engineering and design teams.' },
      { title: 'Business Analyst', salary: '$80k - $130k', description: 'Analyze business processes, identify needs, and provide data-driven solutions for growth.' },
      { title: 'Marketing Manager', salary: '$85k - $145k', description: 'Develop and execute marketing campaigns, manage brand identity, and drive customer acquisition.' },
      { title: 'Operations Manager', salary: '$90k - $150k', description: 'Streamline business operations, manage supply chains, and improve organizational efficiency.' },
      { title: 'Financial Analyst', salary: '$85k - $140k', description: 'Analyze financial data, perform valuations, and provide investment recommendations.' },
    ],
    skillsToLearn: [
      { name: 'Data Visualization (Tableau/Power BI)', reason: 'Communicating insights through data is critical for management' },
      { name: 'Agile/Scrum Certification', reason: 'Modern product and project management is built on Agile' },
      { name: 'Financial Modeling', reason: 'Essential for high-level strategic decision making' },
      { name: 'Digital Marketing & SEO', reason: 'Core skill for modern marketing and growth roles' },
      { name: 'Strategic Thinking', reason: 'Moving from execution to high-level organizational strategy' },
    ],
    certifications: [
      { name: 'PMP (Project Management Professional)', provider: 'PMI' },
      { name: 'Certified Product Manager', provider: 'AIPMM' },
      { name: 'CFA Level 1/2/3', provider: 'CFA Institute' },
      { name: 'Google Digital Marketing & E-commerce', provider: 'Google' },
    ],
    careerTips: [
      'Focus on leadership experience — even small teams or projects demonstrate management potential.',
      'Network with alumni and industry leaders — MBA roles are often filled through relationships.',
      'Develop a strong personal brand on LinkedIn as a thought leader in your specialization.',
      'Master the art of storytelling with data to influence C-suite stakeholders.',
    ],
  },

  mca: {
    name: 'Computer Applications (MCA)',
    icon: 'Monitor',
    color: 'blue',
    keywords: ['mca', 'computer applications', 'software engineering', 'java', 'advanced java', 'python', 'database management', 'system analysis', 'software testing', 'network administration', 'it consultant', 'web technologies', 'cloud computing'],
    roles: [
      { title: 'Software Developer', salary: '$75k - $130k', description: 'Design and develop robust software applications using Java, Python, or C++.' },
      { title: 'Systems Analyst', salary: '$80k - $135k', description: 'Bridge the gap between business requirements and technical implementation.' },
      { title: 'Database Administrator', salary: '$85k - $140k', description: 'Manage and optimize complex database systems for performance and security.' },
      { title: 'IT Consultant', salary: '$90k - $150k', description: 'Provide strategic advice on technology infrastructure and software solutions.' },
      { title: 'Application Architect', salary: '$120k - $180k', description: 'Design high-level software architectures and define development standards.' },
    ],
    skillsToLearn: [
      { name: 'Cloud Computing (AWS/Azure)', reason: 'Modern applications are increasingly cloud-native' },
      { name: 'Microservices Architecture', reason: 'Essential for building scalable enterprise applications' },
      { name: 'DevOps & CI/CD', reason: 'Understanding the full software lifecycle is a major advantage' },
      { name: 'Big Data Analytics', reason: 'High demand for processing and analyzing large datasets' },
      { name: 'Cybersecurity Fundamentals', reason: 'Every developer must understand modern security practices' },
    ],
    certifications: [
      { name: 'Oracle Certified Java Professional', provider: 'Oracle' },
      { name: 'Microsoft Certified: Azure Developer Associate', provider: 'Microsoft' },
      { name: 'AWS Certified Solutions Architect', provider: 'AWS' },
      { name: 'Cisco Certified Network Associate (CCNA)', provider: 'Cisco' },
    ],
    careerTips: [
      'Build a strong GitHub profile with complex software projects showcasing architecture skills.',
      'Stay updated with the latest in cloud and AI technologies as the industry evolves.',
      'Contribute to open-source software to build a reputation in the global dev community.',
      'Practice technical writing — being able to document complex systems is a key senior skill.',
    ],
  },

  diploma: {
    name: 'Technical & Engineering Diploma',
    icon: 'Award',
    color: 'green',
    keywords: ['diploma', 'polytechnic', 'technical diploma', 'electrical diploma', 'mechanical diploma', 'civil diploma', 'it diploma', 'maintenance', 'troubleshooting', 'site supervision', 'technical support', 'cad', 'autocad'],
    roles: [
      { title: 'Junior Engineer', salary: '$40k - $70k', description: 'Support engineering projects with technical assistance and on-site supervision.' },
      { title: 'Technical Assistant', salary: '$35k - $60k', description: 'Provide support in laboratories, workshops, or engineering offices.' },
      { title: 'Service Engineer', salary: '$45k - $75k', description: 'Install, maintain, and repair technical equipment and machinery.' },
      { title: 'CAD Technician', salary: '$40k - $65k', description: 'Create detailed technical drawings and plans using CAD software.' },
      { title: 'Site Supervisor', salary: '$50k - $80k', description: 'Oversee construction or technical sites ensuring safety and quality standards.' },
    ],
    skillsToLearn: [
      { name: 'Advanced CAD/BIM', reason: 'Highly valued skill for design and construction roles' },
      { name: 'Project Coordination', reason: 'Bridge the gap between field work and project management' },
      { name: 'Health & Safety (OSHA)', reason: 'Critical for site-based and industrial roles' },
      { name: 'Basic Programming / PLC', reason: 'Essential for modern technical and maintenance roles' },
      { name: 'Quality Control Systems', reason: 'High demand in manufacturing and construction industries' },
    ],
    certifications: [
      { name: 'AutoCAD Certified Professional', provider: 'Autodesk' },
      { name: 'OSHA Safety Certification', provider: 'OSHA' },
      { name: 'NPTEL Technical Certifications', provider: 'NPTEL' },
      { name: 'Six Sigma Green Belt', provider: 'Various' },
    ],
    careerTips: [
      'Focus on gaining hands-on field experience — it is your biggest asset.',
      'Pursue a lateral entry degree (B.E./B.Tech) if you want to move into higher engineering roles.',
      'Master modern tools like AutoCAD or Revit to stay competitive in technical design.',
      'Build a portfolio of technical projects and field reports to showcase your practical skills.',
    ],
  },

  devops: {
    name: 'DevOps & Cloud Engineering',
    icon: 'Cloud',
    color: 'orange',
    keywords: ['aws', 'azure', 'gcp', 'docker', 'kubernetes', 'terraform', 'ansible', 'jenkins', 'ci/cd', 'github actions', 'gitlab ci', 'linux', 'nginx', 'prometheus', 'grafana', 'helm', 'devops', 'sre', 'cloud', 'infrastructure'],
    roles: [
      { title: 'DevOps Engineer', salary: '$100k - $160k', description: 'Automate infrastructure, build CI/CD pipelines, and ensure reliable deployments.' },
      { title: 'Cloud Engineer', salary: '$110k - $170k', description: 'Design, deploy, and manage cloud infrastructure on AWS, Azure, or GCP.' },
      { title: 'Site Reliability Engineer (SRE)', salary: '$130k - $190k', description: 'Ensure system reliability, build observability, and reduce incident response times.' },
      { title: 'Platform Engineer', salary: '$120k - $180k', description: 'Build internal developer platforms that improve engineering productivity and deployment velocity.' },
      { title: 'Infrastructure Architect', salary: '$150k - $210k', description: 'Design multi-region, fault-tolerant cloud architectures for enterprise-scale systems.' },
    ],
    skillsToLearn: [
      { name: 'Infrastructure as Code (Pulumi)', reason: 'Modern IaC alternatives to Terraform are gaining adoption' },
      { name: 'Service Mesh (Istio, Linkerd)', reason: 'Critical for microservices networking and observability' },
      { name: 'FinOps / Cloud Cost Optimization', reason: 'Cloud cost management is a top priority for every organization' },
      { name: 'Chaos Engineering', reason: 'Proactive reliability testing is a growing SRE practice' },
      { name: 'Security (DevSecOps)', reason: 'Shifting security left in the pipeline is increasingly required' },
      { name: 'Observability (OpenTelemetry)', reason: 'Unified observability is replacing fragmented monitoring tools' },
    ],
    certifications: [
      { name: 'AWS Solutions Architect Professional', provider: 'Amazon Web Services' },
      { name: 'Certified Kubernetes Administrator', provider: 'CNCF' },
      { name: 'HashiCorp Terraform Associate', provider: 'HashiCorp' },
      { name: 'Google Professional Cloud Architect', provider: 'Google Cloud' },
    ],
    careerTips: [
      'Get hands-on with at least one major cloud provider — real projects beat certifications alone.',
      'Automate everything you do manually more than twice — this mindset defines great DevOps engineers.',
      'Build a home lab or use free cloud tiers to practice Kubernetes, Terraform, and CI/CD pipelines.',
      'Learn to write postmortems — blameless incident analysis is a core SRE skill.',
    ],
  },

  mobile: {
    name: 'Mobile Development',
    icon: 'Smartphone',
    color: 'pink',
    keywords: ['react native', 'flutter', 'swift', 'swiftui', 'kotlin', 'ios', 'android', 'mobile', 'xcode', 'android studio', 'dart', 'objective-c', 'expo', 'capacitor', 'ionic'],
    roles: [
      { title: 'Mobile Developer', salary: '$85k - $140k', description: 'Build native and cross-platform mobile applications for iOS and Android.' },
      { title: 'iOS Developer', salary: '$95k - $155k', description: 'Create polished iOS applications using Swift, SwiftUI, and Apple frameworks.' },
      { title: 'Android Developer', salary: '$90k - $150k', description: 'Build Android applications using Kotlin, Jetpack Compose, and modern Android architecture.' },
      { title: 'React Native Developer', salary: '$90k - $145k', description: 'Build cross-platform mobile apps with a single codebase using React Native.' },
      { title: 'Mobile Architect', salary: '$140k - $190k', description: 'Design mobile app architectures, define patterns, and lead mobile engineering teams.' },
    ],
    skillsToLearn: [
      { name: 'Cross-Platform (Flutter/RN)', reason: 'Companies prefer shared codebases to reduce maintenance cost' },
      { name: 'App Performance Profiling', reason: 'Mobile performance directly impacts user retention' },
      { name: 'CI/CD for Mobile (Fastlane)', reason: 'Automated builds and releases are expected in professional teams' },
      { name: 'Push Notifications & Deep Links', reason: 'Core mobile engagement features every app needs' },
      { name: 'Offline-First Architecture', reason: 'Robust offline support differentiates great mobile apps' },
      { name: 'App Store Optimization', reason: 'Understanding ASO helps product-minded engineers stand out' },
    ],
    certifications: [
      { name: 'Google Associate Android Developer', provider: 'Google' },
      { name: 'Meta React Native Specialization', provider: 'Coursera / Meta' },
      { name: 'Apple Certified iOS Developer', provider: 'Apple' },
      { name: 'Flutter Development Bootcamp', provider: 'Udemy / App Brewery' },
    ],
    careerTips: [
      'Publish at least 2 apps on the App Store or Play Store — nothing beats shipped products.',
      'Master one platform deeply (iOS or Android) before going cross-platform.',
      'Focus on smooth animations and responsive UI — mobile users have zero tolerance for jank.',
      'Learn mobile-specific patterns: offline caching, background processing, and secure storage.',
    ],
  },

  cybersecurity: {
    name: 'Cybersecurity',
    icon: 'Shield',
    color: 'red',
    keywords: ['cybersecurity', 'security', 'penetration testing', 'ethical hacking', 'soc', 'siem', 'firewall', 'encryption', 'vulnerability', 'network security', 'information security', 'infosec', 'compliance', 'owasp', 'nist', 'iso 27001'],
    roles: [
      { title: 'Security Analyst', salary: '$75k - $120k', description: 'Monitor security systems, analyze threats, and respond to security incidents.' },
      { title: 'Penetration Tester', salary: '$90k - $140k', description: 'Simulate cyberattacks to identify vulnerabilities before malicious actors do.' },
      { title: 'Security Engineer', salary: '$110k - $170k', description: 'Design and implement security controls, tools, and infrastructure protections.' },
      { title: 'Cloud Security Engineer', salary: '$120k - $180k', description: 'Secure cloud environments, implement IAM policies, and ensure compliance.' },
      { title: 'CISO / Security Lead', salary: '$160k - $250k', description: 'Lead organizational security strategy, risk management, and compliance programs.' },
    ],
    skillsToLearn: [
      { name: 'Cloud Security (AWS/Azure)', reason: 'Cloud misconfigurations are the #1 breach vector' },
      { name: 'Incident Response & Forensics', reason: 'Every organization needs IR capability' },
      { name: 'Zero Trust Architecture', reason: 'Modern security paradigm replacing perimeter-based security' },
      { name: 'SIEM Tools (Splunk, Sentinel)', reason: 'Log analysis and threat detection are core SOC skills' },
      { name: 'Container Security', reason: 'Securing Docker/K8s is a growing specialization' },
      { name: 'Threat Modeling', reason: 'Proactive security design is more valuable than reactive patching' },
    ],
    certifications: [
      { name: 'CompTIA Security+', provider: 'CompTIA' },
      { name: 'Certified Ethical Hacker (CEH)', provider: 'EC-Council' },
      { name: 'CISSP', provider: 'ISC2' },
      { name: 'AWS Security Specialty', provider: 'Amazon Web Services' },
    ],
    careerTips: [
      'Practice on CTF platforms (HackTheBox, TryHackMe) to build hands-on offensive skills.',
      'Security certifications carry more weight in this field than most — invest in them early.',
      'Learn to write clear vulnerability reports — communication is critical in security roles.',
      'Understand both offensive and defensive sides — the best defenders think like attackers.',
    ],
  },

  database: {
    name: 'Database & Data Engineering',
    icon: 'Database',
    color: 'yellow',
    keywords: ['sql', 'mysql', 'postgresql', 'mongodb', 'redis', 'elasticsearch', 'data engineering', 'etl', 'data pipeline', 'data warehouse', 'snowflake', 'databricks', 'apache spark', 'apache kafka', 'airflow', 'dbt', 'bigquery'],
    roles: [
      { title: 'Data Engineer', salary: '$100k - $160k', description: 'Build and maintain data pipelines, ETL processes, and data warehouse architectures.' },
      { title: 'Database Administrator', salary: '$80k - $130k', description: 'Manage, optimize, and secure database systems ensuring high availability and performance.' },
      { title: 'Analytics Engineer', salary: '$95k - $150k', description: 'Bridge data engineering and analytics, building reliable data models and transformations.' },
      { title: 'Data Platform Engineer', salary: '$120k - $175k', description: 'Design and scale data infrastructure supporting analytics, ML, and real-time processing.' },
    ],
    skillsToLearn: [
      { name: 'Apache Spark / PySpark', reason: 'Standard for large-scale data processing' },
      { name: 'dbt (data build tool)', reason: 'Fastest growing tool in the modern data stack' },
      { name: 'Stream Processing (Kafka, Flink)', reason: 'Real-time data is increasingly critical for businesses' },
      { name: 'Data Governance & Quality', reason: 'Data reliability is a top priority as data volumes grow' },
      { name: 'Cloud Data Warehouses', reason: 'Snowflake, BigQuery, and Redshift dominate modern analytics' },
    ],
    certifications: [
      { name: 'Google Professional Data Engineer', provider: 'Google Cloud' },
      { name: 'AWS Data Analytics Specialty', provider: 'Amazon Web Services' },
      { name: 'Databricks Certified Data Engineer', provider: 'Databricks' },
      { name: 'Snowflake SnowPro Core', provider: 'Snowflake' },
    ],
    careerTips: [
      'Master SQL deeply — it remains the most important skill for any data role.',
      'Build a portfolio project with a complete data pipeline: ingestion, transformation, and visualization.',
      'Learn to think about data quality and observability, not just data movement.',
      'Understand cost optimization — cloud data processing bills can spiral quickly.',
    ],
  },

  qa: {
    name: 'QA & Test Engineering',
    icon: 'CheckCircle',
    color: 'teal',
    keywords: ['testing', 'qa', 'quality assurance', 'selenium', 'cypress', 'playwright', 'jest', 'mocha', 'automation testing', 'manual testing', 'test automation', 'appium', 'postman', 'jmeter', 'load testing', 'performance testing'],
    roles: [
      { title: 'QA Engineer', salary: '$70k - $115k', description: 'Ensure software quality through manual and automated testing processes.' },
      { title: 'Test Automation Engineer', salary: '$90k - $140k', description: 'Build and maintain automated test frameworks and CI/CD test pipelines.' },
      { title: 'SDET (Software Dev Engineer in Test)', salary: '$100k - $155k', description: 'Combine development and testing skills to build testing infrastructure and tools.' },
      { title: 'Performance Engineer', salary: '$110k - $160k', description: 'Identify and resolve performance bottlenecks through load testing and profiling.' },
    ],
    skillsToLearn: [
      { name: 'Playwright / Cypress', reason: 'Modern E2E frameworks replacing Selenium' },
      { name: 'API Testing (Postman, REST Assured)', reason: 'API testing catches issues before they reach the UI' },
      { name: 'Performance Testing (k6, Gatling)', reason: 'Load testing expertise commands premium salaries' },
      { name: 'CI/CD Integration', reason: 'Tests must run in pipelines to deliver real value' },
      { name: 'Contract Testing (Pact)', reason: 'Microservices need contract testing for reliable integration' },
    ],
    certifications: [
      { name: 'ISTQB Foundation Level', provider: 'ISTQB' },
      { name: 'AWS Certified DevOps Engineer', provider: 'Amazon Web Services' },
      { name: 'Certified Agile Tester', provider: 'iSQI' },
    ],
    careerTips: [
      'Transition from manual to automation testing — automation skills command significantly higher salaries.',
      'Learn to code in at least one language well — the best QA engineers are also good developers.',
      'Advocate for shift-left testing — catching bugs early saves exponentially more time and money.',
      'Build a testing portfolio showing frameworks you have built, not just tests you have written.',
    ],
  },

  uiux: {
    name: 'UI/UX Design',
    icon: 'Palette',
    color: 'violet',
    keywords: ['figma', 'sketch', 'adobe xd', 'ui design', 'ux design', 'user research', 'wireframe', 'prototype', 'usability', 'interaction design', 'design system', 'user interface', 'user experience', 'invision', 'zeplin'],
    roles: [
      { title: 'UI/UX Designer', salary: '$75k - $125k', description: 'Design intuitive user interfaces and experiences based on research and user needs.' },
      { title: 'Product Designer', salary: '$95k - $155k', description: 'Own the end-to-end design process from research to high-fidelity prototypes.' },
      { title: 'UX Researcher', salary: '$85k - $135k', description: 'Conduct user research, usability testing, and data analysis to inform design decisions.' },
      { title: 'Design Systems Engineer', salary: '$110k - $165k', description: 'Build and maintain scalable design systems bridging design and engineering.' },
    ],
    skillsToLearn: [
      { name: 'Prototyping (Figma, Framer)', reason: 'Interactive prototypes are essential for stakeholder buy-in' },
      { name: 'User Research Methods', reason: 'Data-driven design decisions lead to better outcomes' },
      { name: 'Design Tokens & Systems', reason: 'Scalable design systems are highly valued at larger companies' },
      { name: 'Basic Frontend (HTML/CSS/JS)', reason: 'Designers who can code bridge the design-dev gap effectively' },
      { name: 'Motion Design', reason: 'Micro-interactions and animations elevate user experience significantly' },
    ],
    certifications: [
      { name: 'Google UX Design Certificate', provider: 'Google / Coursera' },
      { name: 'Nielsen Norman UX Certification', provider: 'NN/g' },
      { name: 'Interaction Design Foundation', provider: 'IxDF' },
    ],
    careerTips: [
      'Build a case-study portfolio showing your process, not just final designs.',
      'Learn to present design decisions using data and user research, not just aesthetics.',
      'Collaborate closely with developers — understanding technical constraints makes you a better designer.',
      'Stay current with platform guidelines (Material Design, Human Interface Guidelines).',
    ],
  },

  sales: {
    name: 'Sales & Business Development',
    icon: 'TrendingUp',
    color: 'orange',
    keywords: ['sales', 'business development', 'b2b', 'b2c', 'account executive', 'sales executive', 'crm', 'cold calling', 'lead generation', 'negotiation', 'client relationship', 'marketing', 'revenue', 'quota', 'prospecting', 'salesforce', 'hubspot'],
    roles: [
      { title: 'Sales Executive', salary: '$60k - $120k', description: 'Drive revenue growth by acquiring new customers and expanding relationships with existing accounts.' },
      { title: 'Account Executive', salary: '$70k - $140k', description: 'Manage the entire sales cycle from prospecting to closing deals with enterprise clients.' },
      { title: 'Business Development Manager', salary: '$80k - $150k', description: 'Identify new market opportunities and establish strategic partnerships to drive business growth.' },
      { title: 'Sales Manager', salary: '$90k - $160k', description: 'Lead, mentor, and motivate a team of sales professionals to achieve and exceed revenue targets.' },
    ],
    skillsToLearn: [
      { name: 'CRM Administration', reason: 'Mastering tools like Salesforce makes you indispensable' },
      { name: 'Data Analysis', reason: 'Modern sales relies heavily on data-driven forecasting' },
      { name: 'Strategic Account Management', reason: 'Essential for moving from mid-market to enterprise sales' },
      { name: 'Digital Marketing Basics', reason: 'Helps align sales efforts with marketing campaigns' },
    ],
    certifications: [
      { name: 'Salesforce Certified Administrator', provider: 'Salesforce' },
      { name: 'HubSpot Sales Software Certification', provider: 'HubSpot' },
      { name: 'Certified Sales Professional (CSP)', provider: 'SMEA' },
    ],
    careerTips: [
      'Focus on building a quantifiable track record of exceeding quotas.',
      'Network relentlessly — your next big client or job often comes from a warm intro.',
      'Develop deep industry knowledge to become a trusted advisor rather than just a vendor.',
      'Master the art of active listening — the best salespeople listen more than they talk.',
    ],
  },

  mba: {
    name: 'Business Management (MBA)',
    icon: 'Briefcase',
    color: 'orange',
    keywords: ['mba', 'management', 'business analysis', 'marketing', 'finance', 'operations', 'strategy', 'leadership', 'project management', 'crm', 'erp', 'stakeholder management', 'market research', 'financial modeling', 'strategic planning'],
    roles: [
      { title: 'Business Analyst', salary: '$85k - $140k', description: 'Analyze business needs, document requirements, and bridge the gap between business and IT.' },
      { title: 'Project Manager', salary: '$95k - $160k', description: 'Lead cross-functional teams to deliver complex projects on time and within budget.' },
      { title: 'Product Manager', salary: '$105k - $180k', description: 'Define product vision, strategy, and roadmap based on market research and user needs.' },
      { title: 'Operations Manager', salary: '$90k - $150k', description: 'Optimize business processes and ensure efficient daily operations across departments.' },
    ],
    skillsToLearn: [
      { name: 'Data Visualization (Tableau/Power BI)', reason: 'Crucial for communicating insights to stakeholders' },
      { name: 'Agile & Scrum Certification', reason: 'Industry standard for modern project management' },
      { name: 'Advanced SQL', reason: 'Enables independent data exploration and analysis' },
      { name: 'Change Management', reason: 'Essential for leading organizations through transitions' },
    ],
    certifications: [
      { name: 'PMP (Project Management Professional)', provider: 'PMI' },
      { name: 'Certified Scrum Product Owner (CSPO)', provider: 'Scrum Alliance' },
      { name: 'Six Sigma Green/Black Belt', provider: 'ASQ' },
    ],
    careerTips: [
      'Focus on developing a strong T-shaped skill set — deep expertise in one area with broad business knowledge.',
      'Build a network of mentors across different industries to gain diverse perspectives.',
      'Master the art of storytelling with data to drive decision-making.',
      'Stay updated with emerging technologies like AI and how they impact business strategy.',
    ],
  },

  mca: {
    name: 'Computer Applications (MCA)',
    icon: 'Monitor',
    color: 'blue',
    keywords: ['mca', 'software engineering', 'system analysis', 'database management', 'algorithms', 'data structures', 'web technologies', 'java', 'python', 'software testing', 'quality assurance', 'network security', 'cloud computing'],
    roles: [
      { title: 'Software Engineer', salary: '$80k - $150k', description: 'Develop scalable software applications using modern programming languages and frameworks.' },
      { title: 'Systems Analyst', salary: '$75k - $130k', description: 'Analyze and design information systems to meet specific business requirements.' },
      { title: 'Database Administrator', salary: '$85k - $145k', description: 'Ensure the performance, integrity, and security of organizational databases.' },
      { title: 'Full Stack Developer', salary: '$90k - $160k', description: 'Work on both frontend and backend components of web applications.' },
    ],
    skillsToLearn: [
      { name: 'Cloud Platforms (AWS/Azure/GCP)', reason: 'Essential for modern scalable application deployment' },
      { name: 'System Design & Architecture', reason: 'Required for moving into senior and lead roles' },
      { name: 'DevOps & CI/CD', reason: 'Automating the software delivery lifecycle is a critical skill' },
      { name: 'Cybersecurity Fundamentals', reason: 'Security is now everyone\'s responsibility in software dev' },
    ],
    certifications: [
      { name: 'AWS Certified Solutions Architect', provider: 'Amazon' },
      { name: 'Oracle Certified Professional (Java)', provider: 'Oracle' },
      { name: 'Google Professional Cloud Developer', provider: 'Google' },
    ],
    careerTips: [
      'Build a strong GitHub portfolio with diverse projects to showcase your technical range.',
      'Contribute to open-source projects to gain experience with large codebases and collaboration.',
      'Stay current with the latest frameworks and libraries in your chosen tech stack.',
      'Develop strong problem-solving skills through platforms like LeetCode or HackerRank.',
    ],
  },

  diploma: {
    name: 'Technical Diploma',
    icon: 'Award',
    color: 'green',
    keywords: ['diploma', 'polytechnic', 'maintenance', 'troubleshooting', 'technical support', 'autocad', 'cad', 'solidworks', 'plc', 'industrial automation', 'quality control', 'site supervision'],
    roles: [
      { title: 'Technical Lead', salary: '$60k - $110k', description: 'Manage technical teams and oversee the execution of complex engineering projects.' },
      { title: 'Field Service Engineer', salary: '$55k - $95k', description: 'Provide on-site technical support, installation, and maintenance for industrial equipment.' },
      { title: 'Quality Control Inspector', salary: '$50k - $85k', description: 'Ensure products and processes meet specified quality and safety standards.' },
      { title: 'CAD Technician', salary: '$50k - $90k', description: 'Create detailed technical drawings and models using computer-aided design software.' },
    ],
    skillsToLearn: [
      { name: 'Advanced Automation (Industry 4.0)', reason: 'The future of manufacturing and industrial processes' },
      { name: 'Project Coordination', reason: 'Helps in transitioning to management roles' },
      { name: 'Technical Writing', reason: 'Crucial for creating clear documentation and reports' },
      { name: 'Safety Management (OSHA)', reason: 'Essential for leadership roles in technical fields' },
    ],
    certifications: [
      { name: 'Certified Automation Professional (CAP)', provider: 'ISA' },
      { name: 'AutoCAD Professional Certification', provider: 'Autodesk' },
      { name: 'Project Management Foundations', provider: 'Various' },
    ],
    careerTips: [
      'Focus on gaining hands-on experience and mastering the tools of your trade.',
      'Pursue a Bachelor\'s degree or advanced certifications to accelerate career growth.',
      'Develop strong soft skills like communication and teamwork to complement your technical expertise.',
      'Stay updated with the latest industry standards and safety regulations.',
    ],
  },
};

const FRONTEND_SKILLS = new Set(['javascript', 'typescript', 'react', 'vue', 'vue.js', 'angular', 'html', 'css', 'tailwind', 'tailwind css', 'next.js', 'nuxt.js', 'svelte', 'redux', 'webpack', 'vite', 'jquery', 'bootstrap', 'material ui', 'sass', 'less']);
const BACKEND_SKILLS = new Set(['node.js', 'express', 'nestjs', 'python', 'django', 'flask', 'fastapi', 'java', 'spring boot', 'c#', '.net', 'php', 'laravel', 'ruby', 'rails', 'go', 'rust', 'c++', 'kotlin', 'scala']);

function detectCategory(skillsFound = [], experience = [], education = []) {
  const normalizedSkills = skillsFound.map(s => s.toLowerCase().trim());
  const expText = experience.map(e => {
    if (typeof e === 'string') return e.toLowerCase();
    return `${e.title || ''} ${e.role || ''} ${e.description || ''} ${e.company || ''}`.toLowerCase();
  }).join(' ');

  const eduText = education.map(e => {
    if (typeof e === 'string') return e.toLowerCase();
    return `${e.degree || ''} ${e.institution || ''} ${e.school || ''} ${e.fieldOfStudy || ''}`.toLowerCase();
  }).join(' ');

  const scores = {};
  for (const [key, cat] of Object.entries(CATEGORIES)) {
    let score = 0;
    
    // Check skills
    for (const skill of normalizedSkills) {
      if (cat.keywords.some(kw => skill.includes(kw) || kw.includes(skill))) {
        score++;
      }
    }
    
    // Check experience for keywords
    if (expText) {
      for (const kw of cat.keywords) {
        if (expText.includes(kw)) {
          score += 2; // Give heavy weight to experience keywords
        }
      }
    }
    
    // Check education for keywords
    if (eduText) {
      for (const kw of cat.keywords) {
        if (eduText.includes(kw)) {
          score += 5; // Give very heavy weight to education keywords
        }
      }
    }
    
    scores[key] = score;
  }

  const frontendCount = normalizedSkills.filter(s => FRONTEND_SKILLS.has(s)).length;
  const backendCount = normalizedSkills.filter(s => BACKEND_SKILLS.has(s)).length;
  if (frontendCount >= 2 && backendCount >= 2) {
    scores.fullstack = (scores.fullstack || 0) + frontendCount + backendCount + 4;
  }

  // Exact role/degree title matches in experience/education get a massive boost
  if (expText.includes('frontend') || expText.includes('front-end') || expText.includes('ui developer')) scores.frontend = (scores.frontend || 0) + 20;
  if (expText.includes('backend') || expText.includes('back-end')) scores.backend = (scores.backend || 0) + 20;
  if (expText.includes('full stack') || expText.includes('fullstack') || expText.includes('web developer')) scores.fullstack = (scores.fullstack || 0) + 20;
  if (expText.includes('data') || expText.includes('machine learning')) scores.datascience = (scores.datascience || 0) + 20;
  if (expText.includes('devops') || expText.includes('cloud')) scores.devops = (scores.devops || 0) + 20;
  if (expText.includes('mobile') || expText.includes('ios') || expText.includes('android')) scores.mobile = (scores.mobile || 0) + 20;
  if (expText.includes('security') || expText.includes('cyber')) scores.cybersecurity = (scores.cybersecurity || 0) + 20;
  if (expText.includes('sales') || expText.includes('business development') || expText.includes('account executive')) scores.sales = (scores.sales || 0) + 20;

  // Specific boost for MBA, MCA, Diploma
  if (eduText.includes('mba') || eduText.includes('master of business administration') || eduText.includes('management')) scores.mba = (scores.mba || 0) + 50;
  if (eduText.includes('mca') || eduText.includes('master of computer applications')) scores.mca = (scores.mca || 0) + 50;
  if (eduText.includes('diploma') || eduText.includes('polytechnic')) scores.diploma = (scores.diploma || 0) + 50;

  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  if (!sorted.length || sorted[0][1] === 0) return 'fullstack';
  return sorted[0][0];
}

function calculateRoleMatch(skillsFound = [], categoryKey) {
  const cat = CATEGORIES[categoryKey];
  if (!cat) return 0;

  const normalizedSkills = skillsFound.map(s => s.toLowerCase().trim());
  const matchCount = normalizedSkills.filter(s =>
    cat.keywords.some(kw => s.includes(kw) || kw.includes(s))
  ).length;

  const total = Math.max(cat.keywords.length, 1);
  const base = Math.min(Math.round((matchCount / total) * 100 * 2.5), 95);
  return Math.max(base, 40);
}

function filterSkillsToLearn(skillsToLearn, skillsFound = []) {
  const normalizedFound = new Set(skillsFound.map(s => s.toLowerCase().trim()));
  return skillsToLearn.filter(s =>
    !normalizedFound.has(s.name.toLowerCase().trim())
  );
}

export function getRecommendations(skillsFound = [], missingSkills = [], experience = [], education = []) {
  const categoryKey = detectCategory(skillsFound, experience, education);
  const category = CATEGORIES[categoryKey];

  const baseMatch = calculateRoleMatch(skillsFound, categoryKey);
  const expBonus = Math.min(experience.length * 3, 12);

  const roles = category.roles.map((role, i) => ({
    ...role,
    matchPercentage: Math.min(baseMatch + expBonus - i * 5, 98),
  }));

  const skillsToLearn = filterSkillsToLearn(category.skillsToLearn, skillsFound);

  return {
    category: category.name,
    categoryKey,
    categoryColor: category.color,
    categoryIcon: category.icon,
    roles,
    skillsToLearn: skillsToLearn.length > 0 ? skillsToLearn : category.skillsToLearn.slice(0, 3),
    certifications: category.certifications,
    careerTips: category.careerTips,
    totalSkillsMatched: skillsFound.length,
    experienceCount: experience.length,
  };
}

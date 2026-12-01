export const certificationCompanies = [
  {
    id: 'nvidia',
    name: 'NVIDIA',
    logo: 'https://cdn.simpleicons.org/nvidia/E7E8EA',
    logoAlt: 'NVIDIA logo',
  },
  {
    id: 'oracle',
    name: 'Oracle',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/oracle/oracle-original.svg',
    logoAlt: 'Oracle logo',
  },
  {
    id: 'google-cloud',
    name: 'Google Cloud / Google Cloud Skills Boost',
    logo: 'https://cdn.simpleicons.org/googlecloud/E7E8EA',
    logoAlt: 'Google Cloud logo',
  },
  {
    id: 'microsoft',
    name: 'Microsoft',
    logo: 'https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.7.2/svgs/brands/microsoft.svg',
    logoAlt: 'Microsoft logo',
  },
  {
    id: 'forage',
    name: 'AWS / Forage Job Simulations',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original.svg',
    logoAlt: 'Amazon Web Services logo',
    secondaryWordmark: 'FORAGE',
  },
  {
    id: 'cisco',
    name: 'Cisco Networking Academy',
    logo: 'https://cdn.simpleicons.org/cisco/E7E8EA',
    logoAlt: 'Cisco logo',
  },
  {
    id: 'infosys',
    name: 'Infosys Springboard',
    logo: 'https://cdn.simpleicons.org/infosys/E7E8EA',
    logoAlt: 'Infosys logo',
  },
  {
    id: 'google',
    name: 'Google',
    logo: 'https://cdn.simpleicons.org/google/E7E8EA',
    logoAlt: 'Google logo',
  },
  {
    id: 'anthropic',
    name: 'Anthropic — Claude Academy',
    logo: 'https://cdn.simpleicons.org/anthropic/E7E8EA',
    logoAlt: 'Anthropic logo',
  },
]

const credential = (issuerId, issuer, title) => ({
  id: `${issuerId}-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
  issuerId,
  issuer,
  title,
})

export const certifications = [
  credential('nvidia', 'NVIDIA', 'Develop, Customize & Publish in Omniverse With Extensions'),
  credential('nvidia', 'NVIDIA', 'Getting Started with AI on Jetson Nano'),
  credential('nvidia', 'NVIDIA', 'Getting Started with Deep Learning'),
  credential('nvidia', 'NVIDIA', 'Learn OpenUSD: Developing Data Exchange Pipelines'),
  credential('nvidia', 'NVIDIA', 'Learn OpenUSD: Stages, Prims, and Attributes'),

  credential('oracle', 'Oracle', 'Oracle Cloud Infrastructure 2025 Certified Architect Associate'),
  credential('oracle', 'Oracle', 'Oracle Cloud Infrastructure 2025 Certified Developer Professional'),
  credential('oracle', 'Oracle', 'Oracle Cloud Infrastructure 2025 Certified Foundations Associate'),
  credential('oracle', 'Oracle', 'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional'),

  credential('google-cloud', 'Google Cloud Skills Boost', 'Build Google Cloud Infrastructure for AWS Professionals'),
  credential('google-cloud', 'Google Cloud Skills Boost', 'Build Google Cloud Infrastructure for Azure Professionals'),
  credential('google-cloud', 'Google Cloud Skills Boost', 'Build a Website on Google Cloud'),
  credential('google-cloud', 'Google Cloud Skills Boost', 'Create ML Models with BigQuery ML'),
  credential('google-cloud', 'Google Cloud Skills Boost', 'DevOps Essentials'),
  credential('google-cloud', 'Google Cloud Skills Boost', 'Develop GenAI Apps with Gemini and Streamlit'),
  credential('google-cloud', 'Google Cloud Skills Boost', 'Google Cloud Essentials'),
  credential('google-cloud', 'Google Cloud Skills Boost', 'Introduction to Generative AI'),
  credential('google-cloud', 'Google Cloud Skills Boost', 'Introduction to Large Language Models'),
  credential('google-cloud', 'Google Cloud Skills Boost', 'Introduction to Responsible AI'),
  credential('google-cloud', 'Google Cloud Skills Boost', 'Manage Kubernetes in Google Cloud (Skill Badge)'),
  credential('google-cloud', 'Google Cloud Skills Boost', 'Prompt Design in Vertex AI'),
  credential('google-cloud', 'Google Cloud Skills Boost', 'Responsible AI: Applying AI Principles with Google Cloud'),
  credential('google-cloud', 'Google Cloud Skills Boost', 'Use Machine Learning APIs on Google Cloud'),
  credential('google-cloud', 'Google Cloud Skills Boost', 'Flutter Development'),

  credential('microsoft', 'Microsoft', 'Develop Solutions that use Azure Cosmos DB'),
  credential('microsoft', 'Microsoft', 'Developer Career Path'),
  credential('microsoft', 'Microsoft', 'Implement Azure Functions'),
  credential('microsoft', 'Microsoft', 'Implement Secure Azure Solutions'),
  credential('microsoft', 'Microsoft', 'Implement User Authentication and Authorization'),
  credential('microsoft', 'Microsoft', 'Introduction to Microsoft Azure (Architecture & Services)'),
  credential('microsoft', 'Microsoft', 'Introduction to Microsoft Azure (Management & Governance)'),
  credential('microsoft', 'Microsoft', 'Introduction to Microsoft Azure (Cloud Concepts)'),
  credential('microsoft', 'Microsoft', 'Microsoft Applied Skills: Get started developing agents in Microsoft Foundry'),
  credential('microsoft', 'Microsoft', 'Microsoft Cybersecurity Fundamentals'),

  credential('forage', 'Forage', 'AWS - Solutions Architecture Job Simulation'),
  credential('forage', 'Forage', 'Accenture - Developer and Technology Job Simulation'),
  credential('forage', 'Forage', 'J.P. Morgan - Software Engineering Job Simulation'),
  credential('forage', 'Forage', 'Tata - GenAI Powered Data Analytics Job Simulation'),
  credential('forage', 'Forage', 'Tata - Cybersecurity Analyst Job Simulation'),
  credential('forage', 'Forage', 'Tata - Data Visualization: Empowering Business with Effective Insights Job Simulation'),
  credential('forage', 'Forage', 'Deloitte Australia - Cyber Job Simulation'),
  credential('forage', 'Forage', 'Deloitte Australia - Data Analytics Job Simulation'),
  credential('forage', 'Forage', 'Walmart USA - Advanced Software Engineering Job Simulation'),
  credential('forage', 'Forage', 'Red Bull - On-Premise Sales Job Simulation'),

  credential('cisco', 'Cisco Networking Academy', 'CyberOps Associate'),
  credential('cisco', 'Cisco Networking Academy', 'Introduction to Cybersecurity'),
  credential('cisco', 'Cisco Networking Academy', 'CCNA: Introduction to Networks'),
  credential('cisco', 'Cisco Networking Academy', 'Network Technician Career Path'),

  credential('infosys', 'Infosys Springboard', 'Database Management System (Part 1)'),
  credential('infosys', 'Infosys Springboard', 'Java Programming Fundamentals'),

  credential('google', 'Google', 'Fundamentals of Digital Marketing'),

  credential('anthropic', 'Claude Academy', 'Claude Academy: Claude 101'),
  credential('anthropic', 'Claude Academy', 'Claude Academy: AI Fluency: Framework and foundations'),
]

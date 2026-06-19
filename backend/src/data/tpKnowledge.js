// TP Knowledge Base — used to seed ChromaDB vector store
const tpKnowledge = [
  {
    id: 'about-1',
    text: 'TP (Teleperformance) is the global leader in digital business services. Founded in 1978 and headquartered in Paris, France, TP operates in 170+ countries with over 500,000 employees. TP serves more than 1,000 of the world\'s leading brands.',
    source: 'About TP',
  },
  {
    id: 'about-2',
    text: 'TP combines advanced AI technology with human empathy to deliver simpler, faster, and safer customer experience solutions. The company\'s mission is to make every interaction matter — for clients, customers, and employees alike.',
    source: 'About TP',
  },
  {
    id: 'about-3',
    text: 'TP supports 265+ languages and has been operating for over 40 years. It is listed on the Paris Euronext stock exchange and is a component of the CAC 40 index.',
    source: 'Company Info',
  },
  {
    id: 'ai-1',
    text: 'TP.ai is TP\'s suite of AI-powered solutions. The FAB Suite includes: FAB Connect (omnichannel AI customer connection), FAB Assist (AI agent assist and knowledge management), FAB Growth (AI-driven revenue generation and sales), FAB Collect (intelligent collections with empathy-led AI), and Dataservices (high-quality data labeling and AI training datasets).',
    source: 'AI Solutions',
  },
  {
    id: 'ai-2',
    text: 'FAB Connect is TP\'s AI platform for omnichannel customer connection. It enables seamless interactions across voice, chat, email, and social channels using AI orchestration. FAB Assist provides real-time agent assistance, knowledge base access, and AI-powered suggestions to improve agent performance.',
    source: 'AI Solutions — FAB Suite',
  },
  {
    id: 'ai-3',
    text: 'FAB Growth uses AI to identify revenue opportunities in customer interactions, turning service conversations into sales moments. FAB Collect applies empathy-led AI to collections, improving recovery rates while maintaining positive customer relationships. TP Dataservices provides AI training data, annotation, and labeling services.',
    source: 'AI Solutions — FAB Suite',
  },
  {
    id: 'cx-1',
    text: 'TP\'s end-to-end CX services include: Customer Service (omnichannel support at global scale), Revenue-as-a-Service (turning customer service into revenue growth), Trust and Safety (content moderation and brand protection), Collection Services (empathy-first debt recovery), and Back-Office Support (efficient business process outsourcing).',
    source: 'CX Services',
  },
  {
    id: 'cx-2',
    text: 'TP\'s consulting services include Advanced Analytics, Business Transformation Consulting, and Technology Services. These help clients optimize operations, reduce costs, and improve customer satisfaction through data-driven insights.',
    source: 'Consulting Services',
  },
  {
    id: 'cx-3',
    text: 'TP offers specialized services including Healthcare Support (compliant, compassionate healthcare CX), Interpretation and Translation (265+ languages), Recruitment Process Outsourcing (RPO), and Visa and Consular Services.',
    source: 'Specialized Services',
  },
  {
    id: 'delivery-1',
    text: 'TP\'s delivery models include: Multilingual Hubs (strategic global locations offering 265+ languages), Smartshoring (optimal mix of onshore, nearshore, and offshore delivery), and Work-from-Home Solutions (fully managed remote CX operations).',
    source: 'Delivery Models',
  },
  {
    id: 'industries-1',
    text: 'TP serves 12+ industries: Technology, Banking and Financial Services, Communications, Energy and Utilities, Gaming, Government, Healthcare, Insurance, Media, Retail and E-commerce, Automotive, and Travel, Hospitality, and Cargo.',
    source: 'Industries',
  },
  {
    id: 'industries-2',
    text: 'In the Technology industry, TP provides customer support, technical support, trust and safety, and AI-powered CX for global tech companies including some of the world\'s biggest software, hardware, and platform businesses.',
    source: 'Technology Industry',
  },
  {
    id: 'industries-3',
    text: 'For Healthcare clients, TP offers HIPAA-compliant patient support, claims processing, member services, provider support, and healthcare-specific CX solutions. TP\'s healthcare team is trained in medical terminology and regulatory requirements.',
    source: 'Healthcare Industry',
  },
  {
    id: 'careers-1',
    text: 'TP offers career opportunities across 170+ countries for roles in customer service, technology, analytics, AI, management, and corporate functions. TP is committed to employee growth, offering training programs, career advancement paths, and continuous learning opportunities.',
    source: 'Careers',
  },
  {
    id: 'careers-2',
    text: 'TP offers work-from-home opportunities globally, allowing employees to work remotely in many customer service and support roles. The company provides all necessary equipment and training for remote employees.',
    source: 'Careers — Work from Home',
  },
  {
    id: 'careers-3',
    text: 'TP\'s For Fun Festival is an annual celebration of employees, culture, and achievements. TP\'s values include Integrity (doing what we say), Innovation (challenging the status quo), Commitment (dedication to clients and people), and Empathy (human understanding at the heart of everything).',
    source: 'Careers — Culture',
  },
  {
    id: 'sustainability-1',
    text: 'TP is committed to sustainability through its ESG programs: Our People (diversity, inclusion, and wellbeing for 500K+ employees), Our Planet (reducing carbon footprint and environmental impact), Our Communities (local social impact initiatives), and Our Responsibilities (ethical business practices).',
    source: 'Sustainability',
  },
  {
    id: 'sustainability-2',
    text: 'TP has a strategic partnership with UNICEF to help bring better opportunities to millions of children and their families worldwide. TP also publishes annual sustainability reports and is committed to science-based emissions targets.',
    source: 'Sustainability — UNICEF Partnership',
  },
  {
    id: 'contact-1',
    text: 'TP\'s global headquarters is at 69, rue de la Victoire, 75009 Paris, France. The main contact email is contact@teleperformance.com. Investor relations can be reached at investor.relations@teleperformance.com. The main phone is +33 1 53 32 66 66.',
    source: 'Contact Information',
  },
  {
    id: 'contact-2',
    text: 'To get in touch with TP for business inquiries, visit tp.com/en-us and click "Get in touch." For career inquiries, visit the Job Opportunities section. For media inquiries, contact the TP communications team through the Newsroom page.',
    source: 'Contact Information',
  },
  {
    id: 'awards-1',
    text: 'TP has received numerous industry awards and recognitions, including being ranked as the #1 global outsourcing service provider by Everest Group, and recognized by Gartner as a leader in customer service BPO. TP has also been recognized for its AI innovation and digital transformation initiatives.',
    source: 'Awards & Recognition',
  },
  {
    id: 'investors-1',
    text: 'TP (Teleperformance SE) is listed on the Paris Euronext stock exchange and is a component of the CAC 40 index. The company reports strong annual revenues and maintains an investment-grade credit rating. Investor information including share price, dividends, and financial publications are available at tp.com/en-us/investors.',
    source: 'Investor Relations',
  },
]

module.exports = tpKnowledge

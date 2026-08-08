export const projects = [
  {
    id: 'astra',

    name: 'ASTRA',

    tagline: 'Intelligent Code Analysis Framework',

    description:
      'An adaptive framework for analyzing software projects, understanding code structure, identifying quality issues, and generating actionable engineering insights.',

    tech: [
      'Python',
      'FastAPI',
      'React',
      'LLM',
      'AST',
      'SQLite',
    ],

    status: 'Actively Developed',

    image: '/projects/astra.webp',

    featured: true,

    github: '',

    demo: '',

    overview:
      'ASTRA is an adaptive intelligent code analysis framework designed to analyze software projects dynamically. It combines source-code inspection, structural analysis, quality metrics, and AI-powered insights to help developers understand and improve complex codebases.',

    problem:
      'Large codebases can become difficult to understand and maintain. Developers often need to manually inspect files, dependencies, and code-quality issues before identifying architectural and maintainability problems.',

    solution:
      'ASTRA provides an adaptive analysis pipeline that examines a project based on its structure and technology stack, extracts meaningful code information, evaluates quality and risks, and presents actionable insights through an interactive interface.',

    architecture: [
      {
        title: 'Project Scanner',
        description:
          'Discovers files, modules, dependencies, and the overall project structure.',
      },
      {
        title: 'AST Analysis',
        description:
          'Parses source code and extracts functions, classes, imports, and relationships.',
      },
      {
        title: 'Analysis Engine',
        description:
          'Evaluates code quality, complexity, maintainability, and structural risks.',
      },
      {
        title: 'AI Insights',
        description:
          'Generates intelligent recommendations from the analysis results.',
      },
      {
        title: 'Web Dashboard',
        description:
          'Presents analysis results through an interactive developer interface.',
      },
    ],

    features: [
      'Adaptive project analysis',
      'AST-based source inspection',
      'Code quality analysis',
      'Dependency analysis',
      'Security and risk insights',
      'Maintainability metrics',
      'AI-powered recommendations',
    ],

    challenges:
      'Building an adaptive analysis pipeline capable of handling different project structures and programming patterns while keeping the generated insights useful and understandable.',

    lessons:
      'The project provided practical experience in static code analysis, AST processing, backend API design, software architecture, and integrating AI into developer tools.',

    future:
      'Support additional programming languages, improve AI-generated recommendations, add deeper dependency visualization, and introduce continuous repository monitoring.',
  },

  {
    id: 'ai-remote-proctoring',

    name: 'AI Remote Proctoring Platform',

    tagline: 'Computer Vision Based Examination Monitoring',

    description:
      'An AI-powered examination monitoring system that uses computer vision to identify suspicious activities during online examinations.',

    tech: [
      'Python',
      'OpenCV',
      'TensorFlow',
      'YOLO',
      'MediaPipe',
      'FastAPI',
      'React',
    ],

    status: 'Completed',

    image: '/projects/ai-remote-proctoring.png',

    featured: false,

    github: '',

    demo: '',

    overview:
      'An AI-powered remote examination monitoring platform designed to analyze candidate behavior using computer vision and deep learning techniques.',

    problem:
      'Online examinations make it difficult to manually monitor candidates and identify suspicious activities such as multiple people, mobile-phone usage, unusual posture, and looking away from the screen.',

    solution:
      'The system uses computer vision and machine-learning models to continuously analyze examination sessions and identify potentially suspicious behavior in real time.',

    architecture: [
      {
        title: 'Video Capture',
        description:
          'Captures live examination video from the candidate environment.',
      },
      {
        title: 'Face Detection',
        description:
          'Detects and tracks the candidate face and relevant facial landmarks.',
      },
      {
        title: 'Object Detection',
        description:
          'Identifies objects such as mobile phones and other potentially suspicious items.',
      },
      {
        title: 'Behavior Analysis',
        description:
          'Analyzes posture, gaze direction, and multiple-person scenarios.',
      },
      {
        title: 'Monitoring Dashboard',
        description:
          'Presents examination events and monitoring results through a web interface.',
      },
    ],

    features: [
      'Real-time monitoring',
      'Face and pose analysis',
      'Object detection',
      'Suspicious activity alerts',
      'Multiple-person detection',
      'Mobile-phone detection',
      'Detailed examination reports',
      'AI-powered insights',
    ],

    challenges:
      'Detecting suspicious behavior reliably while handling different lighting conditions, camera angles, candidate movements, and real-world examination environments.',

    lessons:
      'The project provided practical experience with computer vision, deep learning, object detection, real-time video processing, and integrating AI models with web applications.',

    future:
      'Improve detection accuracy, introduce stronger behavioral analysis, add automated examination reports, and support scalable cloud-based monitoring.',
  },

  {
    id: 'leetcode-ai-analyzer',

    name: 'LeetCode AI Analyzer',

    tagline: 'AI-Powered Coding Analysis',

    description:
      'An AI-assisted platform that analyzes coding problems and solutions to provide explanations, optimization suggestions, and learning insights.',

    tech: [
      'React',
      'Python',
      'FastAPI',
      'LLM',
    ],

    status: 'Completed',

    image: '/projects/leetcode-ai.png',

    featured: false,

    github: '',

    demo: '',

    overview:
      'An AI-assisted coding analysis application designed to help developers understand and improve their problem-solving approaches.',

    problem:
      'Developers often solve coding problems without receiving detailed feedback about their approach, complexity, or possible improvements.',

    solution:
      'The platform uses AI-powered analysis to examine submitted solutions and provide explanations, optimization suggestions, and useful learning feedback.',

    architecture: [
      {
        title: 'Problem Input',
        description:
          'Accepts coding problems and user-submitted solutions.',
      },
      {
        title: 'Code Analysis',
        description:
          'Analyzes the submitted implementation and its structure.',
      },
      {
        title: 'AI Reasoning',
        description:
          'Generates explanations and improvement suggestions.',
      },
      {
        title: 'Result Dashboard',
        description:
          'Displays analysis and recommendations in an accessible interface.',
      },
    ],

    features: [
      'AI-powered code explanations',
      'Complexity analysis',
      'Optimization suggestions',
      'Problem-solving insights',
      'Developer-focused feedback',
    ],

    challenges:
      'Generating useful explanations while keeping the feedback technically accurate and easy to understand.',

    lessons:
      'Improved experience with AI-assisted development tools, API integration, frontend development, and code analysis.',

    future:
      'Add support for more languages, personalized learning paths, and deeper algorithmic analysis.',
  },

  {
    id: 'gps-public-transport',

    name: 'GPS Public Transport Tracker',

    tagline: 'Real-Time Public Transport Tracking',

    description:
      'A platform designed to provide real-time location information and tracking for public transportation services.',

    tech: [
      'React',
      'Python',
      'FastAPI',
      'GPS',
      'SQLite',
    ],

    status: 'Completed',

    image: '/projects/gps-tracker.png',

    featured: false,

    github: '',

    demo: '',

    overview:
      'A public transportation tracking concept designed to improve visibility of buses and other public transport vehicles through GPS-based location tracking.',

    problem:
      'Passengers often have limited information about the current location and estimated arrival of public transportation vehicles.',

    solution:
      'The platform uses GPS-based tracking to provide transportation location information through a simple web interface.',

    architecture: [
      {
        title: 'GPS Data Collection',
        description:
          'Collects location information from transportation vehicles.',
      },
      {
        title: 'Backend API',
        description:
          'Processes and exposes transportation location data.',
      },
      {
        title: 'Location Processing',
        description:
          'Processes incoming GPS coordinates and vehicle information.',
      },
      {
        title: 'Web Dashboard',
        description:
          'Displays transportation information to users.',
      },
    ],

    features: [
      'GPS tracking',
      'Real-time location updates',
      'Transport information',
      'Web-based dashboard',
      'Backend API',
    ],

    challenges:
      'Handling continuously changing location data and presenting it clearly to users.',

    lessons:
      'Provided experience with real-time systems, backend APIs, location data, and frontend development.',

    future:
      'Add route optimization, estimated arrival times, notifications, and support for larger transportation networks.',
  },
]
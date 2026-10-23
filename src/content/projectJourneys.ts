export interface JourneyStop {
  id: string;
  stepNum: string;
  node: string;
  detail: string;
  title: string;
  body: string;
  guard: string;
  side: 'near' | 'far';
  metric: string;
}

export interface ProjectLayout {
  viewBox: string;
  width: number;
  height: number;
  originX: number;
  originY: number;
  nodes: { x: number; y: number; w: number; h: number }[];
  wires: string[];
  lane: { axis: 'x' | 'y'; at: number; from: number; to: number; near: string; far: string };
  lock: [number, number];
  centre: [number, number];
  caption: string;
  note: string;
  accentColor: string;
}

export interface DedicatedProject {
  id: string;
  number: string;
  label: string;
  title: string;
  client: string;
  category: string;
  lede: string;
  result: string;
  stops: JourneyStop[];
  layout: ProjectLayout;
  businessRequirements: string;
  coreDeliverables: string[];
  techStack: string[];
}

export const DEDICATED_PROJECTS: Record<string, DedicatedProject> = {
  "valery-residences": {
    "id": "valery-residences",
    "number": "01",
    "label": "VALERY · PROPERTY WEBSITE",
    "title": "From a first look to a property enquiry.",
    "client": "Treo Studios project",
    "category": "Interactive Web Platform (React / GSAP)",
    "lede": "A property website needs to do more than show attractive images. Valery brings the building, living spaces and floor plans into one journey, with a clear next step for someone who wants to know more.",
    "result": "The project connects property discovery, layout exploration and a tour enquiry in one experience. Its value is in helping a visitor understand the property before starting a conversation.",
    "layout": {
      "viewBox": "10 40 640 460",
      "width": 640,
      "height": 460,
      "originX": 10,
      "originY": 40,
      "accentColor": "#014E62",
      "nodes": [
        {
          "x": 35,
          "y": 100,
          "w": 165,
          "h": 68
        },
        {
          "x": 235,
          "y": 100,
          "w": 170,
          "h": 68
        },
        {
          "x": 440,
          "y": 100,
          "w": 165,
          "h": 68
        },
        {
          "x": 440,
          "y": 280,
          "w": 165,
          "h": 68
        },
        {
          "x": 235,
          "y": 280,
          "w": 170,
          "h": 68
        }
      ],
      "wires": [
        "M200 134 H235",
        "M405 134 H440",
        "M522.5 168 V280",
        "M440 314 H405"
      ],
      "lane": {
        "axis": "y",
        "at": 224,
        "from": 25,
        "to": 625,
        "near": "Visitor experience",
        "far": "Property information"
      },
      "lock": [
        522.5,
        224
      ],
      "centre": [
        320,
        224
      ],
      "caption": "From property discovery to enquiry",
      "note": "A guided property browsing experience."
    },
    "stops": [
      {
        "id": "hero",
        "stepNum": "01",
        "node": "First impression",
        "detail": "Introduce the property",
        "title": "Give the building a clear introduction.",
        "body": "The opening view establishes the property and invites the visitor to explore. Motion supports the introduction while the content explains what is on offer.",
        "guard": "Purpose: establish the property",
        "side": "near",
        "metric": "Step 1"
      },
      {
        "id": "gallery",
        "stepNum": "02",
        "node": "Living spaces",
        "detail": "Explore the interiors",
        "title": "Help people picture the spaces.",
        "body": "Images and short descriptions give visitors a closer look at the rooms and finishes, bringing useful detail into the browsing journey.",
        "guard": "Purpose: show the experience",
        "side": "near",
        "metric": "Step 2"
      },
      {
        "id": "floorplans",
        "stepNum": "03",
        "node": "Floor plans",
        "detail": "Compare the layouts",
        "title": "Make the layout easier to understand.",
        "body": "The floor plan view puts the arrangement of the property alongside its presentation, so visitors can consider how the space might suit them.",
        "guard": "Purpose: support comparison",
        "side": "far",
        "metric": "Step 3"
      },
      {
        "id": "booking",
        "stepNum": "04",
        "node": "Tour enquiry",
        "detail": "Start a conversation",
        "title": "Offer a clear next step.",
        "body": "A private tour enquiry gives interested visitors a way to express interest. It is a request for a conversation, not a confirmed appointment.",
        "guard": "Purpose: turn interest into enquiry",
        "side": "far",
        "metric": "Step 4"
      },
      {
        "id": "performance",
        "stepNum": "05",
        "node": "Mobile experience",
        "detail": "Keep the journey clear",
        "title": "Carry the experience across screens.",
        "body": "The same property story needs to remain understandable on a smaller screen. The layout keeps imagery, information and the next action within reach.",
        "guard": "Purpose: support mobile visitors",
        "side": "near",
        "metric": "Step 5"
      }
    ],
    "businessRequirements": "Help prospective buyers explore a property and decide whether to enquire. Keep the building story, floor plans and contact path connected across desktop and mobile.",
    "coreDeliverables": [
      "Property website with a scroll-led introduction",
      "Residence and interior image presentation",
      "Floor plan exploration",
      "Private tour enquiry interface"
    ],
    "techStack": [
      "React",
      "GSAP ScrollTrigger",
      "Tailwind CSS",
      "Vite",
      "TypeScript"
    ]
  },
  "acelt-app": {
    "id": "acelt-app",
    "number": "02",
    "label": "ACELT · ENGLISH PRACTICE APP",
    "title": "A clearer place to practise and see progress.",
    "client": "Treo Studios project",
    "category": "Cross-Platform Mobile App (Flutter)",
    "lede": "Preparing for an English test involves several kinds of practice. ACELT brings lessons, timed exercises and progress into one mobile experience, giving students a place to return to as they study.",
    "result": "ACELT connects the practice session to the next learning decision. Students can move between skills, try timed exercises and review their progress without treating each activity as a separate tool.",
    "layout": {
      "viewBox": "10 40 640 460",
      "width": 640,
      "height": 460,
      "originX": 10,
      "originY": 40,
      "accentColor": "#0056D2",
      "nodes": [
        {
          "x": 45,
          "y": 70,
          "w": 175,
          "h": 68
        },
        {
          "x": 45,
          "y": 190,
          "w": 175,
          "h": 68
        },
        {
          "x": 45,
          "y": 310,
          "w": 175,
          "h": 68
        },
        {
          "x": 380,
          "y": 260,
          "w": 185,
          "h": 70
        },
        {
          "x": 380,
          "y": 100,
          "w": 185,
          "h": 70
        }
      ],
      "wires": [
        "M132.5 138 V190",
        "M132.5 258 V310",
        "M220 344 H290 Q380 344 380 295",
        "M472.5 260 V170"
      ],
      "lane": {
        "axis": "x",
        "at": 295,
        "from": 50,
        "to": 420,
        "near": "Student experience",
        "far": "Learning records"
      },
      "lock": [
        295,
        230
      ],
      "centre": [
        295,
        220
      ],
      "caption": "The student practice journey",
      "note": "From a learning goal to the next practice session."
    },
    "stops": [
      {
        "id": "onboard",
        "stepNum": "01",
        "node": "Learning goal",
        "detail": "Choose a starting point",
        "title": "Start with what the student wants to practise.",
        "body": "The opening flow introduces the learning options and gives the student a way into the material relevant to their preparation.",
        "guard": "Purpose: make starting easier",
        "side": "near",
        "metric": "Step 1"
      },
      {
        "id": "modules",
        "stepNum": "02",
        "node": "Skill practice",
        "detail": "Work through a lesson",
        "title": "Keep the practice organised by skill.",
        "body": "Listening, reading, writing and speaking have distinct needs. Separate practice areas help the student find the right activity without losing the wider learning journey.",
        "guard": "Purpose: organise the practice",
        "side": "near",
        "metric": "Step 2"
      },
      {
        "id": "mocktest",
        "stepNum": "03",
        "node": "Timed test",
        "detail": "Try an exam-style session",
        "title": "Make time part of the practice.",
        "body": "A timed test brings questions and the remaining time into one session. It helps students practise pacing as well as answering the questions.",
        "guard": "Purpose: practise under a time limit",
        "side": "near",
        "metric": "Step 3"
      },
      {
        "id": "community",
        "stepNum": "04",
        "node": "Community",
        "detail": "Discuss the learning",
        "title": "Give questions somewhere to go.",
        "body": "A discussion area supports questions and shared study experiences alongside individual practice. It is a companion to the learning material.",
        "guard": "Purpose: support discussion",
        "side": "far",
        "metric": "Step 4"
      },
      {
        "id": "report",
        "stepNum": "05",
        "node": "Progress review",
        "detail": "Choose what to revisit",
        "title": "Connect results to the next session.",
        "body": "Progress views bring completed practice back into focus. Students can review the available feedback and decide what to practise again.",
        "guard": "Purpose: guide the next session",
        "side": "far",
        "metric": "Step 5"
      }
    ],
    "businessRequirements": "Create a mobile experience that helps English test candidates find practice material, work through exercises and understand what to revisit.",
    "coreDeliverables": [
      "Mobile learning interface",
      "Listening, reading, writing and speaking practice areas",
      "Timed mock test flow",
      "Student progress and community views"
    ],
    "techStack": [
      "Flutter",
      "Dart",
      "Firebase Auth",
      "Cloud Firestore",
      "Provider"
    ]
  },
  "acelt-admin": {
    "id": "acelt-admin",
    "number": "03",
    "label": "ACELT ADMIN · CONTENT MANAGEMENT",
    "title": "Give the teaching team a place to manage the work.",
    "client": "Treo Studios project",
    "category": "Administrative Operations Portal (Flutter Web)",
    "lede": "A learning app also needs tools for the people maintaining it. ACELT Admin brings lesson material, test creation and student information into an interface designed around those tasks.",
    "result": "The project shows the operational side of a learning product: a shared place to organise content, prepare tests and review student activity, connected to the experience students use.",
    "layout": {
      "viewBox": "10 40 640 460",
      "width": 640,
      "height": 460,
      "originX": 10,
      "originY": 40,
      "accentColor": "#0056D2",
      "nodes": [
        {
          "x": 35,
          "y": 110,
          "w": 165,
          "h": 70
        },
        {
          "x": 235,
          "y": 110,
          "w": 170,
          "h": 70
        },
        {
          "x": 440,
          "y": 110,
          "w": 165,
          "h": 70
        },
        {
          "x": 440,
          "y": 290,
          "w": 165,
          "h": 70
        },
        {
          "x": 235,
          "y": 290,
          "w": 170,
          "h": 70
        }
      ],
      "wires": [
        "M200 145 H235",
        "M405 145 H440",
        "M522.5 180 V290",
        "M440 325 H405"
      ],
      "lane": {
        "axis": "y",
        "at": 235,
        "from": 25,
        "to": 625,
        "near": "Teaching team",
        "far": "Content and student records"
      },
      "lock": [
        522.5,
        235
      ],
      "centre": [
        320,
        235
      ],
      "caption": "From teaching material to published content",
      "note": "A workflow for the team behind the learning app."
    },
    "stops": [
      {
        "id": "auth",
        "stepNum": "01",
        "node": "Team access",
        "detail": "Enter the workspace",
        "title": "Give the team a defined workspace.",
        "body": "The administrative entry point separates content management from the student experience and brings the team to the tools they need.",
        "guard": "Purpose: organise team access",
        "side": "near",
        "metric": "Step 1"
      },
      {
        "id": "content",
        "stepNum": "02",
        "node": "Lesson content",
        "detail": "Manage the material",
        "title": "Keep lesson material manageable.",
        "body": "Instructors work with listening audio, reading text and prompts through the content interface, keeping those assets connected to the learning product.",
        "guard": "Purpose: maintain lesson content",
        "side": "near",
        "metric": "Step 2"
      },
      {
        "id": "mockbuilder",
        "stepNum": "03",
        "node": "Test builder",
        "detail": "Arrange questions",
        "title": "Bring the parts of a test together.",
        "body": "The test-building flow connects questions, supporting material and answer keys so the team can prepare a coherent practice session.",
        "guard": "Purpose: prepare complete tests",
        "side": "far",
        "metric": "Step 3"
      },
      {
        "id": "moderation",
        "stepNum": "04",
        "node": "Moderation",
        "detail": "Review discussions",
        "title": "Make student questions easier to follow.",
        "body": "A review area brings discussion activity into the administrative workspace, helping the teaching team find questions and manage reported content.",
        "guard": "Purpose: support the community",
        "side": "far",
        "metric": "Step 4"
      },
      {
        "id": "analytics",
        "stepNum": "05",
        "node": "Student review",
        "detail": "Read learning activity",
        "title": "See the learning from the team side.",
        "body": "Student information and test activity give instructors context for reviewing the material and deciding where additional attention may be useful.",
        "guard": "Purpose: inform teaching decisions",
        "side": "far",
        "metric": "Step 5"
      }
    ],
    "businessRequirements": "Let instructors manage learning material and test content through a clear interface, with a way to review student activity and questions.",
    "coreDeliverables": [
      "Administrative interface for the learning platform",
      "Lesson audio and reading material management",
      "Mock test and answer-key authoring",
      "Student information and moderation views"
    ],
    "techStack": [
      "Flutter Web",
      "Dart",
      "Firebase Auth",
      "Cloud Firestore",
      "Cloud Storage"
    ]
  },
  "pharmacore-pos": {
    "id": "pharmacore-pos",
    "number": "04",
    "label": "PHARMACORE · SALES & INVENTORY",
    "title": "Keep the sale and the stock record together.",
    "client": "Treo Studios project",
    "category": "Desktop Operations Software (Java / MySQL)",
    "lede": "At a retail counter, finding an item, preparing a bill and updating stock are parts of the same job. PharmaCore brings them into a connected desktop workflow for pharmacy operations.",
    "result": "The project connects the customer transaction to the inventory and sales records behind it. Staff can follow a sale from item lookup through billing and receipt creation to reporting.",
    "layout": {
      "viewBox": "10 40 640 460",
      "width": 640,
      "height": 460,
      "originX": 10,
      "originY": 40,
      "accentColor": "#0F766E",
      "nodes": [
        {
          "x": 35,
          "y": 80,
          "w": 165,
          "h": 68
        },
        {
          "x": 235,
          "y": 80,
          "w": 170,
          "h": 68
        },
        {
          "x": 440,
          "y": 80,
          "w": 165,
          "h": 68
        },
        {
          "x": 440,
          "y": 280,
          "w": 165,
          "h": 68
        },
        {
          "x": 235,
          "y": 280,
          "w": 170,
          "h": 68
        }
      ],
      "wires": [
        "M200 114 H235",
        "M405 114 H440",
        "M522.5 148 V280",
        "M440 314 H405"
      ],
      "lane": {
        "axis": "y",
        "at": 210,
        "from": 25,
        "to": 625,
        "near": "Counter experience",
        "far": "Inventory and sales records"
      },
      "lock": [
        522.5,
        210
      ],
      "centre": [
        320,
        210
      ],
      "caption": "From item lookup to a recorded sale",
      "note": "Sales, stock and reporting in one workflow."
    },
    "stops": [
      {
        "id": "search",
        "stepNum": "01",
        "node": "Item lookup",
        "detail": "Find the medicine",
        "title": "Put item details at the counter.",
        "body": "Search brings the selected medicine and its available details into the sales workflow, helping staff identify the item before adding it to a bill.",
        "guard": "Purpose: support item selection",
        "side": "near",
        "metric": "Step 1"
      },
      {
        "id": "cart",
        "stepNum": "02",
        "node": "Prepare the bill",
        "detail": "Review the items",
        "title": "Keep the transaction easy to review.",
        "body": "The billing view brings items, quantities and prices together so staff can review the transaction before completing it.",
        "guard": "Purpose: make the bill clear",
        "side": "near",
        "metric": "Step 2"
      },
      {
        "id": "stock",
        "stepNum": "03",
        "node": "Stock record",
        "detail": "Reflect the sale",
        "title": "Connect the transaction to inventory.",
        "body": "Stock handling sits alongside the sale, reducing the need to treat the customer bill and the inventory record as unrelated tasks.",
        "guard": "Purpose: connect sales and stock",
        "side": "far",
        "metric": "Step 3"
      },
      {
        "id": "print",
        "stepNum": "04",
        "node": "Receipt",
        "detail": "Record the purchase",
        "title": "Give the transaction a readable record.",
        "body": "An itemised receipt presents the purchase details in a format the customer and the business can refer to after checkout.",
        "guard": "Purpose: document the transaction",
        "side": "near",
        "metric": "Step 4"
      },
      {
        "id": "reports",
        "stepNum": "05",
        "node": "Sales review",
        "detail": "Look across transactions",
        "title": "Make daily activity easier to follow.",
        "body": "Reporting brings recorded transactions together for review, giving the business a clearer view of the sales activity captured by the system.",
        "guard": "Purpose: support operational review",
        "side": "far",
        "metric": "Step 5"
      }
    ],
    "businessRequirements": "Bring medicine lookup, billing, stock records and sales reporting into one operational interface. Keep the information needed at the counter close to the transaction.",
    "coreDeliverables": [
      "Desktop sales and inventory interface",
      "Medicine search and itemised billing",
      "Stock record management",
      "Receipt and sales reporting views"
    ],
    "techStack": [
      "Java",
      "Swing GUI",
      "MySQL Database",
      "JDBC",
      "Desktop POS"
    ]
  },
  "beanpoint-sales": {
    "id": "beanpoint-sales",
    "number": "05",
    "label": "BEANPOINT · CAFE SALES ANALYSIS",
    "title": "Understand what sits behind the sales total.",
    "client": "Treo Studios project",
    "category": "Sales Analytics & Profit Optimization",
    "lede": "Sales totals only tell part of the story. BeanPoint explores cafe transaction data alongside costs and waste, helping turn a collection of records into questions a manager can act on.",
    "result": "The project connects transaction analysis to menu and ordering decisions. It demonstrates how product mix, cost inputs and sales timing can be reviewed together; it does not establish a guaranteed financial outcome.",
    "layout": {
      "viewBox": "10 40 640 460",
      "width": 640,
      "height": 460,
      "originX": 10,
      "originY": 40,
      "accentColor": "#D97706",
      "nodes": [
        {
          "x": 45,
          "y": 90,
          "w": 165,
          "h": 68
        },
        {
          "x": 240,
          "y": 90,
          "w": 165,
          "h": 68
        },
        {
          "x": 435,
          "y": 170,
          "w": 165,
          "h": 68
        },
        {
          "x": 240,
          "y": 290,
          "w": 165,
          "h": 68
        },
        {
          "x": 45,
          "y": 290,
          "w": 165,
          "h": 68
        }
      ],
      "wires": [
        "M210 124 H240",
        "M405 124 H420 Q435 124 435 170",
        "M435 238 V250 Q435 290 405 290",
        "M240 324 H210"
      ],
      "lane": {
        "axis": "y",
        "at": 230,
        "from": 25,
        "to": 625,
        "near": "Business questions",
        "far": "Sales and cost analysis"
      },
      "lock": [
        435,
        230
      ],
      "centre": [
        320,
        230
      ],
      "caption": "From sales records to operational questions",
      "note": "Analysis depends on the quality of the source records."
    },
    "stops": [
      {
        "id": "clean",
        "stepNum": "01",
        "node": "Prepare records",
        "detail": "Clean the input",
        "title": "Start with records that can be compared.",
        "body": "Transaction names, dates and amounts need consistent treatment before analysis. The preparation stage brings those records into a usable structure.",
        "guard": "Check: source record quality",
        "side": "far",
        "metric": "Step 1"
      },
      {
        "id": "margin",
        "stepNum": "02",
        "node": "Compare costs",
        "detail": "Review item margins",
        "title": "Look beyond the selling price.",
        "body": "Comparing revenue with the available cost inputs gives a more useful view of each item than sales volume alone. Missing costs still need to be accounted for.",
        "guard": "Check: which costs are included",
        "side": "far",
        "metric": "Step 2"
      },
      {
        "id": "matrix",
        "stepNum": "03",
        "node": "Review the menu",
        "detail": "Compare product mix",
        "title": "Ask which items deserve attention.",
        "body": "Looking at popularity alongside margin helps identify items to investigate, rather than assuming the best seller is also the most profitable.",
        "guard": "Check: volume alongside margin",
        "side": "near",
        "metric": "Step 3"
      },
      {
        "id": "rush",
        "stepNum": "04",
        "node": "Sales patterns",
        "detail": "Look across the day",
        "title": "Understand when sales happen.",
        "body": "Grouping transactions by time reveals patterns in the recorded activity. Those patterns can inform questions about staffing and preparation.",
        "guard": "Check: patterns over time",
        "side": "near",
        "metric": "Step 4"
      },
      {
        "id": "mitigation",
        "stepNum": "05",
        "node": "Waste review",
        "detail": "Revisit ordering",
        "title": "Connect the analysis to a decision.",
        "body": "Sales and waste records can help a manager review ordering assumptions. The next step is to test a change and monitor what happens.",
        "guard": "Check: review changes against data",
        "side": "near",
        "metric": "Step 5"
      }
    ],
    "businessRequirements": "Make cafe sales records easier to interpret. Compare products and time periods, account for the available cost data and highlight areas worth investigating.",
    "coreDeliverables": [
      "Transaction cleaning and preparation",
      "Item-level sales and cost analysis",
      "Sales patterns by time of day",
      "Menu and waste review summaries"
    ],
    "techStack": [
      "Python",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Jupyter"
    ]
  },
  "spamshield-nlp": {
    "id": "spamshield-nlp",
    "number": "06",
    "label": "SPAMSHIELD · MESSAGE CLASSIFICATION",
    "title": "Sort the messages. Keep the decisions checkable.",
    "client": "Treo Studios project",
    "category": "Natural Language Processing (Python / NLP)",
    "lede": "SpamShield explores a focused use of machine learning: classifying message text. The workflow makes the preparation, classification and review stages visible rather than treating a model prediction as a final answer.",
    "result": "The project demonstrates a text classification workflow with evaluation as part of the design. A prediction can help organise review, but it is not a guarantee that a message is safe or harmful.",
    "layout": {
      "viewBox": "10 40 640 460",
      "width": 640,
      "height": 460,
      "originX": 10,
      "originY": 40,
      "accentColor": "#014E62",
      "nodes": [
        {
          "x": 35,
          "y": 90,
          "w": 165,
          "h": 68
        },
        {
          "x": 240,
          "y": 90,
          "w": 165,
          "h": 68
        },
        {
          "x": 440,
          "y": 170,
          "w": 165,
          "h": 68
        },
        {
          "x": 240,
          "y": 290,
          "w": 165,
          "h": 68
        },
        {
          "x": 35,
          "y": 290,
          "w": 165,
          "h": 68
        }
      ],
      "wires": [
        "M200 124 H240",
        "M405 124 H420 Q440 124 440 170",
        "M440 238 V250 Q440 290 405 290",
        "M240 324 H200"
      ],
      "lane": {
        "axis": "y",
        "at": 230,
        "from": 25,
        "to": 625,
        "near": "Message review",
        "far": "Text classification pipeline"
      },
      "lock": [
        440,
        230
      ],
      "centre": [
        320,
        230
      ],
      "caption": "From message text to a reviewed prediction",
      "note": "Model predictions need evaluation and human oversight."
    },
    "stops": [
      {
        "id": "message",
        "stepNum": "01",
        "node": "Message input",
        "detail": "Read the text",
        "title": "Start with the message content.",
        "body": "The workflow takes message text as input. Keeping the original available matters because the prediction may need to be checked against it.",
        "guard": "Check: retain the source text",
        "side": "near",
        "metric": "Step 1"
      },
      {
        "id": "tokenize",
        "stepNum": "02",
        "node": "Prepare text",
        "detail": "Standardise the input",
        "title": "Make the text usable for analysis.",
        "body": "Text preparation breaks the message into useful terms and applies consistent processing before it reaches the model.",
        "guard": "Check: consistent preparation",
        "side": "far",
        "metric": "Step 2"
      },
      {
        "id": "tfidf",
        "stepNum": "03",
        "node": "Text features",
        "detail": "Represent the words",
        "title": "Turn words into model inputs.",
        "body": "TF-IDF represents the terms in a message as numerical features. This gives the classifier a structured way to compare text patterns.",
        "guard": "Check: use the same feature rules",
        "side": "far",
        "metric": "Step 3"
      },
      {
        "id": "classify",
        "stepNum": "04",
        "node": "Classification",
        "detail": "Produce a prediction",
        "title": "Treat the output as a prediction.",
        "body": "The model assigns a classification based on learned patterns. A predicted label is a starting point for review, not proof of a threat.",
        "guard": "Check: predictions can be wrong",
        "side": "far",
        "metric": "Step 4"
      },
      {
        "id": "action",
        "stepNum": "05",
        "node": "Evaluation",
        "detail": "Review the mistakes",
        "title": "Check both kinds of error.",
        "body": "Evaluation considers missed spam and legitimate messages flagged incorrectly. The balance matters before deciding how to use the classifier.",
        "guard": "Check: review false positives too",
        "side": "near",
        "metric": "Step 5"
      }
    ],
    "businessRequirements": "Prepare message text for classification and evaluate the model against labelled examples. Make mistakes visible so the approach can be judged before any operational use.",
    "coreDeliverables": [
      "Text preparation pipeline",
      "TF-IDF text representation",
      "Message classification model",
      "Evaluation of correct and incorrect classifications"
    ],
    "techStack": [
      "Python",
      "Scikit-Learn",
      "NLTK",
      "TF-IDF",
      "Jupyter"
    ]
  }
};

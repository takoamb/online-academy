export const courses = [
  {
    "id": "ba",
    "title": "IT ბიზნეს ანალიზი",
    "badge": "BA · ბიზნეს ანალიზი",
    "subtitle": "IT Business Analysis",
    "description": "ისწავლე ბიზნესის საჭიროებების გაანალიზება და გუნდისთვის გასაგებ მოთხოვნებად ჩამოყალიბება — რეალურ IT პროექტზე მუშაობის სიმულაციით.",
    "syllabusLabel": "IT ბიზნეს ანალიზის პროგრამა",
    "outcomes": [
      "ბიზნესისა და ტექნიკური მოთხოვნების შეგროვება და ანალიზი",
      "ტექნიკური დოკუმენტაციისა და User Story-ების მომზადება",
      "ბიზნეს პროცესებისა და სისტემური დიაგრამების შექმნა",
      "SQL-თან და API-სთან საბაზისო დონეზე მუშაობა"
    ],
    "modules": [
      {
        "title": "IT ბიზნეს ანალიტიკის საფუძვლები",
        "when": "კვირა 1 · ლექციები 1–2",
        "topics": [
          "ბიზნეს ანალიტიკის არსი და მიზნები",
          "IT Business Analyst-ის როლი და პასუხისმგებლობები",
          "Business Analyst vs System Analyst vs Product Owner vs Product Manager",
          "პროგრამული უზრუნველყოფის განვითარების ციკლი (SDLC)",
          "Agile, Scrum, Kanban და Waterfall",
          "IT გუნდის სტრუქტურა და როლები",
          "ბიზნეს პრობლემის იდენტიფიცირება"
        ],
        "practice": "ბიზნეს პრობლემის ანალიზი და პროექტის მიზნების განსაზღვრა",
        "week": 1
      },
      {
        "title": "მოთხოვნების შეგროვება და ანალიზი",
        "when": "კვირა 2 · ლექციები 3–4",
        "topics": [
          "Stakeholder Identification და Mapping",
          "მოთხოვნების შეგროვების ტექნიკები (Elicitation): Interview, Workshop, Brainstorming, Observation",
          "კითხვების სწორად ფორმულირება",
          "ბიზნეს, ფუნქციური და არაფუნქციური მოთხოვნები",
          "ბიზნეს წესები (Business Rules)",
          "მოთხოვნების ვალიდაცია და პრიორიტეტიზაცია",
          "MoSCoW მეთოდი"
        ],
        "practice": "იმიტირებული შეხვედრა დამკვეთთან და მოთხოვნების შეგროვება",
        "week": 2
      },
      {
        "title": "ტექნიკური დოკუმენტაცია",
        "when": "კვირა 3 · ლექციები 5–6",
        "topics": [
          "BRD, FRD და SRS",
          "პროექტის Scope და Out of Scope",
          "Assumptions, Constraints და Dependencies",
          "Acceptance Criteria და Given / When / Then ფორმატი",
          "Edge Cases და Exception Scenarios",
          "Requirements Traceability Matrix",
          "დოკუმენტაციის მართვა და ცვლილებების კონტროლი"
        ],
        "practice": "რეალური ფუნქციონალის მოთხოვნების დოკუმენტის შექმნა",
        "week": 3
      },
      {
        "title": "Agile, Scrum და Jira",
        "when": "კვირა 4 · ლექციები 7–8",
        "topics": [
          "Scrum Framework: Sprint Planning, Daily, Review, Retrospective",
          "Backlog Refinement, Product Backlog და Sprint Backlog",
          "Initiative, Epic, Feature, User Story, Task, Bug",
          "User Story-ის წერის სტანდარტები და INVEST პრინციპი",
          "Story Points და Estimation",
          "Definition of Ready და Definition of Done",
          "Jira-სა და Confluence-ში მუშაობა"
        ],
        "practice": "Jira-ში პროექტის, Epic-ების, User Story-ებისა და Backlog-ის შექმნა",
        "week": 4
      },
      {
        "title": "ბიზნეს პროცესების მოდელირება",
        "when": "კვირა 5 · ლექციები 9–10",
        "topics": [
          "ბიზნეს პროცესების ანალიზი",
          "AS-IS და TO-BE მოდელები",
          "Flowchart და BPMN 2.0",
          "Events, Activities, Gateways",
          "Pools და Swimlanes",
          "Sequence Flow და Message Flow",
          "პროცესის ოპტიმიზაცია და Bottleneck-ების აღმოჩენა",
          "Gap Analysis"
        ],
        "practice": "ონლაინ შეკვეთის ან მომხმარებლის რეგისტრაციის ბიზნეს პროცესის მოდელირება",
        "week": 5
      },
      {
        "title": "სისტემური ანალიზი და UML",
        "when": "კვირა 6 · ლექციები 11–12",
        "topics": [
          "სისტემური ანალიზის საფუძვლები",
          "სისტემის არქიტექტურა: Frontend, Backend, Database",
          "Client-Server Architecture",
          "Monolith და Microservices",
          "UML: Use Case, Activity, Sequence და State დიაგრამები",
          "სისტემებს შორის ურთიერთქმედება"
        ],
        "practice": "ავტორიზაციის პროცესის Use Case და Sequence Diagram-ის შექმნა",
        "week": 6
      },
      {
        "title": "მონაცემთა ბაზები და SQL",
        "when": "კვირა 7 · ლექციები 13–14",
        "topics": [
          "რელაციური მონაცემთა ბაზები: Tables, Rows, Columns",
          "მონაცემთა ტიპები",
          "Primary Key, Foreign Key და ცხრილებს შორის კავშირები",
          "ERD — Entity Relationship Diagram",
          "SELECT, WHERE, ORDER BY",
          "GROUP BY, HAVING, COUNT, SUM, AVG",
          "INNER JOIN და LEFT JOIN",
          "NULL და მონაცემების ვალიდაცია",
          "Subquery-ის საფუძვლები"
        ],
        "practice": "ონლაინ მაღაზიის მონაცემთა ბაზის მოდელირება და SQL მოთხოვნების შესრულება",
        "week": 7
      },
      {
        "title": "API და სისტემების ინტეგრაცია",
        "when": "კვირა 8 · ლექციები 15–16",
        "topics": [
          "API-ის არსი და დანიშნულება",
          "REST API და SOAP-ის მიმოხილვა",
          "HTTP: GET, POST, PUT, PATCH, DELETE და Status Codes",
          "JSON და XML, Request და Response",
          "Headers, Body, Query და Path Parameters",
          "Authentication და Authorization: API Key, Bearer Token, OAuth",
          "Swagger / OpenAPI და Postman",
          "Webhooks",
          "ინტეგრაციის შეცდომები: Timeout, Retry და Idempotency"
        ],
        "practice": "API დოკუმენტაციის წაკითხვა, Postman-ში მოთხოვნების გაგზავნა და ინტეგრაციის მოთხოვნების აღწერა",
        "week": 8
      },
      {
        "title": "UI/UX და პროდუქტის პროტოტიპირება",
        "when": "კვირა 9 · ლექციები 17–18",
        "topics": [
          "UI და UX-ის საფუძვლები",
          "User Persona და Customer Journey Map",
          "User Flow",
          "Wireframe და Prototype, Figma",
          "ფორმების ვალიდაცია და Error Messages",
          "Loading და Empty States",
          "დიზაინის ბიზნეს მოთხოვნებთან შესაბამისობა",
          "Accessibility-ის საფუძვლები"
        ],
        "practice": "რეგისტრაციის, ავტორიზაციისა და მომხმარებლის პროფილის Wireframe-ის შექმნა",
        "week": 9
      },
      {
        "title": "ტესტირება და მოთხოვნების ხარისხის კონტროლი",
        "when": "კვირა 10 · ლექციები 19–20",
        "topics": [
          "Business Analyst-ის როლი ტესტირებაში",
          "Functional და Non-functional Testing",
          "Test Case და Test Scenario, Positive და Negative Scenarios",
          "Boundary Value Analysis",
          "Bug Reporting, Severity და Priority",
          "User Acceptance Testing (UAT)",
          "Regression Testing-ის საფუძვლები",
          "Development, Staging და Production გარემოები",
          "Release Management"
        ],
        "practice": "ფუნქციონალის ტესტირება, Bug Report-ების შექმნა და UAT-ის ჩატარება",
        "week": 10
      },
      {
        "title": "პროდუქტისა და ბიზნესის ანალიზი",
        "when": "კვირა 11 · ლექციები 21–22",
        "topics": [
          "Product Vision, MVP და Product Roadmap",
          "კონკურენტების ანალიზი",
          "KPI, OKR და Product Metrics",
          "Conversion Rate, Retention, Churn",
          "RICE და Value vs Effort პრიორიტეტიზაცია",
          "რისკების ანალიზი და Change Management",
          "ხელოვნური ინტელექტი ბიზნეს ანალიტიკაში: შედეგის გადამოწმება და კონფიდენციალურობა"
        ],
        "practice": "ახალი პროდუქტის MVP-ის განსაზღვრა, ფუნქციონალის პრიორიტეტიზაცია და Roadmap-ის შექმნა",
        "week": 11
      },
      {
        "title": "ფინალური პროექტი და კარიერული განვითარება",
        "when": "კვირა 12 · ლექციები 23–24",
        "topics": [
          "ფინალური პროექტის პრეზენტაცია და შეფასება",
          "ინდივიდუალური უკუკავშირი",
          "ბიზნეს ანალიტიკოსის CV და პორტფოლიო",
          "გასაუბრების კითხვები და ტექნიკური დავალებები",
          "იმიტირებული გასაუბრება",
          "კარიერული განვითარების შესაძლებლობები"
        ],
        "practice": "ფინალური პროექტი: BRD-დან და დიაგრამებიდან UAT-მდე — ელექტრონული კომერცია, ბანკინგი, კლინიკა, სასწავლო პლატფორმა ან დაჯავშნის სისტემა",
        "week": 12
      }
    ],
    "duration": "3 თვე · 24 ლექცია",
    "schedule": "კვირაში 2 × 2 სთ",
    "prerequisite": "პროგრამირების ცოდნა არ მოითხოვება",
    "price": "[ფასი] ₾",
    "lecturer": "[ლექტორის სახელი]",
    "syllabus": {
      "intro": "კურსი აგებულია პრინციპით „დამწყებიდან Junior IT Business Analyst-მდე“. მთავარი მიზანი თეორიის სწავლება კი არა, რეალურ IT პროექტზე მუშაობის სიმულაცია და დასაქმებისთვის მომზადებაა.",
      "summary": [
        [
          "ხანგრძლივობა",
          "3 თვე"
        ],
        [
          "ლექციები",
          "24 ლექცია · 48 საათი"
        ],
        [
          "განრიგი",
          "კვირაში 2 ლექცია, თითო 2 საათი"
        ],
        [
          "ფორმატი",
          "ონლაინ, ინტერაქტიული ლექციები, პრაქტიკული დავალებები და ფინალური პროექტი"
        ],
        [
          "წინაპირობა",
          "პროგრამირების ცოდნა არ მოითხოვება"
        ]
      ],
      "outcomes": [
        "ბიზნესისა და ტექნიკური მოთხოვნების დამოუკიდებლად შეგროვება და ანალიზი",
        "დეველოპერებთან, ტესტერებთან, დიზაინერებთან და დამკვეთებთან ეფექტური კომუნიკაცია",
        "სრულფასოვანი ტექნიკური დოკუმენტაციის მომზადება",
        "ბიზნეს პროცესებისა და სისტემური დიაგრამების შექმნა",
        "მონაცემთა ბაზებთან და SQL-თან საბაზისო დონეზე მუშაობა",
        "API-ის დამოუკიდებლად ანალიზი და საბაზისო ტესტირება",
        "Agile გუნდში მუშაობა და Backlog-ის მართვა",
        "Junior IT Business Analyst-ის პოზიციაზე გასაუბრებისთვის მომზადება"
      ],
      "tools": [
        [
          "Jira",
          "Task Management"
        ],
        [
          "Confluence",
          "დოკუმენტაცია"
        ],
        [
          "Draw.io",
          "დიაგრამები"
        ],
        [
          "Camunda Modeler",
          "BPMN"
        ],
        [
          "Postman",
          "API Testing"
        ],
        [
          "Swagger",
          "API დოკუმენტაცია"
        ],
        [
          "DBeaver",
          "SQL"
        ],
        [
          "Figma",
          "პროტოტიპირება"
        ],
        [
          "Miro",
          "ვორკშოპები"
        ],
        [
          "Notion",
          "დოკუმენტაცია"
        ],
        [
          "ChatGPT",
          "AI ასისტენტი"
        ],
        [
          "Excel",
          "მონაცემთა ანალიზი"
        ]
      ],
      "project": {
        "description": "კურსის განმავლობაში იმუშავებ ერთ საერთო პროექტზე და ეტაპობრივად განავითარებ მას — საწყისი იდეიდან ტექნიკურ დოკუმენტაციამდე.",
        "themes": "შესაძლო თემები: ელექტრონული კომერციის პლატფორმა, ონლაინ ბანკინგი, კლინიკის მართვის სისტემა, ონლაინ სასწავლო პლატფორმა ან დაჯავშნის სისტემა.",
        "deliverables": [
          "ბიზნეს მოთხოვნების დოკუმენტი (BRD)",
          "Stakeholder Map",
          "პროექტის Scope",
          "ფუნქციური და არაფუნქციური მოთხოვნები",
          "AS-IS და TO-BE პროცესები",
          "BPMN დიაგრამები",
          "Use Case Diagram",
          "Sequence Diagram",
          "ERD დიაგრამა",
          "SQL მოთხოვნები",
          "API ინტეგრაციის დოკუმენტაცია",
          "Epic-ები და User Story-ები Jira-ში",
          "Acceptance Criteria",
          "Wireframe ან Prototype",
          "UAT Scenarios",
          "ფინალური პრეზენტაცია"
        ],
        "preview": {
          "brd": [
            "პროექტის მიზანი და ბიზნეს პრობლემა",
            "Stakeholder-ები და მათი საჭიროებები",
            "Scope და Out of Scope",
            "ფუნქციური მოთხოვნები",
            "არაფუნქციური მოთხოვნები",
            "Assumptions, Constraints და Dependencies"
          ],
          "story": "როგორც ‹მომხმარებლის როლი›, მინდა ‹ქმედება›, რათა ‹სარგებელი›.",
          "criteria": [
            "Given ‹საწყისი მდგომარეობა›",
            "When ‹მომხმარებლის ქმედება›",
            "Then ‹მოსალოდნელი შედეგი›"
          ],
          "sample": "[სტუდენტის ფინალური პროექტის ნიმუში]"
        }
      },
      "assessment": [
        [
          "ყოველკვირეული პრაქტიკული დავალებები",
          "30%"
        ],
        [
          "შუალედური შეფასება",
          "20%"
        ],
        [
          "ფინალური პროექტი",
          "40%"
        ],
        [
          "ჩართულობა და აქტიურობა",
          "10%"
        ]
      ],
      "passScore": "სერტიფიკატის მისაღებად საჭიროა მინიმუმ 75 ქულა 100-დან.",
      "split": {
        "theory": 30,
        "practice": 70
      }
    }
  },
  {
    "id": "qa",
    "title": "Manual QA",
    "badge": "QA · ტესტირება",
    "subtitle": "პროგრამული უზრუნველყოფის ტესტირება",
    "description": "ისწავლე ტესტირების დაგეგმვა, სატესტო სცენარების შექმნა და ხარვეზების აღწერა.",
    "syllabusLabel": "Manual QA კურსის პროგრამა",
    "outcomes": [
      "ტესტირების საფუძვლები და მეთოდები",
      "Test Cases და Bug Reports",
      "ვებაპლიკაციის პრაქტიკული ტესტირება"
    ],
    "modules": [
      "ტესტირების საფუძვლები და პრინციპები",
      "ტესტირების დონეები, ტიპები და მეთოდები",
      "ტესტირების დაგეგმვა",
      "Test Cases: სატესტო სცენარების შექმნა",
      "Bug Reports: ხარვეზების აღწერა",
      "ვებაპლიკაციის პრაქტიკული ტესტირება"
    ],
    "duration": "[ხანგრძლივობა]",
    "schedule": "[განრიგი]",
    "prerequisite": "[წინაპირობა]",
    "price": "[ფასი] ₾",
    "lecturer": "[ლექტორის სახელი]"
  }
];

// photo: path under public/, e.g. "/images/lecturer-ba.jpg". Empty shows a placeholder.
export const lecturers = [
  {
    "course": "ba",
    "courseTitle": "IT ბიზნეს ანალიზი",
    "role": "IT Business Analyst",
    "name": "[ლექტორის სახელი]",
    "company": "[კომპანია]",
    "experience": "[ლექტორის გამოცდილება]",
    "bio": "[მოკლე ბიოგრაფია: 2–3 წინადადება ლექტორის პრაქტიკულ გამოცდილებასა და სწავლების მიდგომაზე]",
    "photo": ""
  },
  {
    "course": "qa",
    "courseTitle": "Manual QA",
    "role": "QA Lecturer",
    "name": "[ლექტორის სახელი]",
    "company": "[კომპანია]",
    "experience": "[ლექტორის გამოცდილება]",
    "bio": "[მოკლე ბიოგრაფია: 2–3 წინადადება ლექტორის პრაქტიკულ გამოცდილებასა და სწავლების მიდგომაზე]",
    "photo": ""
  }
];

export const faqs = [
  {
    "question": "მჭირდება თუ არა წინასწარი გამოცდილება?",
    "answer": "IT ბიზნეს ანალიზის კურსზე პროგრამირების ცოდნა არ მოითხოვება. Manual QA: [პასუხი: საჭიროა თუ არა წინასწარი ცოდნა]"
  },
  {
    "question": "როგორ ტარდება ონლაინ ლექციები?",
    "answer": "ლექციები ონლაინ და ინტერაქტიულად ტარდება. IT ბიზნეს ანალიზის კურსზე კვირაში 2 ლექციაა, თითო 2 საათი; დროის 70% პრაქტიკას ეთმობა. [პლატფორმა და ლექციების დღეები/საათები; Manual QA-ის განრიგი]"
  },
  {
    "question": "იქნება თუ არა ლექციების ჩანაწერები?",
    "answer": "[პასუხი: ხელმისაწვდომია თუ არა ჩანაწერები და რა ვადით]"
  },
  {
    "question": "როგორ ხდება გადახდა?",
    "answer": "განაცხადის მიღების შემდეგ დაგიკავშირდებით და გადახდის დეტალებს ინდივიდუალურად შევათანხმებთ. [გადახდის პირობები]"
  },
  {
    "question": "რა პირობებით გაიცემა სერტიფიკატი?",
    "answer": "IT ბიზნეს ანალიზის კურსზე სერტიფიკატს მიიღებ, თუ 100-დან მინიმუმ 75 ქულას დააგროვებ. ქულა ყოველკვირეული დავალებებით (30%), შუალედური შეფასებით (20%), ფინალური პროექტით (40%) და ჩართულობით (10%) ფასდება. Manual QA: [სერტიფიკატის პირობები]"
  }
];

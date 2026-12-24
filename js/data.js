// All page content lives here. Edit this file to update the site.
const data = {
  summary: "Computer Science student building mobile apps with Flutter and Dart. I use BLoC/Cubit, Clean Architecture, MVVM, Firebase and REST APIs to write code that is easy to maintain and grow.",

  // The first project is the large card.
  projects: [
    {
      title: "Matrix POS",
      type: "Freelance desktop app",
      description: "Arabic point of sale for a cleaning-products store: barcode sales, purchases, returns, expenses, profit reports, PDF invoices, and separate manager and cashier PINs.",
      tech: ["Flutter Desktop", "MVVM", "SQLite", "PDF" , "Scanner"],
      link: "https://github.com/Youssef-Mamdouh-ali/cleaning_pos",
      images: [ "assets/pos-login.webp", "assets/pos-sales.webp", "assets/pos-stats.webp", "assets/pos-invoices.webp", "assets/pos-settings.webp"]
    },
    {
      title: "Hungry App",
      type: "Food ordering app",
      description: "Authentication, product customization, cart, checkout and order management, built with Clean Architecture and BLoC/Cubit.",
      tech: ["Flutter", "BLoC/Cubit", "Firebase", "Firestore", "GoRouter"],
      link: "https://github.com/Youssef-Mamdouh-ali/hungry_app",
      image: ""
    },
    {
      title: "Online Quiz App",
      type: "Team project",
      description: "Examination platform with user authentication, exam browsing and timed assessments.",
      tech: ["Clean Architecture", "Retrofit", "Injectable", "REST API"],
      link: "https://github.com/Youssef-Mamdouh-ali/exam_app_elevate",
      mobile: true,
      images: ["assets/quiz-explore.webp", "assets/quiz-question.webp", "assets/quiz-score.webp", "assets/quiz-login.webp"]
    },
    {
      title: "News App",
      type: "News reader",
      description: "Latest headlines, article search and dark mode, powered by a REST API.",
      tech: ["Flutter", "MVVM", "REST API"],
      link: "https://github.com/Youssef-Mamdouh-ali/news_app_mvvm",
      image: ""
    }
  ],

  skills: {
    "Languages": "Dart, C++, Python",
    "Frameworks and data": "Flutter, Firebase, Cloud Firestore, REST APIs, Retrofit",
    "State management": "BLoC, Cubit, Provider",
    "Architecture": "Clean Architecture, MVVM, Repository Pattern, Dependency Injection",
    "UI and tools": "GoRouter, Responsive UI, Git, GitHub"
  },

  education: [
    "B.Sc. in Computer Science, New Cairo Academy (expected 2027)",
    "Flutter Development, Route Academy (120 hours, certificate of completion)"
  ],

  contacts: {
    "Email": "mailto:yousefmamdouhali012345@gmail.com",
    "LinkedIn": "https://linkedin.com/in/youssef-mamdouh-ali-03a6a0354",
    "GitHub": "https://github.com/Youssef-Mamdouh-ali",
    "YouTube": "https://youtube.com/@MatrixCooding"
  }
};

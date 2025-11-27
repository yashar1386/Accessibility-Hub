// Default mock data to populate the Learning Resources Library for demo/testing.
export const MockResources = [
    {
        id: 1,
        title: "Installing an Accessible Entry Ramp",
        type: "Guide",
        issue: "Physical Entry",
        businessType: "Retail Store",
        description: "A comprehensive guide on ADA ramp specifications, slopes, and materials required for safe pedestrian access.",
        longContent: "Step 1: Check local building codes (ADA 4.8).\nStep 2: Determine slope ratio (1:12 is standard).\nStep 3: Secure proper permits...",
        contentLink: ""
    },
    {
        id: 2,
        title: "Staff Training: Serving Deaf Customers",
        type: "Video",
        issue: "Customer Service",
        businessBase: "Restaurant",
        description: "Video series covering basic etiquette, communication tips, and T-coil system use for front-line staff.",
        longContent: "",
        contentLink: "https://youtube.com/watch?v=staff-training-video"
    },
    {
        id: 3,
        title: "WCAG Basics: Website Contrast & Text Size",
        type: "Guide",
        issue: "Digital Accessibility",
        businessType: "Any",
        description: "Learn how to meet minimum contrast ratios (WCAG 2.1 AA) and best practices for text scalability on your corporate website.",
        longContent: "WCAG 2.1 AA requires a contrast ratio of at least 4.5:1 for normal text...",
        contentLink: ""
    },
    {
        id: 4,
        title: "Blueprint: Accessible Bathroom Upgrade",
        type: "Blueprint",
        issue: "Restrooms",
        businessType: "Office",
        description: "Step-by-step checklist and dimensions for converting a standard bathroom to be fully accessible.",
        longContent: "",
        contentLink: "/assets/docs/bathroom_blueprint_v1.pdf"
    },
    {
        id: 5,
        title: "Case Study: The 15% ROI from Accessible Seating",
        type: "Case Study",
        issue: "Seating & Tables",
        businessType: "Restaurant",
        description: "A real-world example of how accessible improvements increased customer traffic and revenue.",
        longContent: "",
        contentLink: "/assets/case-studies/restaurant-roi.pdf"
    },
    {
        id: 6,
        title: "Staff Accessibility Knowledge Check",
        type: "Quiz", // <-- NEW TYPE
        issue: "Customer Service",
        businessType: "Restaurant",
        description: "Test your team's knowledge on basic customer interaction and facility standards.",
        // NEW QUIZ STRUCTURE:
        quizData: [ 
            {
                question: "What is the minimum required clear width for an accessible doorway?",
                options: ["28 inches", "30 inches", "32 inches", "36 inches"],
                correctAnswerIndex: 2, // 32 inches
            },
            {
                question: "If a customer is visually impaired, how should you guide them to a table?",
                options: [
                    "Grab their arm and pull lightly.", 
                    "Allow them to hold your elbow (sighted guide technique).", 
                    "Point and verbally direct them.",
                    "Ask them to wait until another staff member is free."
                ],
                correctAnswerIndex: 1, // Sighted guide technique
            }
        ],
        longContent: "",
        contentLink: ""
    },
];

// Data needed for the filter bar options (must be exported for ResourceFilterBar to work)
export const filterOptions = {
    businessTypes: ["Retail Store", "Restaurant", "Office", "Any"],
    issueCategories: ["Physical Entry", "Customer Service", "Digital Accessibility", "Restrooms", "Seating & Tables"],
    // ADD NEW TYPE HERE:
    contentTypes: ["Guide", "Video", "Blueprint", "Case Study", "Quiz"],
};
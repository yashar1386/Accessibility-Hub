// front-end/src/utils/MockResources.js

export const MockResources = [
    {
        id: 1,
        title: "Installing an Accessible Entry Ramp",
        type: "Guide",
        issue: "Physical Entry",
        businessType: "Retail Store",
        description: "A comprehensive guide on ADA ramp specifications, slopes, and materials."
    },
    {
        id: 2,
        title: "Staff Training: Serving Deaf Customers",
        type: "Video",
        issue: "Customer Service",
        businessType: "Restaurant",
        description: "Video series covering basic etiquette and communication tips for front-line staff."
    },
    {
        id: 3,
        title: "WCAG Basics: Website Contrast & Text Size",
        type: "Guide",
        issue: "Digital Accessibility",
        businessType: "Any",
        description: "Learn how to meet minimum contrast ratios for your website."
    },
    {
        id: 4,
        title: "Blueprint: Accessible Bathroom Upgrade",
        type: "Blueprint",
        issue: "Restrooms",
        businessType: "Office",
        description: "Step-by-step checklist and dimensions for bathroom renovation compliance."
    },
    {
        id: 5,
        title: "Case Study: The 15% ROI from Accessible Seating",
        type: "Case Study",
        issue: "Seating & Tables",
        businessType: "Restaurant",
        description: "A real-world example of how accessible improvements increased customer traffic."
    },
];

export const filterOptions = {
    businessTypes: ["Retail Store", "Restaurant", "Office", "Any"],
    issueCategories: ["Physical Entry", "Customer Service", "Digital Accessibility", "Restrooms", "Seating & Tables"],
    contentTypes: ["Guide", "Video", "Blueprint", "Case Study"],
};
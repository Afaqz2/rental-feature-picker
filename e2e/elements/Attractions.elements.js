/**
 * Attractions Elements
 * Element maps and locators specific to the Attractions Page
 */

export const AttractionsElements = {
    // Attraction Details Section
    attractionDetailsDiv: "div:has-text('Attraction DetailsTell')",
    attractionNameField: { role: 'textbox', name: 'Attraction Name *' },
    shortTaglineField: { role: 'textbox', name: 'Short Tagline *' },
    
    // Pricing & Admissions
    adultAdmissionField: { role: 'spinbutton', name: 'Adult Admission ($) *' },
    childAdmissionField: { role: 'spinbutton', name: 'Child Admission (Ages 0-5) ($)' },
    seniorAdmissionField: { role: 'spinbutton', name: 'Senior Admission (65+) ($)' },
    kids6to12AdmissionField: { role: 'spinbutton', name: 'Kids 6-12 Admission ($)' },
    kidsUnder5FreeCheckbox: { role: 'checkbox', name: 'Kids under 5 enter free' },
    expressPassField: { role: 'spinbutton', name: 'Express Pass ($)' },
    vipBasicPackageField: { role: 'spinbutton', name: 'VIP Basic Package ($)' },
    
    // Overview & Highlights
    overviewDescriptionField: { role: 'textbox', name: 'Overview Description *' },
    highlight1Field: { role: 'textbox', name: 'Highlight 1' },
    highlight2Field: { role: 'textbox', name: 'Highlight 2' },
    highlight3Field: { role: 'textbox', name: 'Highlight 3' },
    
    // Activities Selection
    activitiesDropdown: { role: 'combobox', name: 'What activities are available' },
    activityOptions: [
        "Arcade",
        "Camping",
        "Fishing",
        "Guided Tours",
        "Kayaking",
        "Mini Golf",
        "Museum Exhibits",
        "Picnicking",
        "Playground",
        "Rock Climbing",
        "Shopping",
        "Swimming",
        "Water Park",
        "Wildlife Viewing",
        "Zipline",
        "Other"
    ],
    
    // Attraction Type Selection
    attractionTypeDropdown: { role: 'combobox', name: 'Attraction Type *' },
    attractionTypeOptions: [
        "Theme Park",
        "Zoo",
        "Aquarium",
        "Museum",
        "Botanical Garden",
        "Historic Site",
        "National Park / State Park",
        "Water Park",
        "Amusement Park",
        "Wildlife Sanctuary",
        "Science Center",
        "Art Gallery",
        "Observation Deck / Tower",
        "Planetarium",
        "Farm / Petting Zoo",
        "Sports Venue",
        "Entertainment Complex",
        "Other"
    ],
    
    // Primary Category Selection
    primaryCategoryDropdown: { role: 'combobox', name: 'Primary Category *' },
    primaryCategoryOptions: [
        "Entertainment",
        "Education",
        "Nature",
        "Culture",
        "Adventure",
        "Family",
        "Sports",
        "Other"
    ],
    
    // Duration Selection
    durationDropdown: { role: 'combobox', name: 'Typical Visit Duration *' },
    durationOptions: [
        "Under 1 hour",
        "1–2 hours",
        "2–4 hours",
        "Half-day",
        "Full-day",
        "Full day+"
    ],
    
    // Capacity
    capacityInput: { role: 'spinbutton', name: 'Max Participants *' },
    
    // Hours of Operation
    hoursSectionTitle: { text: 'Hours of Operation' },
    daysOfWeek: [
        { label: 'Monday', closedId: 'monday-closed' },
        { label: 'Tuesday', closedId: 'tuesday-closed' },
        { label: 'Wednesday', closedId: 'wednesday-closed' },
        { label: 'Thursday', closedId: 'thursday-closed' },
        { label: 'Friday', closedId: 'friday-closed' },
        { label: 'Saturday', closedId: 'saturday-closed' },
        { label: 'Sunday', closedId: 'sunday-closed' },
    ],
    openTimeSelector: "input[placeholder='Open']",
    closeTimeSelector: "input[placeholder='Close']",
    
    // Form Actions
    saveProgressButton: { role: 'button', name: 'Save Progress' },
    submitForReviewBypassPayment: { role: 'button', name: 'Submit for Approval (Bypass' },
};

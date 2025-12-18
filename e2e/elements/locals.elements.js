export const LocalsElements = {
    // Navigation
    localBusinessLink: { role: 'link', name: 'Local Business' },
    
    // Tabs
    signUpTab: { role: 'tab', name: 'Sign Up' },
    signInTab: { role: 'tab', name: 'Sign In' },
    
    // Sign up form elements
    fullNameInput: { role: 'textbox', name: 'Full Name *' },
    emailInput: { role: 'textbox', name: 'Email Address *' },
    businessTypeDropdown: { role: 'combobox' },
    amenitiesOption: { role: 'option', name: '(Free) Amenities (parks etc.)' },
    activityOption: { role: 'option', name: 'Activities' },
    attractionsOption: { role: 'option', name: 'Attractions' },
    merchantOption: { role: 'option', name: 'Merchant (Shops & Retail)' },
    rentalsOption: { role: 'option', name: 'Rentals (Boats, Cars, etc.)' },
    restaurantsOption: { role: 'option', name: 'Restaurants\\Bars'},
    toursOption: { role: 'option', name: 'Tours & Transportation'},
    venuesOption: { role: 'option', name: 'Venues' },
    passwordInput: { role: 'textbox', name: 'Password *', exact: true },
    confirmPasswordInput: { role: 'textbox', name: 'Confirm Password *' },
    
    // Terms and Conditions
    termsCheckbox: { role: 'checkbox', name: 'I have read and agree to the' },
    termsScrollContainer: '.overflow-y-auto',
    completeRegistrationButton: { role: 'button', name: 'Complete Registration' },
    
    verifyEmailButton: { role: 'button', name: 'Verify Email Address' },
    
    // Verification
    verificationCodeInput: { role: 'textbox' },
    verifyCodeButton: { role: 'button', name: 'Verify Code' },
    
    // Notifications
    notificationRegion: { role: 'region', name: 'Notifications alt+T' },

    // Sign In form elements
    signOutButton: { role: 'button', name: 'Sign Out'},
    signInEmailField: { role: 'textbox', name: 'Email'},
    signInPasswordField: { role: 'textbox', name: 'Password'},
    signInButton: { role: 'button', name: 'Sign In'},

    // Local Amenity Dashboard
    localAmenityDashboardHeading: { role: 'heading', name: 'Local Amenity Dashboard' },
    contactInformationDiv: ".flex.flex-col.space-y-1\\.5.p-3:has-text('Contact InformationYour')",
    contactNameField: { role: 'textbox', name: 'Contact Name *' },
    phoneNumberField: { role: 'textbox', name: 'Phone Number *' },
    emailAddressField: { role: 'textbox', name: 'Email Address *' },
    streetAddressField: { role: 'textbox', name: 'Street Address *' },
    cityField: { role: 'textbox', name: 'City *' },
    stateField: { role: 'textbox', name: 'State *' },
    stateField2nd: { role: 'combobox', name: 'State *' },

    zipCodeField: { role: 'textbox', name: 'ZIP Code *' },
    // Dynamic Amenity Divs (use getAmenityDiv function)
    amenity1Div: "div:has-text('Amenity 1Provide information')",
    amenity2Div: "div:has-text('Amenity 2Provide information')",
    amenity3Div: "div:has-text('Amenity 3Provide information')",
    
    // Amenity fields
    amenityTitleField: { role: 'textbox', name: 'Amenity Title *' },
    amenityTypeDropdown: { role: 'combobox', name: 'Amenity Type *' },
    amenityTypeAbsoluteDiv: "div:nth-child(7) > .absolute",
    amenityTypeOptions: { text: 'Park / GreenspacePlaygroundSwimming PoolRecreation CenterSports Field /' },
    amenityDescriptionField: { role: 'textbox', name: 'Amenity Description *' },
    
    // Add More Button
    addMoreAmenityButton: { role: 'button', name: 'Add Another Amenity' },
    hoursInfoText: { text: 'Hours / 7 Days a WeekClosed Major HolidaysMondayClosedOpen Time:Close Time:' },
    fullNameText: { text: 'Name*Enter your full name' },
    imagesUploadText: { text: 'ImagesUpload up to 10 images' },
    uploadImagesButton: { role: 'button', name: 'Upload Images' },
    saveProgressButton: { role: 'button', name: 'Save Progress' },
    submitSurveyButton: { role: 'button', name: 'Submit Survey' },
    submitForReviewButton: { role: 'button', name: 'Submit for Review' },
    hoursOfOperationText: { text: 'Hours of OperationDawn to' },
    hoursPerWeekCheckbox: { role: 'checkbox', name: 'Hours / 7 Days a Week' },

    // Local Attraction Dashboard
    localAttractionDashboardHeading: { role: 'heading', name: 'Local Attraction Dashboard' },
    businessInformationHeading: { role: 'heading', name: 'Business Information' },
    businessNameField: { role: 'textbox', name: 'Business Name *' },

    // Public Information
    publicInformationHeading: { role: 'heading', name: 'Public Information & Location' },
    attractionDetailsDiv: "div:has-text('Attraction DetailsTell')",
    attractionNameField: { role: 'textbox', name: 'Attraction Name *' },
    shortTaglineField: { role: 'textbox', name: 'Short Tagline *' },
    
    // Pricing & Admissions
    pricingAdmissionsText: { text: 'Pricing & AdmissionsSet' },
    adultAdmissionField: { role: 'spinbutton', name: 'Adult Admission ($) *' },
    childAdmissionField: { role: 'spinbutton', name: 'Child Admission (Ages 0-5) ($)' },
    seniorAdmissionField: { role: 'spinbutton', name: 'Senior Admission (65+) ($)' },
    kids6to12AdmissionField: { role: 'spinbutton', name: 'Kids 6-12 Admission ($)' },
    kidsUnder5FreeCheckbox: { role: 'checkbox', name: 'Kids under 5 enter free' },
    expressPassField: { role: 'spinbutton', name: 'Express Pass ($)' },
    vipBasicPackageField: { role: 'spinbutton', name: 'VIP Basic Package ($)' },
    
    // Discounts (for dynamic discount selection)
    specialDiscountCard: ".grid.gap-4 > div",
    
    // Description & Highlights
    overviewDescriptionField: { role: 'textbox', name: 'Overview Description *' },
    highlight1Field: { role: 'textbox', name: 'Highlight 1' },
    highlight2Field: { role: 'textbox', name: 'Highlight 2' },
    highlight3Field: { role: 'textbox', name: 'Highlight 3' },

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

    activitiesDropdown: { role: 'combobox', name: 'What activities are available' },

    activitiesOptionLocator: "div[data-radix-collection-item] span", // all activity labels inside dropdown
    selectedChipLocator: "div.flex.flex-wrap.gap-2.mb-2 div",       // selected items container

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

    submitForReviewBypassPayment: {role: 'button', name: 'Submit for Approval (Bypass'},

    // Attraction Type
    attractionTypeDropdown: { role: 'combobox', name: 'Attraction Type *' },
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


    // Primary Category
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

    // Duration
    durationDropdown: { role: 'combobox', name: 'Typical Visit Duration *' },
    durationOptions: [
        "Under 1 hour",
        "1–2 hours",
        "2–4 hours",
        "Half-day",
        "Full-day",
        "Full day+"
    ],

    // Capacity input
    capacityInput: { role: 'spinbutton', name: 'Max Participants *' },

    // rentals
    bicyclesCheckbox:  { role: 'checkbox', name: 'Bicycles' },
    boatsCheckbox:     { role: 'checkbox', name: 'Boats' },
    campingCheckbox:   { role: 'checkbox', name: 'Camping Equipment' },
    deliveryAvailableCheckbox: { role: 'checkbox', name: 'Delivery Available' },
    deliveryFeeField: { role: 'textbox', name: 'Delivery Fee' },
    deliveryRadiusField: { role: 'textbox', name: 'Delivery Radius' },
    pickupMethodDropdown: { role: 'combobox', name: 'Pickup Method' },
    pickupMethodOptionPickupOrDelivery: { role: 'option', name: 'Pickup or Delivery' },
    pickupMethodOptionDeliveryOnly: { role: 'option', name: 'Delivery Only' },
    pickupMethodOptionLocationOnly: { role: 'option', name: 'At Location Only' },
    pickupInstructionsField: { role: 'textbox', name: 'Pickup Instructions' },
    deliveryAreasDescriptionField: { role: 'textbox', name: 'Delivery Areas Description' },
    deliverySchedulingNotesField: { role: 'textbox', name: 'Delivery Scheduling Notes' },

    firstNameField: { role: 'textbox', name: 'First Name *' },
    lastNameField: { role: 'textbox', name: 'Last Name *' },
};

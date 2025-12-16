/**
 * Travel Elements
 * Element maps and locators specific to the Travel Page
 */

export const TravelElements = {
    // Business Information
    businessNameField: { role: 'textbox', name: 'Business Name *' },
    contactNameField: { role: 'textbox', name: 'Contact Name *' },
    phoneNumberField: { role: 'textbox', name: 'Phone Number *' },
    emailAddressField: { role: 'textbox', name: 'Email Address *' },
    
    // Public Information & Location
    publicInformationHeading: { role: 'heading', name: 'Public Information & Location' },
    streetAddressField: { role: 'textbox', name: 'Street Address *' },
    cityField: { role: 'textbox', name: 'City *' },
    stateField: { role: 'textbox', name: 'State *' },
    stateFieldCombobox: { role: 'combobox', name: 'State *' },
    zipCodeField: { role: 'textbox', name: 'ZIP Code *' },
    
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
    hoursPerWeekCheckbox: { role: 'checkbox', name: 'Hours / 7 Days a Week' },
    
    // Discounts
    specialDiscountCard: ".grid.gap-4 > div",
    
    // Form Actions
    saveProgressButton: { role: 'button', name: 'Save Progress' },
    submitForReviewBypassPayment: { role: 'button', name: 'Submit for Approval (Bypass' },
};

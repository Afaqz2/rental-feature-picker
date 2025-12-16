/**
 * Rental Elements
 * Element maps and locators specific to the Rental Page
 */

export const RentalElements = {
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
    
    // Rental Items
    bicyclesCheckbox: { role: 'checkbox', name: 'Bicycles' },
    boatsCheckbox: { role: 'checkbox', name: 'Boats' },
    campingCheckbox: { role: 'checkbox', name: 'Camping Equipment' },
    
    // Delivery Options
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
    
    // Form Actions
    saveProgressButton: { role: 'button', name: 'Save Progress' },
    submitForReviewBypassPayment: { role: 'button', name: 'Submit for Approval (Bypass' },
};

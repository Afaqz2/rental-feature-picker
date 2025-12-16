export const VenuesElements = {
    // Basic fields
    venueTitleInput: { role: 'textbox', name: 'Venue Title *' },
    venueTypeSelector: { selector: '#venueType' },
    shortTaglineInput: { role: 'textbox', name: 'Short Tagline *' },
    overviewDescriptionInput: { role: 'textbox', name: 'Overview Description *' },

    // Public contact fields (optional)
    publicPhoneInput: { role: 'textbox', name: 'Public Phone (Optional)' },
    publicEmailInput: { role: 'textbox', name: 'Public Email (Optional)' },

    // Capacity / basic extras
    capacityInput: { role: 'spinbutton', name: 'Max Capacity' },

    // Media
    uploadImagesButton: { role: 'button', name: 'Upload Images' },

    // Save / submit buttons are provided by LocalsElements; duplicated here only if needed
};

export default VenuesElements;

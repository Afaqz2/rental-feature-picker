export const AmenitiesElements = {
    // Contact & Common
    contactInformationDiv: ".flex.flex-col.space-y-1\\.5.p-3:has-text('Contact InformationYour')",
    contactNameField: { role: 'textbox', name: 'Contact Name *' },
    phoneNumberField: { role: 'textbox', name: 'Phone Number *' },
    emailAddressField: { role: 'textbox', name: 'Email Address *' },
    streetAddressField: { role: 'textbox', name: 'Street Address *' },
    cityField: { role: 'textbox', name: 'City *' },
    stateField: { role: 'textbox', name: 'State *' },
    stateField2nd: { role: 'combobox', name: 'State *' },
    zipCodeField: { role: 'textbox', name: 'ZIP Code *' },

    // Amenity container divs
    amenity1Div: "div:has-text('Amenity 1Provide information')",
    amenity2Div: "div:has-text('Amenity 2Provide information')",
    amenity3Div: "div:has-text('Amenity 3Provide information')",

    // Amenity fields
    amenityTitleField: { role: 'textbox', name: 'Amenity Title *' },
    amenityTypeDropdown: { role: 'combobox', name: 'Amenity Type *' },
    amenityDescriptionField: { role: 'textbox', name: 'Amenity Description *' },

    // Add more / images / save
    addMoreAmenityButton: { role: 'button', name: 'Add Another Amenity' },
    uploadImagesButton: { role: 'button', name: 'Upload Images' },
    imagesUploadText: { text: 'ImagesUpload up to 10 images' },

    // Hours & operation
    hoursSectionTitle: { text: 'Hours of Operation' },
    hoursOfOperationText: { text: 'Hours of OperationDawn to' },
    hoursPerWeekCheckbox: { role: 'checkbox', name: 'Hours / 7 Days a Week' },

    // Save/Submit
    saveProgressButton: { role: 'button', name: 'Save Progress' },
    submitForReviewButton: { role: 'button', name: 'Submit for Review' },

};

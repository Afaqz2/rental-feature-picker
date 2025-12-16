export const ActivitiesElements = {
    // Title
    activityTitleInput: { role: 'textbox', name: 'e.g., Sunset Kayak Adventure' },

    // Selectors (IDs present in recordings)
    activityTypeSelector: { selector: '#activityType' },
    primaryCategorySelector: { selector: '#primaryCategory' },

    // Category options (use with getByRole('option', { name: '...' }))
    categoryOptionKayakTour: { role: 'option', name: 'Kayak Tour' },
    categoryOptionCookingClass: { role: 'option', name: 'Cooking Class' },
    categoryOptionEscapeRoom: { role: 'option', name: 'Escape Room' },
    categoryOptionPhotographyTour: { role: 'option', name: 'Photography Tour' },
    categoryOptionWineBreweryTour: { role: 'option', name: 'Wine/Brewery Tour' },
    categoryOptionOther: { role: 'option', name: 'Other' },

    // Text inputs / textareas
    describePrimaryCategoryInput: { role: 'textbox', name: 'Describe your primary category' },
    publicPhoneInput: { role: 'textbox', name: 'Public Phone (Optional)' },
    publicEmailInput: { role: 'textbox', name: 'Public Email (Optional)' },
    shortDescriptionInput: { role: 'textbox', name: 'e.g., Experience the magic of' },
    detailedDescriptionInput: { role: 'textbox', name: 'Provide a detailed' },

    highlight1Input: { role: 'textbox', name: 'Highlight 1' },
    highlight2Input: { role: 'textbox', name: 'Highlight 2' },
    highlight3Input: { role: 'textbox', name: 'Highlight 3' },

    // Checkboxes / toggles
    reservationsAllowedCheckbox: { role: 'checkbox', name: 'Reservations Allowed' },

    // Activity-specific checkbox labels (used with toggle helper)
    checkboxKayakTour: { role: 'checkbox', name: 'Kayak Tour' },
    checkboxBoatCruise: { role: 'checkbox', name: 'Boat Cruise' },
    checkboxCookingClass: { role: 'checkbox', name: 'Cooking Class' },
    checkboxEscapeRoom: { role: 'checkbox', name: 'Escape Room' },
    checkboxSurfingLessons: { role: 'checkbox', name: 'Surfing Lessons' },
    checkboxArcadeGameCenter: { role: 'checkbox', name: 'Arcade/Game Center' },

    // Audience selectors (IDs available)
    audienceFamiliesBtn: { selector: '#audience-families' },
    audienceCouplesBtn: { selector: '#audience-couples' },
    audienceSoloTravelersBtn: { selector: '#audience-solo-travelers' },

    // Audience checkboxes by label
    checkboxAdultsOnly: { role: 'checkbox', name: 'Adults-Only' },
    checkboxCorporateTeamBuilding: { role: 'checkbox', name: 'Corporate/Team-Building' },
    checkboxFirstTimers: { role: 'checkbox', name: 'First-Timers' },
    checkboxAdventureSeekers: { role: 'checkbox', name: 'Adventure Seekers' },

    // Extras / inclusions
    checkboxEquipment: { role: 'checkbox', name: 'Equipment' },
    checkboxSnacks: { role: 'checkbox', name: 'Snacks' },
    checkboxTransportationDuringActivity: { role: 'checkbox', name: 'Transportation During Activity' },
    checkboxGuide: { role: 'checkbox', name: 'Guide' },
    checkboxMeal: { role: 'checkbox', name: 'Meal' },

    // Campaign area
    addCampaignButton: { role: 'button', name: 'Add Campaign' },
    campaignNameInput: { role: 'textbox', name: 'Campaign Name' },
    // fallback - flow used a filtered combobox; if UI has a label prefer that
    campaignStatusCombobox: { selector: 'combobox', fallback: "page.getByRole('combobox').filter({ hasText: 'Active' })" },
    campaignHeadlinePlaceholder: { placeholder: 'Brief catchy headline for' },
    campaignUploadArea: { selector: "div:has-text('Click to upload campaign')" },
};

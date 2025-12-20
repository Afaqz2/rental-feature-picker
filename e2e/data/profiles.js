// Business Profile Data for Dashboard Forms
import { logins } from '../data/logins';

export const profiles = {
    // Amenity Profiles
    amenity1: {
        type: 'amenity',
        contactInformation: {
            contactName: 'John Smith',
            phoneNumber: '+1 555-0101',
            emailAddress: 'john.smith@example.com',
            streetAddress: '123 Park Avenue',
            city: 'Miami',
            state: 'Florida',
            zipCode: '33101'
        },
        // Single amenity
        amenityDetails: {
            amenityTitle: 'Sunset Park',
            amenityType: 'Park / Greenspace',
            amenityDescription: 'Beautiful park with walking trails, picnic areas, and playground equipment. Perfect for families and outdoor enthusiasts.'
        },
        // Multiple amenities (optional - use when filling multiple amenities)
        amenities: [
            {
                amenityTitle: 'Sunset Park Main Area',
                amenityType: 'Park / Greenspace',
                amenityDescription: 'Beautiful park with walking trails, picnic areas, and playground equipment. Perfect for families and outdoor enthusiasts.'
            },
            {
                amenityTitle: 'Sunset Park Playground',
                amenityType: 'Playground',
                amenityDescription: 'Modern playground with swings, slides, and climbing structures. Safe surfacing and shade areas.'
            },
            {
                amenityTitle: 'Sunset Park Sports Field',
                amenityType: 'Sports Field',
                amenityDescription: 'Multi-purpose sports field for soccer, baseball, and other outdoor activities. Well-maintained grass and proper lighting.'
            }
        ]
    },

    amenity2: {
        type: 'amenity',
        contactInformation: {
            contactName: 'Sarah Johnson',
            phoneNumber: '+1 555-0102',
            emailAddress: 'sarah.j@example.com',
            streetAddress: '456 Ocean Drive',
            city: 'Miami Beach',
            state: 'Florida',
            zipCode: '33139'
        },
        amenityDetails: {
            amenityTitle: 'Beachside Recreation Center',
            amenityType: 'Recreation Center',
            amenityDescription: 'Modern recreation facility with indoor and outdoor activities, sports courts, and community programs.'
        }
    },

    // Rental Profiles
    rental1: {
        type: 'rental',
        contactInformation: {
            contactName: 'Mike Davis',
            phoneNumber: '+1 555-0201',
            emailAddress: 'mike.davis@example.com',
            streetAddress: '789 Marina Way',
            city: 'Key West',
            state: 'Florida',
            zipCode: '33040'
        },
        rentalDetails: {
            rentalTitle: 'Ocean Wave Boat Rentals',
            rentalType: 'Boats',
            rentalDescription: 'Premium boat rentals including jet skis, pontoons, and fishing boats. Hourly and daily rates available.'
        }
    },

    rental2: {
        type: 'rental',
        contactInformation: {
            contactName: 'Emily Rodriguez',
            phoneNumber: '+1 555-0202',
            emailAddress: 'emily.r@example.com',
            streetAddress: '321 Beach Boulevard',
            city: 'Fort Lauderdale',
            state: 'Florida',
            zipCode: '33301'
        },
        rentalDetails: {
            rentalTitle: 'Sunshine Car Rentals',
            rentalType: 'Cars',
            rentalDescription: 'Wide selection of vehicles from economy to luxury. Daily, weekly, and monthly rental options.'
        }
    },

    // Activity Profiles
    activity1: {
        type: 'activity',
        contactInformation: {
            contactName: 'David Wilson',
            phoneNumber: '+1 555-0301',
            emailAddress: 'david.w@example.com',
            streetAddress: '555 Adventure Lane',
            city: 'Orlando',
            state: 'Florida',
            zipCode: '32801'
        },
        activityDetails: {
            activityTitle: 'Kayak Adventures',
            activityType: 'Water Sports',
            activityDescription: 'Guided kayaking tours through scenic waterways. Suitable for beginners and experienced paddlers.'
        }
    },

    activity2: {
        type: 'activity',
        contactInformation: {
            contactName: 'Lisa Martinez',
            phoneNumber: '+1 555-0302',
            emailAddress: 'lisa.m@example.com',
            streetAddress: '777 Sports Complex',
            city: 'Tampa',
            state: 'Florida',
            zipCode: '33602'
        },
        activityDetails: {
            activityTitle: 'Zip Line Thrills',
            activityType: 'Adventure Sports',
            activityDescription: 'Exciting zip line courses with multiple difficulty levels. Safety equipment and training provided.'
        }
    },

    // Restaurant Profiles
    restaurant1: {
        type: 'restaurant',
        contactInformation: {
            contactName: 'Carlos Garcia',
            phoneNumber: '+1 555-0401',
            emailAddress: 'carlos.g@example.com',
            streetAddress: '999 Culinary Street',
            city: 'Miami',
            state: 'Florida',
            zipCode: '33130'
        },
        restaurantDetails: {
            restaurantTitle: 'Seaside Grill',
            restaurantType: 'Seafood Restaurant',
            restaurantDescription: 'Fresh seafood and coastal cuisine with oceanfront dining. Daily specials and live music on weekends.'
        }
    },

    // Venue Profiles
    venue1: {
        type: 'venue',
        contactInformation: {
            contactName: 'Amanda Thompson',
            phoneNumber: '+1 555-0501',
            emailAddress: 'amanda.t@example.com',
            streetAddress: '111 Event Plaza',
            city: 'Miami',
            state: 'Florida',
            zipCode: '33125'
        },
        venueDetails: {
            venueTitle: 'Grand Ballroom',
            venueType: 'Event Venue',
            venueDescription: 'Elegant venue perfect for weddings, corporate events, and celebrations. Capacity up to 300 guests.'
        }
    },

    // Merchant Profiles
    merchant1: {
        type: 'merchant',
        contactInformation: {
            contactName: 'Robert Lee',
            phoneNumber: '+1 555-0601',
            emailAddress: 'robert.l@example.com',
            streetAddress: '222 Shopping District',
            city: 'Miami',
            state: 'Florida',
            zipCode: '33132'
        },
        merchantDetails: {
            merchantTitle: 'Beachwear Boutique',
            merchantType: 'Retail Store',
            merchantDescription: 'Trendy beachwear, swimsuits, and accessories. Latest styles for the entire family.'
        }
    },

    // Attraction Profiles
    attraction1: {
        type: 'attraction',
        contactInformation: {
            businessName: 'Coral Reef Museum',
            contactName: 'Jennifer Brown',
            phoneNumber: '+1 555-0701',
            emailAddress: 'jennifer.b@example.com',
            streetAddress: '333 Tourist Trail',
            city: 'Key Largo',
            state: 'Florida',
            zipCode: '33037'
        },
        attractionDetails: {
            attractionName: 'Coral Reef Museum',
            shortTagline: 'Explore the Wonders of the Ocean'
        },
        pricing: {
            adultAdmission: '25',
            childAdmission: '10',
            seniorAdmission: '20',
            kids6to12Admission: '15',
            kidsUnder5Free: true,
            expressPass: '15',
            vipBasicPackage: '50'
        },
        discounts: {
            activeMilitary: '15',
            seniors: '10',
            students: '10'
        },
        overview: {
            description: 'Interactive exhibits showcasing marine life and coral reef ecosystems. Educational programs available for all ages.',
            highlight1: 'Touch Tank Experience',
            highlight2: '4D Ocean Theater',
            highlight3: 'Marine Biology Labs'
        }
    },
    attraction2: {
        type: 'attraction',
        contactInformation: {
            businessName: 'Ahsan Tester',
            contactName: 'Ashan S',
            phoneNumber: '+1 555-0701',
            emailAddress: 'Ahsan1243Test@outlook.com',
            streetAddress: '333 Tourist Trail',
            city: 'Key Largo',
            state: 'Florida',
            zipCode: '33037'
        },
        attractionDetails: {
            attractionName: 'Coral Reef Museum',
            shortTagline: 'Explore the Wonders of the Ocean'
        },
        pricing: {
            adultAdmission: '25',
            childAdmission: '10',
            seniorAdmission: '20',
            kids6to12Admission: '15',
            kidsUnder5Free: true,
            expressPass: '15',
            vipBasicPackage: '50'
        },
        discounts: {
            activeMilitary: '15',
            seniors: '10',
            students: '10'
        },
        overview: {
            description: 'Interactive exhibits showcasing marine life and coral reef ecosystems. Educational programs available for all ages.',
            highlight1: 'Touch Tank Experience',
            highlight2: '4D Ocean Theater',
            highlight3: 'Marine Biology Labs'
        }
    },

    // Tour Profiles
    tour1: {
        type: 'tour',
        contactInformation: {
            contactName: 'Daniel White',
            phoneNumber: '+1 555-0801',
            emailAddress: 'daniel.w@example.com',
            streetAddress: '444 Tour Center',
            city: 'Naples',
            state: 'Florida',
            zipCode: '34102'
        },
        tourDetails: {
            tourTitle: 'Everglades Expedition',
            tourType: 'Nature Tour',
            tourDescription: 'Guided tours through the Everglades with wildlife viewing and educational commentary. Transportation included.'
        }
    },
    approvalAddress1: {
        type: 'approvalAddress',
        contactInformation: {
            contactName: 'Ahsan QA',
            businessName: 'SP Test AH 01 A',
            firstName: 'Ahsan',
            lastName: 'QA',
            phoneNumber: '5555550156',
            emailAddress: logins.approvalCreds1.email,
            streetAddress: '123 Test Street',
            city: 'Bishop',
            state: 'Georgia',
            zipCode: '30621'
        },
        
    },
    rejectionAddress1: {
        type: 'rejectionAddress',
        contactInformation: {
            contactName: 'Ahsan QA',
            businessName: 'SP Test AH 01 B',
            firstName: 'Ahsan',
            lastName: 'QA',
            phoneNumber: '5555550156',
            emailAddress: logins.rejectionCreds1.email,
            streetAddress: '123 Test Street',
            city: 'Bishop',
            state: 'Georgia',
            zipCode: '30621'
        },
        
    }

};

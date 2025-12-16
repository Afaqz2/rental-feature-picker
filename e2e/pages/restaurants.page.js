import { LocalsElements } from '../elements/locals.elements';
import { RestaurantsElements } from '../elements/Restaurants.elements';


export class RestaurantsPage {
    constructor(page) {
        this.page = page;
    }

     async selectDropdown(dropdownElement, optionText) {
            await this.page.getByRole(dropdownElement.role, { name: dropdownElement.name }).click();
            await this.page.getByRole('option', { name: optionText }).click();
        }
        
        async selectCuisine(value) {
            await this.page.getByRole(RestaurantsElements.primaryCuisineDropdown.role,
                { name: RestaurantsElements.primaryCuisineDropdown.name }).click();
            await this.page.getByRole('option', { name: value }).click();
        }
        async selectPricePoint(value) {
            await this.page.getByRole(RestaurantsElements.pricePointDropdown.role,
                { name: RestaurantsElements.pricePointDropdown.name }).click();
            await this.page.getByRole('option', { name: value }).click();
        }
        async selectDiningExperience(value) {
            await this.page.getByRole(RestaurantsElements.diningExperienceDropdown.role,
                { name: RestaurantsElements.diningExperienceDropdown.name }).click();
            await this.page.getByRole('option', { name: value }).click();
        }
        async selectServiceModel(value) {
            await this.page.getByRole(RestaurantsElements.serviceModelDropdown.role,
                { name: RestaurantsElements.serviceModelDropdown.name }).click();
            await this.page.getByRole('option', { name: value }).click();
        }
        async toggleAmenity(elementObj) {
            await this.page.getByRole(elementObj.role, { name: elementObj.name }).click();
        }
        async openMenuUpload() {
            await this.page.getByRole(RestaurantsElements.uploadMenuImagesButton.role,
                { name: RestaurantsElements.uploadMenuImagesButton.name }).click();
        }
        async selectRestaurantAmenities(amenitiesArray) {
            for (const amenity of amenitiesArray) {
                await this.page.getByRole('checkbox', { name: amenity }).click();
            }
        }
        async selectOutdoorAndPets(data) {
            await this.page.getByRole('button', { name: RestaurantsElements.outdoorPetsButton.name }).click();

            for (const amenity of data) {
                await this.page.getByRole('checkbox', { name: amenity }).click();
            }
        }
        async selectParkingAndArrival(data) {
            await this.page.getByRole('button', { name: RestaurantsElements.parkingArrivalButton.name }).click();

            for (const amenity of data) {
                await this.page.getByRole('checkbox', { name: amenity }).click();
            }
        }
        async selectServiceType(data) {
        for (const type of data) {
            await this.page.getByRole('checkbox', { name: type }).click();
        }
    }
}
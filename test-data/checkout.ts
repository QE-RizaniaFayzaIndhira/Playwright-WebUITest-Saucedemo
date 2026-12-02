export const PRODUCTS = {
    backpack: { id: 'sauce-labs-backpack', name: 'Sauce Labs Backpack', price: 29.99},
    bikeLight: { id: 'sauce-labs-bike-light', name: 'Sauce Labs Bike Light', price: 9.99},
    boltTShirt: { id: 'sauce-labs-bolt-t-shirt', name: 'Sauce Labs Bolt T-Shirt', price: 15.99},
} as const;

export type Product = (typeof PRODUCTS)[keyof typeof PRODUCTS];

export const TAX_RATE = 0.08;

export const CUSTOMER = {
    firstName: 'Budi',
    lastName: 'Santoso',
    postalCode: '12345',
};

export const CHECKOUT_ERRORS = {
    firstNameRequired: 'Error: First Name is required',
    lastNameRequired: 'Error: Last Name is required',
    postalCodeRequired: 'Error: Postal Code is required',
} as const;
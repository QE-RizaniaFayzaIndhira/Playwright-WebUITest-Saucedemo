export const PASSWORD = 'secret_sauce';

export const USERS = {
    standard: 'standard_user',
    lockedOut: 'locked_out_user',
} as const;

export const ERROR_MESSAGES = {
    wrongCredentials: 'Username and password do not match any user in this service',
    lockedOut: 'Sorry, this user has been locked out.',
    usernameRequired: 'Username is required',
    passwordRequired: 'Password is required',
    notLoggedIn: "You can only access '/inventory.html' when you are logged in.",
} as const;
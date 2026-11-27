/**
 * Fake demo accounts — client-side only, never sent anywhere.
 * Displayed on the login page as quick-fill buttons.
 */
interface DemoUser {
  email: string;
  password: string;
  username: string;
}

export const DEMO_USERS: DemoUser[] = [
  { email: 'demo@horlog.com', password: 'demo1234', username: 'demo_user' },
];

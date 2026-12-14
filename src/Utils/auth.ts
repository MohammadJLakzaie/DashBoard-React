import type { StoredUser, UserTypes } from "../Types/Types";
import { generateId } from "./id";
import { readStorage, removeStorage, writeStorage } from "./storage";

const USERS_KEY = "dashboard_users";
const SESSION_KEY = "dashboard_session";

type Session = {
  userId: string;
  token: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Hash a password with a per-user salt.
 *
 * Uses SHA-256 from Web Crypto when available. On browsers without a secure
 * context (`crypto.subtle` is missing) it falls back to a non-cryptographic
 * hash so the demo still works, but the fallback is NOT secure.
 */
export async function hashPassword(password: string, salt: string): Promise<string> {
  const input = `${salt}:${password}`;

  if (typeof crypto !== "undefined" && crypto.subtle) {
    const data = new TextEncoder().encode(input);
    const digest = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(digest))
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");
  }

  // Fallback (cyrb53) for non-secure contexts. Demo only.
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;

  for (let index = 0; index < input.length; index += 1) {
    const char = input.charCodeAt(index);
    h1 = Math.imul(h1 ^ char, 2654435761);
    h2 = Math.imul(h2 ^ char, 1597334677);
  }

  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);

  return `${(h2 >>> 0).toString(16)}${(h1 >>> 0).toString(16)}`;
}

function getUsers(): StoredUser[] {
  return readStorage<StoredUser[]>(USERS_KEY, []);
}

function saveUsers(users: StoredUser[]): void {
  writeStorage(USERS_KEY, users);
}

function toPublicUser(user: StoredUser): UserTypes {
  return {
    firstName: user.firstName,
    lastName: user.lastName,
    age: user.age,
    birthDate: user.birthDate,
    email: user.email,
    image: user.image,
  };
}

function createSession(userId: string): void {
  const session: Session = { userId, token: generateId() };
  writeStorage(SESSION_KEY, session);
}

export async function signUp(input: {
  firstName: string;
  email: string;
  password: string;
}): Promise<UserTypes> {
  const firstName = input.firstName.trim();
  const email = input.email.trim().toLowerCase();

  if (!firstName) {
    throw new Error("نام کاربری را وارد کنید");
  }
  if (!EMAIL_PATTERN.test(email)) {
    throw new Error("ایمیل معتبر نیست");
  }
  if (input.password.length < 6) {
    throw new Error("رمز عبور باید حداقل ۶ کاراکتر باشد");
  }

  const users = getUsers();
  if (users.some((user) => user.email.toLowerCase() === email)) {
    throw new Error("این ایمیل قبلا ثبت شده است");
  }

  const salt = generateId();
  const passwordHash = await hashPassword(input.password, salt);

  const user: StoredUser = {
    id: generateId(),
    firstName,
    email,
    passwordHash,
    salt,
  };

  users.push(user);
  saveUsers(users);
  createSession(user.id);

  return toPublicUser(user);
}

export async function signIn(email: string, password: string): Promise<UserTypes> {
  
  const normalizedEmail = email.trim().toLowerCase();
  const user = getUsers().find((item) => item.email.toLowerCase() === normalizedEmail);

  if (!user) {
    throw new Error("کاربری با این مشخصات پیدا نشد");
  }

  const passwordHash = await hashPassword(password, user.salt);
  if (passwordHash !== user.passwordHash) {
    throw new Error("نام کاربری یا رمز عبور اشتباه است");
  }

  createSession(user.id);
  return toPublicUser(user);
}

export function signOut(): void {
  removeStorage(SESSION_KEY);
}

export function getSessionUser(): UserTypes | null {
  const session = readStorage<Session | null>(SESSION_KEY, null);
  if (!session) return null;

  const user = getUsers().find((item) => item.id === session.userId);
  if (!user) {
    removeStorage(SESSION_KEY);
    return null;
  }

  return toPublicUser(user);
}

export function isAuthenticated(): boolean {
  return getSessionUser() !== null;
}

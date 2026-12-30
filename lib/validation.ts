export type FieldErrors<T extends string> = Partial<Record<T, string>>;

export interface CheckoutFormValues {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
}

export type CheckoutField = keyof CheckoutFormValues;

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactField = keyof ContactFormValues;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_CHARS_RE = /^[+\d\s()-]{7,18}$/;
const POSTAL_RE = /^\d{4,10}$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_RE.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  const trimmed = phone.trim();
  if (!PHONE_CHARS_RE.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

export function validateCheckoutForm(
  values: CheckoutFormValues,
): FieldErrors<CheckoutField> {
  const errors: FieldErrors<CheckoutField> = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }
  if (!isValidEmail(values.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!isValidPhone(values.phone)) {
    errors.phone = "Please enter a valid phone number.";
  }
  if (values.address.trim().length < 6) {
    errors.address = "Please enter your full street address.";
  }
  if (values.city.trim().length < 2) {
    errors.city = "Please enter your city.";
  }
  if (values.state.trim().length < 2) {
    errors.state = "Please enter your state or region.";
  }
  const pin = values.postalCode.trim();
  if (pin.length > 0 && !POSTAL_RE.test(pin)) {
    errors.postalCode = "Please enter a valid numeric postal code.";
  }

  return errors;
}

export function validateContactForm(
  values: ContactFormValues,
): FieldErrors<ContactField> {
  const errors: FieldErrors<ContactField> = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }
  if (!isValidEmail(values.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (values.subject.trim().length < 3) {
    errors.subject = "Please enter a subject.";
  }
  if (values.message.trim().length < 10) {
    errors.message = "Please enter a message of at least 10 characters.";
  }

  return errors;
}

import type { ContactFormData, ContactFormErrors } from "@/types";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d\s()-]{8,20}$/;

export function validateContactForm(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!data.fullName.trim() || data.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  }

  if (!data.businessName.trim() || data.businessName.trim().length < 2) {
    errors.businessName =
      "Please enter your business, institute, or organization name.";
  }

  if (!data.email.trim() || !EMAIL_REGEX.test(data.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!data.phone.trim() || !PHONE_REGEX.test(data.phone.trim())) {
    errors.phone = "Please enter a valid phone or WhatsApp number.";
  }

  if (!data.service.trim()) {
    errors.service = "Please select the service you are looking for.";
  }

  if (!data.budgetRange.trim()) {
    errors.budgetRange = "Please select an indicative budget range.";
  }

  if (!data.description.trim() || data.description.trim().length < 20) {
    errors.description =
      "Please share at least 20 characters describing your goals or problem.";
  }

  return errors;
}

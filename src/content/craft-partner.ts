export const craftPartnerContent = {
  title: "Partner With Renovate.",
  description:
    "Bring your expertise to the transformation by joining Renovate. as a Craft Partner.",
  notice:
    "Showing interest costs nothing and does not guarantee selection. You will be notified if selected",
  fields: {
    name: "Individual/Company Name",
    contactPerson: "Contact Person",
    email: "Email",
    phone: "Phone / WhatsApp",
    specialization: "Area of Specialization",
    specializationHint: "For example: plumber, masonry, tiler, carpenter, furniture maker, ...",
    placeholder: "Type here",
  },
  consent:
    "I agree to be contacted by Beavera Limited via Email or WhatsApp when applications open on",
  privacyLabel: "Privacy Policy",
  submit: "Partner Now",
  submitting: "Submitting...",
  closeLabel: "Close Craft Partner registration",
  formError: "Please check the highlighted fields.",
  submitError: "We couldn't submit your registration. Please try again later.",
  duplicateError: "You're already registered as a Craft Partner.",
  noSkillsError: "Please enter at least one trade or skill",
  tooManySkillsError: "Please list up to 10 trades or skills",
  validation: {
    shortName: "Enter at least 2 characters.",
    longName: "Use 120 characters or fewer.",
    invalidEmail: "Enter a valid email address.",
    phoneRequired: "Phone or WhatsApp number is required.",
    invalidPhone: "Enter a valid phone or WhatsApp number.",
    shortSpecialization: "Enter at least 2 characters.",
    longSpecialization: "Use 200 characters or fewer.",
    consentRequired: "Consent is required.",
  },
} as const;

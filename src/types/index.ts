/** Core data types for the Social Security Card Navigator */

/** SSA field office data */
export interface SSAOffice {
  /** Office name */
  name: string;
  /** Street address */
  address: string;
  /** City */
  city: string;
  /** Two-letter state code */
  stateCode: string;
  /** ZIP code */
  zip: string;
  /** Phone number */
  phone: string;
  /** Website URL */
  website?: string;
  /** Hours of operation */
  hours?: string;
}

/** User's answers from the intake wizard */
export interface IntakeAnswers {
  /** What type of SS card request */
  requestType: RequestType;
  /** Whether the person is a US citizen */
  citizenship: "citizen" | "noncitizen" | "unsure";
  /** Age group (affects required documents) */
  ageGroup: "under-18" | "18-plus" | "65-plus";
  /** Whether the person has specific documents */
  availableDocs: AvailableDoc[];
  /** Special circumstances that affect the process */
  circumstances: Circumstance[];
  /** User's state (for finding nearest office) */
  state?: string;
  /** User's zip code for finding nearest office */
  zipCode?: string;
}

export type RequestType =
  | "replacement"
  | "name-change"
  | "first-time"
  | "corrected";

export type AvailableDoc =
  | "us-passport"
  | "drivers-license"
  | "state-id"
  | "birth-certificate"
  | "marriage-certificate"
  | "divorce-decree"
  | "court-order"
  | "immigration-doc"
  | "employer-id"
  | "school-id"
  | "health-insurance"
  | "none";

export type Circumstance =
  | "homeless"
  | "domestic-violence"
  | "no-id"
  | "incarcerated"
  | "immigrant"
  | "name-change-marriage"
  | "name-change-court"
  | "none";

/** A step in the personalized action plan */
export interface ActionStep {
  /** Step number */
  order: number;
  /** Short title */
  title: string;
  /** Detailed instruction */
  description: string;
  /** Link to form, office, or resource */
  link?: { url: string; label: string };
  /** Secondary link */
  secondaryLink?: { url: string; label: string };
  /** Whether this step is critical / blocking */
  critical?: boolean;
  /** Estimated time or processing duration */
  estimatedTime?: string;
  /** Cost for this step */
  cost?: string;
  /** Tips or warnings */
  tips?: string[];
}

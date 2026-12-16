import type { ContactErrors, ContactField, QuoteAnswers, QuoteContact, QuoteReceipt } from "@/lib/quote";

export type QuoteStep = 1 | 2 | 3;

export type QuotePrefill = Partial<{ [K in keyof QuoteAnswers]: NonNullable<QuoteAnswers[K]> }> & {
  /** Used only when the visitor hasn't picked a property type yet. */
  fallbackProperty?: NonNullable<QuoteAnswers["property"]>;
  step?: QuoteStep;
};

export type QuoteState = {
  open: boolean;
  step: QuoteStep;
  answers: QuoteAnswers;
  contact: QuoteContact;
  stepError: boolean;
  contactErrors: ContactErrors;
  sending: boolean;
  /** Set once the request is in. The drawer then shows the confirmation instead of a step. */
  receipt: QuoteReceipt | null;
};

export const INITIAL_QUOTE: QuoteState = {
  open: false,
  step: 1,
  answers: { property: null, bill: null, battery: null },
  contact: { street: "", city: "", zip: "", name: "", email: "", phone: "", text: false },
  stepError: false,
  contactErrors: {},
  sending: false,
  receipt: null,
};

export type QuoteAction =
  | { type: "open"; prefill: QuotePrefill }
  | { type: "close" }
  | { type: "choose"; answer: Partial<QuoteAnswers> }
  | { type: "go"; step: QuoteStep }
  | { type: "propertySettled" }
  | { type: "stepIncomplete" }
  | { type: "editContact"; field: ContactField; value: string }
  | { type: "preferText"; text: boolean }
  | { type: "contactInvalid"; errors: ContactErrors }
  | { type: "sending" }
  | { type: "received"; receipt: QuoteReceipt };

export function quoteReducer(state: QuoteState, action: QuoteAction): QuoteState {
  switch (action.type) {
    case "open": {
      const { step, fallbackProperty, ...answers } = action.prefill;
      const base = state.receipt ? INITIAL_QUOTE : state;
      const fallback = fallbackProperty && { property: state.answers.property ?? fallbackProperty };
      return {
        ...base,
        open: true,
        step: step ?? base.step,
        stepError: false,
        answers: { ...base.answers, ...fallback, ...answers },
      };
    }
    case "close":
      return { ...state, open: false };
    case "choose":
      return { ...state, stepError: false, answers: { ...state.answers, ...action.answer } };
    case "go":
      return { ...state, step: action.step, stepError: false };
    case "propertySettled":
      return state.step === 1 ? { ...state, step: 2, stepError: false } : state;
    case "stepIncomplete":
      return { ...state, stepError: true };
    case "editContact":
      return {
        ...state,
        contact: { ...state.contact, [action.field]: action.value },
        contactErrors: { ...state.contactErrors, [action.field]: undefined },
      };
    case "preferText":
      return { ...state, contact: { ...state.contact, text: action.text } };
    case "contactInvalid":
      return { ...state, contactErrors: action.errors };
    case "sending":
      return { ...state, contactErrors: {}, sending: true };
    case "received":
      return { ...state, sending: false, receipt: action.receipt };
    default: {
      const unhandled: never = action;
      return unhandled;
    }
  }
}

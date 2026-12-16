"use client";

import { useEffect, useRef, type Dispatch, type SubmitEvent } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { Dialog } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import { submitQuote, validateContact } from "@/lib/quote";
import { QuoteConfirmation } from "./quote-confirmation";
import type { QuoteAction, QuoteState, QuoteStep } from "./quote-state";
import { ContactStep, EnergyStep, PropertyStep } from "./quote-steps";

const STEPS: QuoteStep[] = [1, 2, 3];

const STEP_TITLES: Record<QuoteStep, string> = {
  1: "Request a custom quote",
  2: "Your energy profile",
  3: "Property & contact",
};

type QuoteDrawerProps = { state: QuoteState; dispatch: Dispatch<QuoteAction> };

export function QuoteDrawer({ state, dispatch }: QuoteDrawerProps) {
  const { open, step, answers, contact, sending, receipt } = state;
  const bodyRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => {
      bodyRef.current?.querySelector<HTMLElement>(".choice, input")?.focus({ preventScroll: true });
    }, 60);
    return () => clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
  }, [step, receipt]);

  const close = () => dispatch({ type: "close" });

  async function onSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const { property, bill, battery } = answers;
    if (step === 1) return dispatch(property ? { type: "go", step: 2 } : { type: "stepIncomplete" });
    if (step === 2) return dispatch(bill && battery ? { type: "go", step: 3 } : { type: "stepIncomplete" });
    if (sending || !property || !bill || !battery) return;

    const errors = validateContact(contact);
    const [firstInvalid] = Object.keys(errors);
    if (firstInvalid) {
      dispatch({ type: "contactInvalid", errors });
      event.currentTarget.querySelector<HTMLInputElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    dispatch({ type: "sending" });
    dispatch({ type: "received", receipt: await submitQuote({ property, bill, battery, contact }) });
  }

  return (
    <Dialog open={open} onClose={close} className="drawer" labelledBy="qTitle">
      <div className="flex h-full flex-col bg-bg">
        <div className="flex items-start justify-between gap-4 px-6 pb-6 pt-8 sm:px-10">
          <div>
            <p className="label">{receipt ? "All set" : `Step ${step} of 3`}</p>
            <h2 id="qTitle" className="t-h3 mt-3 !text-[32px]">
              {receipt ? "You're on the schedule" : STEP_TITLES[step]}
            </h2>
          </div>
          <button type="button" onClick={close} className="icon-btn shrink-0" aria-label="Close">
            <Icon name="x" className="h-5 w-5" />
          </button>
        </div>
        <div className="px-6 sm:px-10">
          <div className="grid grid-cols-3 gap-1.5">
            {STEPS.map((number) => (
              <span key={number} className="h-[2px] bg-line">
                <span
                  className="block h-full w-0 bg-amber transition-all duration-500"
                  style={{ width: receipt || number <= step ? "100%" : "0%" }}
                />
              </span>
            ))}
          </div>
        </div>

        <form onSubmit={onSubmit} className="flex min-h-0 flex-1 flex-col" noValidate>
          <div ref={bodyRef} className="min-h-0 flex-1 overflow-y-auto px-6 py-8 sm:px-10" data-lenis-prevent>
            {receipt ? (
              <QuoteConfirmation receipt={receipt} />
            ) : step === 1 ? (
              <PropertyStep
                value={answers.property}
                error={state.stepError}
                onChoose={(property) => {
                  dispatch({ type: "choose", answer: { property } });
                  setTimeout(() => dispatch({ type: "propertySettled" }), reduced ? 0 : 300);
                }}
              />
            ) : step === 2 ? (
              <EnergyStep
                answers={answers}
                error={state.stepError}
                onChoose={(answer) => dispatch({ type: "choose", answer })}
              />
            ) : (
              <ContactStep
                contact={contact}
                errors={state.contactErrors}
                onEdit={(field, value) => dispatch({ type: "editContact", field, value })}
                onPreferText={(text) => dispatch({ type: "preferText", text })}
              />
            )}
          </div>

          {receipt ? (
            <div className="border-t border-line px-6 py-5 sm:px-10">
              <button type="button" onClick={close} className="btn btn-ink w-full">
                Done
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-3 border-t border-line px-6 py-5 sm:px-10">
              <button
                type="button"
                disabled={step === 1}
                onClick={() => dispatch({ type: "go", step: step === 3 ? 2 : 1 })}
                className="inline-flex items-center gap-2 py-3 text-[15px] text-muted transition hover:text-ink disabled:pointer-events-none disabled:opacity-0"
              >
                <Icon name="arrow-left" className="h-4 w-4" /> Back
              </button>
              <button
                type="submit"
                disabled={sending}
                className="btn btn-ink group min-w-[11rem] disabled:cursor-wait disabled:opacity-80"
              >
                <span>{sending ? "Sending" : step === 3 ? "Request my quote" : "Continue"}</span>
                {sending ? (
                  <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity=".25" strokeWidth="3" />
                    <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" />
                  </svg>
                ) : (
                  <Icon
                    name="arrow"
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  />
                )}
              </button>
            </div>
          )}
        </form>
      </div>
    </Dialog>
  );
}

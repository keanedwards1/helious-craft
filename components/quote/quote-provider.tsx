"use client";

import {
  createContext,
  useCallback,
  useContext,
  useReducer,
  type ComponentProps,
  type ReactNode,
} from "react";
import { QuoteDrawer } from "./quote-drawer";
import { INITIAL_QUOTE, quoteReducer, type QuotePrefill } from "./quote-state";

type OpenQuote = (prefill?: QuotePrefill) => void;

const QuoteContext = createContext<OpenQuote | null>(null);

/** Opens the quote drawer, optionally with answers already filled in. */
export function useOpenQuote() {
  const openQuote = useContext(QuoteContext);
  if (!openQuote) throw new Error("useOpenQuote must be used inside <QuoteProvider>");
  return openQuote;
}

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(quoteReducer, INITIAL_QUOTE);
  const openQuote = useCallback<OpenQuote>((prefill = {}) => dispatch({ type: "open", prefill }), []);

  return (
    <QuoteContext value={openQuote}>
      {children}
      <QuoteDrawer state={state} dispatch={dispatch} />
    </QuoteContext>
  );
}

export function QuoteButton({ onClick, ...props }: ComponentProps<"button">) {
  const openQuote = useOpenQuote();
  return (
    <button
      type="button"
      {...props}
      onClick={(event) => {
        onClick?.(event);
        openQuote();
      }}
    />
  );
}

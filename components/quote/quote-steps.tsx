import type { ComponentProps, KeyboardEvent, ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import {
  BATTERY_OPTIONS,
  BILL_RANGES,
  PROPERTY_TYPES,
  cleanZip,
  formatPhone,
  type ContactErrors,
  type ContactField,
  type PropertyType,
  type QuoteAnswers,
  type QuoteContact,
} from "@/lib/quote";

const ARROW_STEPS: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };

/** Arrow keys move focus between the options of a radio group. */
function moveFocus(event: KeyboardEvent<HTMLDivElement>) {
  const step = ARROW_STEPS[event.key];
  if (!step) return;
  event.preventDefault();
  const options = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('[role="radio"]'));
  const current = options.findIndex((option) => option === document.activeElement);
  options[(current + step + options.length) % options.length]?.focus();
}

function ChoiceGroup({
  label,
  className,
  children,
}: {
  label: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <div className={className} role="radiogroup" aria-label={label} onKeyDown={moveFocus}>
      {children}
    </div>
  );
}

function Choice({ selected, className, ...props }: ComponentProps<"button"> & { selected: boolean }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      className={`choice ${className} rounded-[4px] p-5 text-left`}
      {...props}
    />
  );
}

const StepError = ({ children }: { children: ReactNode }) => (
  <p className="mt-4 text-[14px] text-[#E5533D]" role="alert">
    {children}
  </p>
);

type PropertyStepProps = {
  value: PropertyType | null;
  error: boolean;
  onChoose: (property: PropertyType) => void;
};

export function PropertyStep({ value, error, onChoose }: PropertyStepProps) {
  return (
    <section className="fade-in">
      <h3 className="text-[18px] font-medium">What kind of property?</h3>
      <ChoiceGroup label="Property type" className="mt-6 grid gap-2">
        {PROPERTY_TYPES.map((type) => (
          <Choice
            key={type.value}
            selected={value === type.value}
            onClick={() => onChoose(type.value)}
            className="flex items-center gap-5"
          >
            <Icon name={type.icon} className="h-6 w-6 shrink-0" />
            <span className="flex-1">
              <span className="block text-[16px] font-medium">{type.value}</span>
              <span className="muted-in block text-[14px] text-muted">{type.detail}</span>
            </span>
            <span className="tick grid h-6 w-6 place-items-center rounded-[3px] bg-amber text-white">
              <Icon name="check" className="h-3.5 w-3.5" />
            </span>
          </Choice>
        ))}
      </ChoiceGroup>
      {error && <StepError>Choose a property type to continue.</StepError>}
    </section>
  );
}

type EnergyStepProps = {
  answers: QuoteAnswers;
  error: boolean;
  onChoose: (answer: Pick<Partial<QuoteAnswers>, "bill" | "battery">) => void;
};

export function EnergyStep({ answers, error, onChoose }: EnergyStepProps) {
  return (
    <section className="fade-in">
      <h3 className="text-[18px] font-medium">Average monthly bill</h3>
      <ChoiceGroup label="Average monthly bill" className="mt-5 grid grid-cols-2 gap-2">
        {BILL_RANGES.map((range) => (
          <Choice
            key={range.value}
            selected={answers.bill === range.value}
            onClick={() => onChoose({ bill: range.value })}
            className=""
          >
            <span className="num block text-[24px]">{range.label}</span>
          </Choice>
        ))}
      </ChoiceGroup>
      <h3 className="mt-10 text-[18px] font-medium">Battery backup?</h3>
      <ChoiceGroup label="Battery interest" className="mt-5 grid gap-2">
        {BATTERY_OPTIONS.map((option) => (
          <Choice
            key={option.value}
            selected={answers.battery === option.value}
            onClick={() => onChoose({ battery: option.value })}
            className="flex items-center justify-between"
          >
            <span className="text-[16px] font-medium">{option.label}</span>
            <span className="tick grid h-5 w-5 place-items-center rounded-[3px] bg-amber text-white">
              <Icon name="check" className="h-3 w-3" />
            </span>
          </Choice>
        ))}
      </ChoiceGroup>
      {error && <StepError>Pick a bill range and a battery option.</StepError>}
    </section>
  );
}

type FieldProps = Omit<ComponentProps<"input">, "name" | "value" | "onChange"> & {
  name: ContactField;
  label: ReactNode;
  value: string;
  error?: string;
  onEdit: (field: ContactField, value: string) => void;
};

function Field({ name, label, error, onEdit, ...input }: FieldProps) {
  const id = `quote-${name}`;
  return (
    <div>
      <label htmlFor={id} className="label">
        {label}
      </label>
      <input
        id={id}
        name={name}
        onChange={(event) => onEdit(name, event.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`mt-2 w-full rounded-[4px] border border-line bg-surface px-4 py-3.5 text-[16px] outline-none transition placeholder:text-muted/60 focus:border-ink${error ? " !border-[#E5533D]" : ""}`}
        {...input}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-[13px] text-[#E5533D]">
          {error}
        </p>
      )}
    </div>
  );
}

type ContactStepProps = {
  contact: QuoteContact;
  errors: ContactErrors;
  onEdit: (field: ContactField, value: string) => void;
  onPreferText: (text: boolean) => void;
};

export function ContactStep({ contact, errors, onEdit, onPreferText }: ContactStepProps) {
  const field = (name: ContactField) => ({ name, value: contact[name], error: errors[name], onEdit });

  return (
    <section className="fade-in">
      <h3 className="text-[18px] font-medium">{"Where's the property?"}</h3>
      <div className="mt-6 grid gap-5">
        <Field
          {...field("street")}
          label="Street address"
          autoComplete="street-address"
          placeholder="1420 Foothill Rd"
        />
        <div className="grid grid-cols-[1fr_8.5rem] gap-3">
          <Field {...field("city")} label="City" autoComplete="address-level2" placeholder="Templeton" />
          <Field
            {...field("zip")}
            label="ZIP"
            inputMode="numeric"
            autoComplete="postal-code"
            placeholder="93465"
            onEdit={(name, value) => onEdit(name, cleanZip(value))}
          />
        </div>
        <div className="border-t border-line pt-6">
          <Field {...field("name")} label="Full name" autoComplete="name" placeholder="Jordan Avery" />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field
            {...field("email")}
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
          />
          <Field
            {...field("phone")}
            label={
              <>
                Phone <span className="normal-case tracking-normal">(optional)</span>
              </>
            }
            type="tel"
            autoComplete="tel"
            placeholder="(805) 555-0142"
            onEdit={(name, value) => onEdit(name, formatPhone(value))}
          />
        </div>
        <label className="flex cursor-pointer items-center gap-3 text-[14px] text-muted">
          <input
            type="checkbox"
            checked={contact.text}
            onChange={(event) => onPreferText(event.target.checked)}
            className="h-4 w-4 accent-[rgb(var(--amber))]"
          />{" "}
          Text me instead of calling
        </label>
      </div>
    </section>
  );
}

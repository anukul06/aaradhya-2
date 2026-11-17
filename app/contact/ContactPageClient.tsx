"use client";

import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { submitToFormspree } from "../lib/formspree";
import { enquiryTypes } from "../lib/site-content";

const countryCodes = [
  ["+91", "India"],
  ["+44", "United Kingdom"],
  ["+971", "United Arab Emirates"],
  ["+1", "United States / Canada"],
  ["+65", "Singapore"],
  ["+61", "Australia"],
  ["+49", "Germany"],
  ["+33", "France"],
] as const;

function formatPhoneNumber(countryCode: string, phoneNumber: string) {
  const code = countryCode.startsWith("+") ? countryCode : `+${countryCode}`;
  const compactNumber = phoneNumber.replace(/[\s().-]/g, "");
  const nationalNumber = compactNumber.startsWith(code) ? compactNumber.slice(code.length) : compactNumber;
  const fullNumber = `${code}${nationalNumber}`;
  return /^\+[1-9]\d{0,2}$/.test(code) && /^\d+$/.test(nationalNumber) && fullNumber.length <= 16
    ? fullNumber
    : null;
}

export default function ContactPageClient() {
  const params = useSearchParams();
  const requestedService = params.get("service");
  const destination = params.get("destination")?.slice(0, 160) ?? "";
  const plan = params.get("plan")?.slice(0, 160) ?? "";
  return <EnquiryForm key={params.toString()} requestedService={requestedService} destination={destination} plan={plan} />;
}

function EnquiryForm({ requestedService, destination, plan }: { requestedService: string | null; destination: string; plan: string }) {
  const initialService = enquiryTypes.some(([value]) => value === requestedService) ? requestedService ?? "" : "";
  const sending = useRef(false);
  const confirmation = useRef<HTMLHeadingElement>(null);
  const phoneInput = useRef<HTMLInputElement>(null);
  const [countryCode, setCountryCode] = useState<string>(countryCodes[0][0]);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function sendEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;

    const fields = new FormData(event.currentTarget);
    const text = (name: string) => String(fields.get(name) ?? "").trim();
    const service = enquiryTypes.find(([value]) => value === text("service"))?.[1];
    const name = text("name");
    if (!service || !name) {
      setStatus("error");
      return;
    }

    const phone = formatPhoneNumber(countryCode === "other" ? text("customCountryCode") : countryCode, text("phone"));
    if (!phone) {
      phoneInput.current?.setCustomValidity("Enter a phone number that matches the selected country code.");
      phoneInput.current?.reportValidity();
      return;
    }

    sending.current = true;
    setStatus("sending");
    const result = await submitToFormspree({
      _subject: `Aaradhya Travel enquiry · ${service}`,
      name,
      email: text("email"),
      phone,
      service,
      ...(plan && { itinerary: plan }),
      destinations: text("destination"),
      travelDates: text("travelDates"),
      travelers: text("travelers"),
      specialNotes: text("notes"),
      _gotcha: text("_gotcha"),
    });
    sending.current = false;
    setStatus(result.ok ? "sent" : "error");
    if (result.ok) requestAnimationFrame(() => confirmation.current?.focus());
  }

  if (status === "sent") {
    return (
      <div className="contact-form form-success">
        <CheckCircle2 size={34} aria-hidden="true" />
        <h2 ref={confirmation} tabIndex={-1}>Enquiry received</h2>
        <p>Thank you for getting in touch. Aaradhya Travel will follow up using the contact details you provided.</p>
        <button className="button button-navy" type="button" onClick={() => {
          setCountryCode(countryCodes[0][0]);
          setStatus("idle");
        }}>Send another enquiry</button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={sendEnquiry}>
      <h2>Send an enquiry</h2>
      {plan && <p className="enquiry-context">Interested in {plan}</p>}
      <p>Fields marked with an asterisk are required.</p>
      <div className="form-fields">
        <label>Full name *<input name="name" autoComplete="name" required maxLength={120} /></label>
        <label>Email address *<input name="email" type="email" autoComplete="email" required maxLength={180} /></label>
        <div className="phone-field">
          <label htmlFor="enquiry-phone">Phone number *</label>
          <div className="phone-controls">
            <select aria-label="Country calling code" autoComplete="tel-country-code" value={countryCode} onChange={(event) => {
              setCountryCode(event.target.value);
              phoneInput.current?.setCustomValidity("");
            }}>
              {countryCodes.map(([code, country]) => <option key={code} value={code}>{code} {country}</option>)}
              <option value="other">Other country</option>
            </select>
            <input id="enquiry-phone" ref={phoneInput} name="phone" type="tel" autoComplete="tel-national" required maxLength={40}
              onInput={(event) => event.currentTarget.setCustomValidity("")} />
          </div>
          {countryCode === "other" && (
            <label>Country calling code *
              <input name="customCountryCode" type="tel" autoComplete="tel-country-code" placeholder="e.g. +81" required
                pattern="[+]?[1-9][0-9]{0,2}" maxLength={4} onInput={() => phoneInput.current?.setCustomValidity("")} />
            </label>
          )}
        </div>
        <label>I’m interested in *
          <select name="service" required defaultValue={initialService}>
            <option value="">Choose an option</option>
            {enquiryTypes.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
        <label>Destination or route<input name="destination" defaultValue={destination} maxLength={160} placeholder="e.g. Kerala or Hyderabad to Goa" /></label>
        <label>Approximate dates<input name="travelDates" placeholder="e.g. next November or flexible" maxLength={120} /></label>
        <label>Number of travellers or guests<input name="travelers" type="number" min={1} max={100000} /></label>
        <label className="field-wide">Tell us more<textarea name="notes" rows={5} maxLength={3000} placeholder="What would make this trip or event special for you?" /></label>
      </div>
      <div hidden><label>Leave this blank<input name="_gotcha" tabIndex={-1} autoComplete="off" /></label></div>
      {status === "error" && <p className="form-error" role="alert">We couldn’t send your enquiry. Check your details and try again, or call or email us directly.</p>}
      <button className="button button-navy" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send enquiry"} <ArrowRight size={16} /></button>
    </form>
  );
}

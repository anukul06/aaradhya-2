"use client";

import IntlTelInput from "@intl-tel-input/react/with-utils";
import "intl-tel-input/styles";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useRef, useState, type ComponentRef, type FormEvent } from "react";
import { submitToFormspree } from "../lib/formspree";
import { contact, enquiryTypes } from "../lib/site-content";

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
  const phoneInput = useRef<ComponentRef<typeof IntlTelInput>>(null);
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

    const phone = phoneInput.current?.getInstance()?.getNumber();
    if (!phone || !/^\+[1-9]\d{1,14}$/.test(phone)) {
      const input = phoneInput.current?.getInput();
      input?.setCustomValidity("Enter a phone number with its country calling code.");
      input?.reportValidity();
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
        <button className="button button-navy" type="button" onClick={() => setStatus("idle")}>Send another enquiry</button>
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
          <IntlTelInput
            ref={phoneInput}
            initialCountry="in"
            separateDialCode
            countrySearch
            inputProps={{ id: "enquiry-phone", name: "phone", autoComplete: "tel-national", required: true }}
            onChangeCountry={() => phoneInput.current?.getInput()?.setCustomValidity("")}
            onChangeNumber={() => phoneInput.current?.getInput()?.setCustomValidity("")}
          />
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
      {status === "error" && <p className="form-error" role="alert">We couldn’t send your enquiry. Check your details and try again, or <a href={`mailto:${contact.email}?subject=${encodeURIComponent("Aaradhya Travel enquiry")}`}>email us directly</a>.</p>}
      <button className="button button-navy" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send enquiry"} <ArrowRight size={16} /></button>
    </form>
  );
}

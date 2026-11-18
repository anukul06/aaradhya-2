import { Fragment } from "react";
import { contact } from "../lib/site-content";

export default function ContactNumbers() {
  return <span className="contact-numbers">{contact.phones.map((phone, index) => (
    <Fragment key={phone.tel}>
      {index > 0 && <span aria-hidden="true">|</span>}
      <a href={`tel:${phone.tel}`}>{phone.label}</a>
    </Fragment>
  ))}</span>;
}

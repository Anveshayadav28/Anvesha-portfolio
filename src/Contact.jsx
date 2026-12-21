import { useState } from "react";

const empty = { name: "", subject: "", message: "" };
const ask = { name: "Add your name", subject: "Add a subject", message: "Write a message" };

export default function Contact({ links, Out }) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [opened, setOpened] = useState(false);
  const [copied, setCopied] = useState(false);

  const change = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((x) => ({ ...x, [name]: undefined }));
    setOpened(false);
  };
  const submit = (e) => {
    e.preventDefault();
    const missing = Object.fromEntries(Object.keys(empty).filter((k) => !form[k].trim()).map((k) => [k, ask[k]]));
    setErrors(missing);
    const first = Object.keys(missing)[0];
    if (first) return document.getElementById(`c-${first}`).focus();
    const body = `${form.message.trim()}\n\n${form.name.trim()}`;
    window.location.href = `mailto:${links.email}?subject=${encodeURIComponent(form.subject.trim())}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };
  const copy = () => navigator.clipboard?.writeText(links.email).then(() => setCopied(true)).catch(() => {});

  const field = (name, label, Tag = "input", extra = {}) => (
    <div className={`field ${name}`}>
      <label htmlFor={`c-${name}`}>{label}</label>
      <Tag id={`c-${name}`} name={name} value={form[name]} onChange={change} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `e-${name}` : undefined} {...extra} />
      {errors[name] && <p className="error" id={`e-${name}`}>{errors[name]}</p>}
    </div>
  );

  return (
    <div className="say">
      <h2>One more cup?</h2>
      <p>I’m always open to research opportunities, new projects, or a good conversation about AI.</p>
      <p className="mail"><a href={`mailto:${links.email}`}>{links.email}</a> <button type="button" onClick={copy}>{copied ? "Copied" : "Copy"}</button></p>
      <form onSubmit={submit} noValidate>
        {field("name", "Your name", "input", { autoComplete: "name" })}
        {field("subject", "Subject")}
        {field("message", "Message", "textarea", { rows: 3 })}
        <button type="submit" className="btn">Write the email</button>
        <p className="tech" role="status">{opened ? `Your email app should be open. If it isn’t, write to ${links.email}.` : "Opens your email app with this filled in."}</p>
      </form>
      <p className="tech"><Out href={links.linkedin}>LinkedIn</Out> <Out href={links.github}>GitHub</Out></p>
    </div>
  );
}

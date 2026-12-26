import { useState } from "react";
import { Link } from "react-router-dom";
import { usePageTitle } from "../../lib/usePageTitle";
import "../pages.css";

function Contact() {
  usePageTitle("Contact");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const next = {};
    if (form.name.trim().length < 2) next.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = "Enter a valid email address.";
    if (form.message.trim().length < 10)
      next.message = "Tell me a little more (10 characters or more).";
    setErrors(next);
    if (Object.keys(next).length) return;
    setSent(true);
  }

  return (
    <div className="container page">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>Contact</span>
      </nav>

      <div className="page-head">
        <div>
          <h1>Contact</h1>
          <p>Questions about the project, or a bug to report.</p>
        </div>
      </div>

      <div className="contact-layout">
        {sent ? (
          <div className="contact-sent">
            <h2>Thanks, {form.name.trim()}</h2>
            <p>
              Your message was checked and accepted by the form, but this demo
              storefront has no mailbox behind it, so nothing was sent anywhere.
            </p>
            <button
              type="button"
              className="btn-outline"
              onClick={() => {
                setSent(false);
                setForm({ name: "", email: "", message: "" });
              }}
            >
              Write another message
            </button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <label>
              Name
              <input
                type="text"
                value={form.name}
                onChange={(event) => update("name", event.target.value)}
                autoComplete="name"
              />
              {errors.name ? <em>{errors.name}</em> : null}
            </label>
            <label>
              Email
              <input
                type="email"
                value={form.email}
                onChange={(event) => update("email", event.target.value)}
                autoComplete="email"
              />
              {errors.email ? <em>{errors.email}</em> : null}
            </label>
            <label>
              Message
              <textarea
                rows={6}
                value={form.message}
                onChange={(event) => update("message", event.target.value)}
              />
              {errors.message ? <em>{errors.message}</em> : null}
            </label>
            <button type="submit" className="btn">
              Send message
            </button>
          </form>
        )}

        <aside className="contact-side">
          <h2>Where to find the code</h2>
          <p>
            Techno Shop is open source. The source, the README and the deployment
            setup live on GitHub.
          </p>
          <a
            className="btn-outline"
            href="https://github.com/ahgamal5001-beep/Techno-Shop"
            target="_blank"
            rel="noreferrer"
          >
            github.com/ahgamal5001-beep/Techno-Shop
          </a>
        </aside>
      </div>
    </div>
  );
}

export default Contact;

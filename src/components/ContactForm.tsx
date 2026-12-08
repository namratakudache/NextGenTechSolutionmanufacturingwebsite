// "use client";
// import { useState } from "react";
// import { formFields } from "@/config/site";
// export default function ContactForm() {
//   const [errors, setErrors] = useState<Record<string, string>>({});
//   const [done, setDone] = useState(false);
//   function onSubmit(e: React.FormEvent<HTMLFormElement>) {
//     e.preventDefault();
//     const data = new FormData(e.currentTarget); const errs: Record<string, string> = {};
//     for (const f of formFields) {
//       const v = String(data.get(f.name) ?? "").trim();
//       if (f.required && !v) errs[f.name] = `${f.label} is required.`;
//       else if (v && f.type === "email" && !/^\S+@\S+\.\S+$/.test(v)) errs[f.name] = "Enter a valid email address.";
//     }
//     setErrors(errs); setDone(false);
//     // TODO: send `data` to your backend or form service here. Nothing is sent yet.
//     if (!Object.keys(errs).length) setDone(true);
//   }
//   return (
//     <form  className="form" noValidate onSubmit={onSubmit}>
//       {formFields.map((f) => {
//         const err = errors[f.name]; const id = `f-${f.name}`;
//         const p = { id, name: f.name, required: f.required, autoComplete: f.autoComplete, "aria-invalid": !!err, "aria-describedby": err ? `${id}-e` : undefined };
//         return (
//           <div key={f.name}>
//             <label htmlFor={id}>{f.label}{f.required ? " (required)" : ""}</label>
//             {f.type === "textarea" ? <textarea rows={5} {...p} /> :
//              f.type === "select" ? <select {...p} defaultValue=""><option value="">Select…</option>{f.options?.map((o) => <option key={o}>{o}</option>)}</select> :
//              <input type={f.type} {...p} />}
//             {err && <p className="err" id={`${id}-e`} role="alert">{err}</p>}
//           </div>
//         );
//       })}
//       <button className="btn" type="submit">Send enquiry</button>
//       <div role="status">{done && <p className="note">Form validated. This form is not connected to a backend yet, so nothing was sent.</p>}</div>
//     </form>
//   );
// }
"use client";

import { useState } from "react";
import { formFields } from "@/config/site";

export default function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [sending, setSending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);
    const errs: Record<string, string> = {};

    for (const f of formFields) {
      const value = String(data.get(f.name) ?? "").trim();

      if (f.required && !value) {
        errs[f.name] = `${f.label} is required.`;
      } else if (
        value &&
        f.type === "email" &&
        !/^\S+@\S+\.\S+$/.test(value)
      ) {
        errs[f.name] = "Enter a valid email address.";
      }
    }

    setErrors(errs);
    setDone(false);
    setSubmitError("");

    if (Object.keys(errs).length > 0) return;

    setSending(true);

    try {
      const response = await fetch("https://formspree.io/f/mzegzyzd", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      setDone(true);
      form.reset();
    } catch {
      setSubmitError(
        "Your enquiry could not be sent. Please try again or contact us directly."
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="form" noValidate onSubmit={onSubmit}>
      {formFields.map((f) => {
        const err = errors[f.name];
        const id = `f-${f.name}`;
        const props = {
          id,
          name: f.name,
          required: f.required,
          autoComplete: f.autoComplete,
          "aria-invalid": Boolean(err),
          "aria-describedby": err ? `${id}-e` : undefined,
        };

        return (
          <div key={f.name}>
            <label htmlFor={id}>
              {f.label}
              {f.required ? " (required)" : ""}
            </label>

            {f.type === "textarea" ? (
              <textarea rows={5} {...props} />
            ) : f.type === "select" ? (
              <select {...props} defaultValue="">
                <option value="">Select…</option>
                {f.options?.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            ) : (
              <input type={f.type} {...props} />
            )}

            {err && (
              <p className="err" id={`${id}-e`} role="alert">
                {err}
              </p>
            )}
          </div>
        );
      })}

      <button className="btn" type="submit" disabled={sending}>
        {sending ? "Sending…" : "Send enquiry"}
      </button>

      <div role="status" aria-live="polite">
        {done && <p className="note">Thanks — your enquiry was sent.</p>}
        {submitError && <p className="err">{submitError}</p>}
      </div>
    </form>
  );
}
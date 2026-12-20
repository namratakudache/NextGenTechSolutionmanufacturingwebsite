"use client";

import { useRef, useState } from "react";
import { formFields } from "@/config/site";

const countryCallingCodes = [
  { country: "India", code: "+91" },
  { country: "United States", code: "+1" },
  { country: "Canada", code: "+1" },
  { country: "United Kingdom", code: "+44" },
  { country: "Australia", code: "+61" },
  { country: "New Zealand", code: "+64" },
  { country: "United Arab Emirates", code: "+971" },
  { country: "Saudi Arabia", code: "+966" },
  { country: "Singapore", code: "+65" },
  { country: "Malaysia", code: "+60" },
  { country: "Indonesia", code: "+62" },
  { country: "Japan", code: "+81" },
  { country: "South Korea", code: "+82" },
  { country: "China", code: "+86" },
  { country: "Hong Kong", code: "+852" },
  { country: "Thailand", code: "+66" },
  { country: "Philippines", code: "+63" },
  { country: "Bangladesh", code: "+880" },
  { country: "Pakistan", code: "+92" },
  { country: "Sri Lanka", code: "+94" },
  { country: "Nepal", code: "+977" },
  { country: "Germany", code: "+49" },
  { country: "France", code: "+33" },
  { country: "Italy", code: "+39" },
  { country: "Spain", code: "+34" },
  { country: "Netherlands", code: "+31" },
  { country: "Switzerland", code: "+41" },
  { country: "Sweden", code: "+46" },
  { country: "South Africa", code: "+27" },
  { country: "Nigeria", code: "+234" },
  { country: "Egypt", code: "+20" },
  { country: "Brazil", code: "+55" },
  { country: "Mexico", code: "+52" },
  { country: "Argentina", code: "+54" },
  { country: "Turkey", code: "+90" },
  { country: "Israel", code: "+972" },
  { country: "Russia", code: "+7" },
];

export default function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [sending, setSending] = useState(false);

  const submissionLock = useRef(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (submissionLock.current) return;

    const form = e.currentTarget;
    const data = new FormData(form);
    const errs: Record<string, string> = {};

    // Validate configured form fields
    for (const f of formFields) {
      if (f.name === "phone") continue;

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

    // Validate phone number
    const callingCode = String(data.get("phoneCountryCode") ?? "+91");
    const phoneValue = String(data.get("phoneNumber") ?? "").trim();
    const phoneDigits = phoneValue.replace(/\D/g, "");

    const phoneField = formFields.find(
      (field) => field.name === "phone"
    );

    const validCallingCode = countryCallingCodes.some(
      (item) => item.code === callingCode
    );

    const allowedPhoneCharacters = /^[\d\s().-]+$/;

    const maxNationalDigits =
      15 - callingCode.replace(/\D/g, "").length;

    if (!validCallingCode) {
      errs.phone = "Select a valid country calling code.";
    } else if (phoneField?.required && !phoneValue) {
      errs.phone = `${phoneField.label} is required.`;
    } else if (
      phoneValue &&
      (
        !allowedPhoneCharacters.test(phoneValue) ||
        phoneDigits.length < 4 ||
        phoneDigits.length > maxNationalDigits
      )
    ) {
      errs.phone = `Enter a valid phone number with 4 to ${maxNationalDigits} digits for the selected country code.`;
    }

    setErrors(errs);
    setDone(false);
    setSubmitError("");

    if (Object.keys(errs).length > 0) return;

    // Prepare Netlify submission data
    data.set("phone", `${callingCode}${phoneDigits}`);
    data.delete("phoneCountryCode");
    data.delete("phoneNumber");

    data.set("form-name", "contact");

    // Convert FormData to URL-encoded format
    const encodedData = new URLSearchParams();

    data.forEach((value, key) => {
      if (typeof value === "string") {
        encodedData.append(key, value);
      }
    });

    submissionLock.current = true;
    setSending(true);

    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        body: encodedData.toString(),
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      const responseText = await response.text();

      if (
        responseText.toLowerCase().includes("server action not found")
      ) {
        throw new Error("Unexpected response from the server");
      }

      // Successful submission
      setDone(true);
      setSubmitError("");
      setErrors({});

      form.reset();
    } catch {
      setSubmitError(
        "Your enquiry could not be sent. Please try again or contact us directly."
      );
    } finally {
      submissionLock.current = false;
      setSending(false);
    }
  }

  return (
    <form
      className="form"
      name="contact"
      method="POST"
      data-netlify="true"
      noValidate
      onSubmit={onSubmit}
      action="/__forms.html"
    >
      <input
        type="hidden"
        name="form-name"
        value="contact"
      />

      {formFields.map((f) => {
        const err = errors[f.name];
        const id = `f-${f.name}`;

        if (f.name === "phone") {
          return (
            <div key={f.name}>
              <label htmlFor={id}>
                {f.label}
                {f.required && (
                  <span className="required-star"> *</span>
                )}
              </label>

              <div className="phone-field">
                <select
                  className="phone-country-code"
                  id="f-phone-country-code"
                  name="phoneCountryCode"
                  defaultValue="+91"
                  aria-label="Country calling code"
                  aria-describedby={
                    err
                      ? `${id}-e phone-format-help`
                      : "phone-format-help"
                  }
                  aria-invalid={Boolean(err)}
                >
                  {countryCallingCodes.map(({ country, code }) => (
                    <option
                      key={`${country}-${code}`}
                      value={code}
                    >
                      {country} ({code})
                    </option>
                  ))}
                </select>

                <input
                  id={id}
                  className="phone-number"
                  name="phoneNumber"
                  type="tel"
                  inputMode="tel"
                  autoComplete={f.autoComplete}
                  placeholder={f.placeholder}
                  required={f.required}
                  aria-invalid={Boolean(err)}
                  aria-describedby={
                    err
                      ? `${id}-e phone-format-help`
                      : "phone-format-help"
                  }
                />
              </div>

              {err && (
                <p
                  className="err"
                  id={`${id}-e`}
                  role="alert"
                >
                  {err}
                </p>
              )}
            </div>
          );
        }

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
              {f.required && (
                <span className="required-star"> *</span>
              )}
            </label>

            {f.type === "textarea" ? (
              <textarea
                rows={5}
                placeholder={f.placeholder}
                {...props}
              />
            ) : f.type === "select" ? (
              <select {...props} defaultValue="">
                <option value="">
                  {f.placeholder || "Choose an option"}
                </option>

                {f.options?.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type={f.type}
                placeholder={f.placeholder}
                {...props}
              />
            )}

            {err && (
              <p
                className="err"
                id={`${id}-e`}
                role="alert"
              >
                {err}
              </p>
            )}
          </div>
        );
      })}

      <button
        className="btn"
        type="submit"
        disabled={sending}
      >
        {sending ? "Sending…" : "Send enquiry"}
      </button>

      <div role="status" aria-live="polite">
        {done && (
          <p className="note">
            Thanks — your enquiry was sent.
          </p>
        )}

        {submitError && (
          <p className="err">
            {submitError}
          </p>
        )}
      </div>
    </form>
  );
}
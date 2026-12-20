"use client";

import { useRef, useState } from "react";

const positions = [
  "Sr. Design Engineer – Mech",
  "Design Engineer – Mech",
  "Engineer Project",
  "Engineer Quality",
  "Sr. Engineer – Installation & Commissioning",
  "Other / General Application",
];

const maxFileSize = 5 * 1024 * 1024;

const acceptedExtensions = /\.(pdf|doc|docx)$/i;

const acceptedMimeTypes = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

type ApplicationErrors = Record<string, string>;

export default function CareerApplicationForm() {
  const [errors, setErrors] = useState<ApplicationErrors>({});
  const [resume, setResume] = useState<File | null>(null);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const resumeInputRef = useRef<HTMLInputElement>(null);
  const submissionLock = useRef(false);

  function validateResume(file: File | undefined): string {
    if (!file) {
      return "Attach a resume to continue.";
    }

    if (
      !acceptedExtensions.test(file.name) ||
      (file.type && !acceptedMimeTypes.has(file.type))
    ) {
      return "Choose a PDF, DOC, or DOCX file.";
    }

    if (file.size > maxFileSize) {
      return "The resume must be 5 MB or smaller.";
    }

    return "";
  }

  function selectResume(file: File | undefined) {
    setResume(file ?? null);

    setErrors((current) => {
      const next = { ...current };
      const error = validateResume(file);

      if (error) {
        next.resume = error;
      } else {
        delete next.resume;
      }

      return next;
    });
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submissionLock.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);

    const nextErrors: ApplicationErrors = {};

    const fullName = String(data.get("fullName") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const experience = String(data.get("experience") ?? "").trim();
    const position = String(data.get("position") ?? "");

    // Full name validation
    if (!fullName) {
      nextErrors.fullName = "Full name is required.";
    }

    // Email validation
    if (!email) {
      nextErrors.email = "Email address is required.";
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      nextErrors.email = "Enter a valid email address.";
    }

    // Phone validation
    const phoneDigits = phone.replace(/\D/g, "");

    if (!phone) {
      nextErrors.phone = "Phone number is required.";
    } else if (phoneDigits.length < 4 || phoneDigits.length > 15) {
      nextErrors.phone = "Enter a valid phone number.";
    }

    // Experience validation
    if (!experience) {
      nextErrors.experience = "Years of experience is required.";
    } else if (
      !Number.isFinite(Number(experience)) ||
      Number(experience) < 0
    ) {
      nextErrors.experience = "Enter a valid number of years.";
    }

    // Position validation
    if (!positions.includes(position)) {
      nextErrors.position = "Select a valid position.";
    }

    // Resume validation
    const fileError = validateResume(resume ?? undefined);

    if (fileError) {
      nextErrors.resume = fileError;
    }

    setErrors(nextErrors);
    setDone(false);
    setSubmitError("");

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    // Prepare submission data
    data.set("fullName", fullName);
    data.set("email", email);
    data.set("phone", phone);
    data.set("experience", experience);
    data.set("position", position);

    if (resume) {
      data.set("resume", resume, resume.name);
    }

    data.set("_subject", `Job application: ${position}`);
    data.set("form-name", "career-application");

    submissionLock.current = true;
    setSending(true);

    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        body: data,
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      const responseText = await response.text();

      if (responseText.toLowerCase().includes("server action not found")) {
        throw new Error("Unexpected response from the server");
      }

      // Successful submission
      setDone(true);
      setSubmitError("");
      setErrors({});
      setResume(null);

      form.reset();

      if (resumeInputRef.current) {
        resumeInputRef.current.value = "";
      }
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "The application could not be sent.";

      setSubmitError(
        `${message} Please try again or contact us directly.`
      );
    } finally {
      submissionLock.current = false;
      setSending(false);
    }
  }

  return (
    <form
      className="career-form"
      name="career-application"
      method="POST"
      encType="multipart/form-data"
      data-netlify="true"
      noValidate
      onSubmit={onSubmit}
      action="/__forms.html"
    >
      <input
        type="hidden"
        name="form-name"
        value="career-application"
      />

      <div>
        <label htmlFor="career-full-name">
          Full Name <span className="required-star">*</span>
        </label>

        <input
          id="career-full-name"
          name="fullName"
          type="text"
          autoComplete="name"
          required
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={
            errors.fullName ? "career-full-name-error" : undefined
          }
        />

        {errors.fullName && (
          <p className="err" id="career-full-name-error" role="alert">
            {errors.fullName}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="career-email">
          Email Address <span className="required-star">*</span>
        </label>

        <input
          id="career-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-invalid={Boolean(errors.email)}
          aria-describedby={
            errors.email ? "career-email-error" : undefined
          }
        />

        {errors.email && (
          <p className="err" id="career-email-error" role="alert">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="career-phone">
          Phone Number <span className="required-star">*</span>
        </label>

        <input
          id="career-phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={
            errors.phone ? "career-phone-error" : undefined
          }
        />

        {errors.phone && (
          <p className="err" id="career-phone-error" role="alert">
            {errors.phone}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="career-experience">
          Years of Experience <span className="required-star">*</span>
        </label>

        <input
          id="career-experience"
          name="experience"
          type="number"
          min="0"
          step="0.5"
          required
          aria-invalid={Boolean(errors.experience)}
          aria-describedby={
            errors.experience ? "career-experience-error" : undefined
          }
        />

        {errors.experience && (
          <p className="err" id="career-experience-error" role="alert">
            {errors.experience}
          </p>
        )}
      </div>

      <div className="career-form-wide">
        <label htmlFor="career-position">
          Position Applied For <span className="required-star">*</span>
        </label>

        <select
          id="career-position"
          name="position"
          defaultValue=""
          required
          aria-invalid={Boolean(errors.position)}
          aria-describedby={
            errors.position ? "career-position-error" : undefined
          }
        >
          <option value="">Select Position</option>

          {positions.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        {errors.position && (
          <p className="err" id="career-position-error" role="alert">
            {errors.position}
          </p>
        )}
      </div>

      <div className="career-form-wide">
        <label htmlFor="career-resume">
          Attach Resume <span className="required-star">*</span>
        </label>

        <label
          className={`career-upload${errors.resume ? " has-error" : ""}`}
          htmlFor="career-resume"
          onDragOver={(event) => event.preventDefault()}
          onDrop={(event) => {
            event.preventDefault();

            const file = event.dataTransfer.files[0];

            if (file && resumeInputRef.current) {
              const transfer = new DataTransfer();

              transfer.items.add(file);
              resumeInputRef.current.files = transfer.files;
            }

            selectResume(file);
          }}
        >
          <input
            ref={resumeInputRef}
            className="career-resume-input"
            id="career-resume"
            name="resume"
            type="file"
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            required
            aria-invalid={Boolean(errors.resume)}
            aria-describedby={
              errors.resume
                ? "career-resume-help career-resume-error"
                : "career-resume-help"
            }
            onChange={(event) =>
              selectResume(event.currentTarget.files?.[0])
            }
          />

          <span className="career-upload-prompt">
            Click to upload or drag &amp; drop resume file
          </span>

          <span className="career-upload-limit">
            PDF, DOC, or DOCX · up to 5 MB
          </span>

          {resume && (
            <span className="career-upload-filename">
              {resume.name}
            </span>
          )}
        </label>

        <p className="career-upload-help" id="career-resume-help">
          Your resume is required to submit an application.
        </p>

        {errors.resume && (
          <p className="err" id="career-resume-error" role="alert">
            {errors.resume}
          </p>
        )}
      </div>

      <div className="career-form-wide">
        <label htmlFor="career-note">
          Qualifications Summary / Cover Note{" "}
          <span className="career-optional">(Optional)</span>
        </label>

        <textarea
          id="career-note"
          name="coverNote"
          rows={5}
          placeholder="Share a brief summary of your qualifications or add a cover note."
        />
      </div>

      <button className="btn" type="submit" disabled={sending}>
        {sending ? "Submitting…" : "Submit Job Application"}
      </button>

      <div className="career-form-wide" role="status" aria-live="polite">
        {done && (
          <p className="note">
            Thank you. Your job application has been submitted.
          </p>
        )}

        {submitError && (
          <p className="err">{submitError}</p>
        )}
      </div>
    </form>
  );
}
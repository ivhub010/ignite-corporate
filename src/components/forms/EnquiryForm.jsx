"use client";

import { useId, useState } from "react";
import forms from "@/data/forms";
import { site } from "@/data/site";

export function EnquiryForm({ kind }) {
  const prefix = useId();
  const schema = forms[kind];
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [errors, setErrors] = useState({});

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (status.type === "pending") return;
    const validation = {};
    for (const field of schema.fields) {
      const value = String(data.get(field.name) || "").trim();
      if (field.required && !value) validation[field.name] = "Required";
      else if (
        field.type === "email" &&
        !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value)
      )
        validation[field.name] = "Enter a valid email";
    }
    setErrors(validation);
    if (Object.keys(validation).length) {
      form.elements.namedItem(Object.keys(validation)[0])?.focus();
      return;
    }
    setStatus({ type: "pending", message: "" });
    const payload = {
      kind,
      ...Object.fromEntries(
        schema.fields.map((field) => [
          field.name,
          String(data.get(field.name) || "").trim(),
        ]),
      ),
      interests: data.getAll("interests"),
      website: String(data.get("website") || ""),
    };
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok)
        throw new Error(result.message || "Unable to send your enquiry.");
      form.reset();
      setStatus({
        type: "success",
        message: "Thanks — your enquiry has been sent to our team.",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error.message || "Unable to send your enquiry. Please try again.",
      });
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-busy={status.type === "pending"}
    >
      <div className="form-grid">
        {schema.fields.map((field) => {
          const id = `${prefix}-${field.name}`;
          const props = {
            id,
            name: field.name,
            required: field.required,
            "aria-invalid": !!errors[field.name],
            "aria-describedby": errors[field.name] ? `${id}-error` : undefined,
            className: errors[field.name] ? "field-error" : undefined,
          };
          return (
            <div
              className={`form-field${field.full ? " full" : ""}`}
              key={field.name}
            >
              <label htmlFor={id}>
                {field.label}
                {field.required && <span aria-hidden="true"> *</span>}
              </label>
              {field.type === "textarea" ? (
                <textarea {...props} maxLength={4000} />
              ) : field.type === "select" ? (
                <select {...props}>
                  {field.options.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  {...props}
                  type={field.type}
                  maxLength={field.type === "email" ? 254 : 200}
                  autoComplete={
                    {
                      name: "name",
                      company: "organization",
                      email: "email",
                      phone: "tel",
                    }[field.name]
                  }
                />
              )}
              {errors[field.name] && (
                <span className="error-msg shown" id={`${id}-error`}>
                  {errors[field.name]}
                </span>
              )}
            </div>
          );
        })}
        <fieldset className="form-field full choice-fieldset">
          <legend>{schema.choiceLabel}</legend>
          <div className="checks">
            {schema.choices.map((choice) => (
              <label className="check-item" key={choice}>
                <input type="checkbox" name="interests" value={choice} />
                {choice}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="honeypot" aria-hidden="true">
          <label htmlFor={`${prefix}-website`}>Leave this field empty</label>
          <input
            id={`${prefix}-website`}
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
      </div>
      {kind === "screening" && (
        <p className="form-note">
          All individual results are strictly confidential. We'll be in touch
          within one business day.
        </p>
      )}
      <button
        type="submit"
        className="btn btn-orange form-submit"
        disabled={status.type === "pending"}
      >
        {status.type === "pending" ? "Sending…" : schema.submitLabel}
      </button>
      <div aria-live="polite">
        {status.type === "success" && (
          <p className="form-success shown">{status.message}</p>
        )}
        {status.type === "error" && (
          <p className="form-failure">
            {status.message} You can also{" "}
            <a href={`mailto:${site.email}`}>email us</a> directly.
          </p>
        )}
      </div>
    </form>
  );
}

"use client";

import { useState } from "react";
import {
  initialForm,
  validate,
  type FormData,
  type FormErrors,
} from "../lib/validation";

const fields = [
  { name: "name", label: "Нэр", type: "text", placeholder: "Ариунбаяр" },
  { name: "email", label: "Email", type: "email", placeholder: "name@example.com" },
  { name: "phone", label: "Утасны дугаар", type: "tel", placeholder: "99112233" },
  { name: "password", label: "Нууц үг", type: "password", placeholder: "8+ тэмдэгт" },
  { name: "confirmPassword", label: "Нууц үг давтах", type: "password", placeholder: "Дахин оруулна уу" },
] as const;

const categories = ["Уран зохиол", "Түүх", "Програмчлал", "Хөгжил"];

export default function RegisterForm() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [successName, setSuccessName] = useState<string | null>(null);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    const next = { ...form, [name]: value };

    setForm(next);
    setErrors(validate(next));
    setSuccessName(null);
  }

  function handleBlur(
    e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name } = e.target;
    setTouched((current) => ({ ...current, [name]: true }));
    setErrors(validate(form));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const nextErrors = validate(form);
    setErrors(nextErrors);

    // Submit үед бүх field-ийн алдааг харуулна
    setTouched(
      Object.fromEntries(Object.keys(initialForm).map((key) => [key, true]))
    );

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    // Нууц үгийг console-д харуулахгүй
    console.log("Valid data:", {
      ...form,
      password: "***",
      confirmPassword: "***",
    });

    setSuccessName(form.name.trim());
    handleReset(false);
  }

  function handleReset(clearSuccess = true) {
    setForm(initialForm);
    setErrors({});
    setTouched({});
    if (clearSuccess) setSuccessName(null);
  }

  const categoryError = touched.category ? errors.category : undefined;

  return (
    <>
      {successName && (
        <p className="success" role="status">
          ✅ {successName}, амжилттай бүртгэгдлээ!
        </p>
      )}

      <form className="form" onSubmit={handleSubmit} noValidate>
        {fields.map((f) => {
          const error = touched[f.name] ? errors[f.name] : undefined;
          return (
            <div className="field" key={f.name}>
              <label htmlFor={f.name}>{f.label}</label>
              <input
                id={f.name}
                name={f.name}
                type={f.type}
                value={form[f.name]}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder={f.placeholder}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `${f.name}-error` : undefined}
              />
              {error && (
                <p id={`${f.name}-error`} className="error-text">
                  ⚠ {error}
                </p>
              )}
            </div>
          );
        })}

        <div className="field">
          <label htmlFor="category">Дуртай ангилал</label>
          <select
            id="category"
            name="category"
            value={form.category}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(categoryError)}
            aria-describedby={categoryError ? "category-error" : undefined}
          >
            <option value="">Сонгоно уу</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          {categoryError && (
            <p id="category-error" className="error-text">
              ⚠ {categoryError}
            </p>
          )}
        </div>

        <div className="form-actions">
          <button type="submit" className="btn">Бүртгүүлэх</button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => handleReset()}
          >
            Цэвэрлэх
          </button>
        </div>
      </form>
    </>
  );
}
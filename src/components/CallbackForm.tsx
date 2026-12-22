"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { CourseItem } from "@/data/content";
import { ChevronDownIcon, PhoneIcon } from "./Icons";

interface CallbackFormProps {
  courses: CourseItem[];
  submitLabel: string;
  successMessage: string;
  selectedCourse: string;
  onCourseChange: (value: string) => void;
  phoneDisplay?: string;
  phoneHref: string;
  whatsappHref: string;
  preselectedFromCourseCard?: boolean;
}

interface FieldErrors {
  name?: string;
  phone?: string;
  course?: string;
}

export function CallbackForm({
  courses,
  submitLabel,
  successMessage,
  selectedCourse,
  onCourseChange,
  phoneDisplay = "+91 878 857 2235",
  phoneHref,
  whatsappHref,
  preselectedFromCourseCard = false,
}: CallbackFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submittingExit, setSubmittingExit] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<{
    name: string;
    phone: string;
    courseLabel: string;
  } | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const courseRef = useRef<HTMLSelectElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmedName = name.trim();
    const digitsOnly = phone.replace(/\D/g, "");
    const nextErrors: FieldErrors = {};

    if (trimmedName.length < 2) {
      nextErrors.name = "Please enter your full name (at least 2 characters).";
    }
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.phone = "Enter a valid 10-digit Indian mobile number.";
    }
    if (!selectedCourse) {
      nextErrors.course = "Please choose a program or select counseling help.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmittedRecord(null);
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.phone) phoneRef.current?.focus();
      else if (nextErrors.course) courseRef.current?.focus();
      return;
    }

    const matchedCourse =
      courses.find((c) => c.optionValue === selectedCourse)?.optionLabel ??
      (selectedCourse === "counseling"
        ? "Not sure — help me choose"
        : selectedCourse);

    const record = {
      name: trimmedName,
      phone: phone.trim(),
      courseLabel: matchedCourse,
    };

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    setErrors({});
    if (reduceMotion) {
      setSubmittedRecord(record);
      setName("");
      setPhone("");
      onCourseChange("");
      return;
    }

    // Fade form out smoothly, then reveal confirmation with stroke-drawn checkmark
    setSubmittingExit(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setSubmittingExit(false);
      setSubmittedRecord(record);
      setName("");
      setPhone("");
      onCourseChange("");
    }, 220);
  }

  return (
    <div className="callback-card rounded-[24px] md:rounded-[32px] bg-surface-maroon-container p-6 md:p-10 lg:p-12 border border-outline-gold/30 shadow-2xl">
      {submittedRecord ? (
        <div
          id="callback-status"
          role="status"
          aria-live="polite"
          className="callback-success-panel py-6 md:py-10 flex flex-col items-center text-center gap-5"
        >
          <div className="h-16 w-16 rounded-full border border-gold/55 bg-surface-maroon-deep/85 flex items-center justify-center">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-8 w-8 text-gold"
              aria-hidden="true"
            >
              <path
                d="M5 13l4 4L19 7"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="callback-check-path"
              />
            </svg>
          </div>

          <div className="flex flex-col gap-2 max-w-md">
            <h3 className="font-headline text-2xl md:text-[28px] text-on-deep-maroon">
              Request received, {submittedRecord.name}
            </h3>
            <p className="font-body text-sm md:text-base leading-[24px] text-gold">
              {submittedRecord.courseLabel} — {successMessage}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2 text-sm font-label">
            <a
              href={phoneHref}
              className="underline text-warm-cream hover:text-gold min-h-[44px] inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded px-1"
            >
              Call {phoneDisplay}
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-warm-cream hover:text-gold min-h-[44px] inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded px-1"
            >
              WhatsApp now
            </a>
            <button
              type="button"
              onClick={() => setSubmittedRecord(null)}
              className="underline text-muted-cream hover:text-gold min-h-[44px] inline-flex items-center active:scale-[0.97] transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded px-1"
            >
              Send another request
            </button>
          </div>
        </div>
      ) : (
        <form
          id="callback-form"
          noValidate
          onSubmit={handleSubmit}
          className={`flex flex-col gap-5 transition-[opacity,transform] duration-200 ease-out ${
            submittingExit
              ? "opacity-0 -translate-y-2 pointer-events-none"
              : "opacity-100 translate-y-0"
          }`}
        >
          {preselectedFromCourseCard && selectedCourse && (
            <p className="callback-field rounded-xl border border-gold/40 bg-surface-maroon-deep/70 px-3.5 py-2 font-body text-sm text-gold">
              Program pre-selected:{" "}
              <strong className="font-semibold">
                {courses.find((c) => c.optionValue === selectedCourse)?.title ??
                  selectedCourse}
              </strong>
            </p>
          )}

          <div className="callback-field flex flex-col gap-1.5 w-full">
            <label htmlFor="cb-name" className="flex flex-col gap-2 w-full">
              <span className="font-label text-[11px] font-semibold tracking-[2.2px] uppercase text-muted-cream">
                Name
              </span>
              <input
                ref={nameRef}
                id="cb-name"
                type="text"
                name="name"
                autoComplete="name"
                required
                maxLength={100}
                value={name}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "cb-name-error" : undefined}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name)
                    setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                placeholder="Your full name"
                className={`w-full h-[52px] rounded-2xl bg-surface-maroon-deep text-on-surface-maroon-deep placeholder:text-muted-cream/80 border px-4 font-body text-base transition-[border-color,box-shadow] duration-[250ms] ease-out focus:outline-none ${
                  errors.name
                    ? "border-warm-cream focus:border-warm-cream focus:shadow-[0_0_0_3px_rgba(246,235,221,0.28)]"
                    : "border-outline-gold/55 focus:border-gold focus:shadow-[0_0_0_3px_rgba(217,164,65,0.3)]"
                }`}
              />
            </label>
            {errors.name && (
              <p
                id="cb-name-error"
                role="alert"
                className="font-body text-xs text-warm-cream"
              >
                {errors.name}
              </p>
            )}
          </div>

          <div className="callback-field flex flex-col gap-1.5 w-full">
            <label htmlFor="cb-phone" className="flex flex-col gap-2 w-full">
              <span className="font-label text-[11px] font-semibold tracking-[2.2px] uppercase text-muted-cream">
                Phone
              </span>
              <div className="relative flex items-center">
                <PhoneIcon className="h-5 w-5 absolute left-4 text-muted-cream pointer-events-none" />
                <input
                  ref={phoneRef}
                  id="cb-phone"
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  inputMode="tel"
                  required
                  maxLength={18}
                  value={phone}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "cb-phone-error" : undefined}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone)
                      setErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                  placeholder={phoneDisplay}
                  className={`w-full h-[52px] rounded-2xl bg-surface-maroon-deep text-on-surface-maroon-deep placeholder:text-muted-cream/80 border pl-12 pr-4 font-body text-base tabular-nums transition-[border-color,box-shadow] duration-[250ms] ease-out focus:outline-none ${
                    errors.phone
                      ? "border-warm-cream focus:border-warm-cream focus:shadow-[0_0_0_3px_rgba(246,235,221,0.28)]"
                      : "border-outline-gold/55 focus:border-gold focus:shadow-[0_0_0_3px_rgba(217,164,65,0.3)]"
                  }`}
                />
              </div>
            </label>
            {errors.phone && (
              <p
                id="cb-phone-error"
                role="alert"
                className="font-body text-xs text-warm-cream"
              >
                {errors.phone}
              </p>
            )}
          </div>

          <div className="callback-field flex flex-col gap-1.5 w-full">
            <label htmlFor="cb-course" className="flex flex-col gap-2 w-full">
              <span className="font-label text-[11px] font-semibold tracking-[2.2px] uppercase text-muted-cream">
                Course
              </span>
              <div className="relative flex items-center">
                <select
                  ref={courseRef}
                  id="cb-course"
                  name="course"
                  required
                  value={selectedCourse}
                  aria-invalid={Boolean(errors.course)}
                  aria-describedby={errors.course ? "cb-course-error" : undefined}
                  onChange={(e) => {
                    onCourseChange(e.target.value);
                    if (errors.course)
                      setErrors((prev) => ({ ...prev, course: undefined }));
                  }}
                  className={`w-full h-[52px] appearance-none rounded-2xl bg-surface-maroon-deep border pl-4 pr-11 font-body text-base transition-[border-color,box-shadow] duration-[250ms] ease-out focus:outline-none ${
                    selectedCourse === ""
                      ? "text-muted-cream/80"
                      : "text-on-surface-maroon-deep"
                  } ${
                    errors.course
                      ? "border-warm-cream focus:border-warm-cream focus:shadow-[0_0_0_3px_rgba(246,235,221,0.28)]"
                      : "border-outline-gold/55 focus:border-gold focus:shadow-[0_0_0_3px_rgba(217,164,65,0.3)]"
                  }`}
                >
                  <option value="" disabled>
                    Choose a program
                  </option>
                  {courses.map((item) => (
                    <option key={item.id} value={item.optionValue}>
                      {item.optionLabel}
                    </option>
                  ))}
                  <option value="counseling">Not sure — help me choose</option>
                </select>
                <ChevronDownIcon className="h-5 w-5 absolute right-4 text-muted-cream pointer-events-none" />
              </div>
            </label>
            {errors.course && (
              <p
                id="cb-course-error"
                role="alert"
                className="font-body text-xs text-warm-cream"
              >
                {errors.course}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="callback-field btn-gold mt-1 w-full min-h-[50px] inline-flex items-center justify-center rounded-full bg-gold text-on-gold px-6 py-3 font-label text-sm font-semibold tracking-[0.2px] shadow-lg transition-[transform,opacity] duration-150 ease-out active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-outline-gold focus-visible:ring-offset-2 focus-visible:ring-offset-surface-maroon-container"
          >
            {submitLabel}
          </button>
        </form>
      )}
    </div>
  );
}

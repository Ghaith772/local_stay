"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { Textarea } from "@/components/Textarea";

type Fields = {
  name: string;
  email: string;
  topic: string;
  message: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const topics = [
  { value: "general", label: "استفسار عام" },
  { value: "listing", label: "عرض عقار" },
  { value: "verify", label: "توثيق السجل التجاري" },
  { value: "problem", label: "مشكلة في الموقع" },
];

const emptyFields: Fields = {
  name: "",
  email: "",
  topic: "general",
  message: "",
};

function validate(fields: Fields): Errors {
  const errors: Errors = {};
  if (fields.name.trim().length < 2) errors.name = "اكتب اسمك.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) errors.email = "اكتب بريداً إلكترونياً صحيحاً.";
  if (fields.message.trim().length < 10) errors.message = "اكتب رسالتك في عشرة أحرف على الأقل.";
  return errors;
}

/** نموذج رسالة: يتحقق من الحقول ثم يعرض الرسالة كتأكيد على الصفحة. */
export function ContactForm() {
  const [fields, setFields] = useState<Fields>(emptyFields);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<Fields | null>(null);

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(fields);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSent(fields);
  }

  if (sent) {
    const topic = topics.find((item) => item.value === sent.topic)?.label ?? sent.topic;
    return (
      <div className="message-success support-response" role="status">
        <p className="support-annotation">معاينة محلية</p>
        <h2 className="text-2xl">شكراً لك يا {sent.name.trim()}</h2>
        <p>هذه نسخة من رسالتك داخل الصفحة. لم تُرسل إلى أي جهة.</p>
        <dl className="flex w-full flex-col gap-3 text-sm leading-7">
          <div>
            <dt className="font-semibold text-olive">البريد</dt>
            <dd><bdi>{sent.email.trim()}</bdi></dd>
          </div>
          <div>
            <dt className="font-semibold text-olive">الموضوع</dt>
            <dd>{topic}</dd>
          </div>
          <div>
            <dt className="font-semibold text-olive">الرسالة</dt>
            <dd className="whitespace-pre-wrap">{sent.message.trim()}</dd>
          </div>
        </dl>
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            setSent(null);
            setFields(emptyFields);
          }}
        >
          اكتب رسالة أخرى
        </Button>
      </div>
    );
  }

  return (
    <form className="support-form" onSubmit={onSubmit} noValidate aria-describedby="contact-notice">
      <div className="contact-fields">
        <div className="support-field">
          <Input
            label="الاسم"
            name="name"
            autoComplete="name"
            required
            value={fields.name}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            onChange={(event) => update("name", event.target.value)}
          />
          {errors.name ? <p id="contact-name-error" className="field-error" role="alert">{errors.name}</p> : null}
        </div>

        <div className="support-field">
          <Input
            label="البريد الإلكتروني"
            name="email"
            type="email"
            dir="ltr"
            autoComplete="email"
            required
            value={fields.email}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            onChange={(event) => update("email", event.target.value)}
          />
          {errors.email ? <p id="contact-email-error" className="field-error" role="alert">{errors.email}</p> : null}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-topic" className="text-sm font-medium text-ink">
          الموضوع
        </label>
        <select
          id="contact-topic"
          name="topic"
          className="input"
          value={fields.topic}
          onChange={(event) => update("topic", event.target.value)}
        >
          {topics.map((topic) => (
            <option key={topic.value} value={topic.value}>
              {topic.label}
            </option>
          ))}
        </select>
      </div>

      <div className="support-field">
        <Textarea
          label="الرسالة"
          name="message"
          rows={5}
          required
          value={fields.message}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "contact-message-error contact-message-hint" : "contact-message-hint"}
          onChange={(event) => update("message", event.target.value)}
        />
        <p id="contact-message-hint" className="support-field-hint">١٠ أحرف على الأقل.</p>
        {errors.message ? <p id="contact-message-error" className="field-error" role="alert">{errors.message}</p> : null}
      </div>

      <Button type="submit">معاينة الرسالة</Button>
    </form>
  );
}

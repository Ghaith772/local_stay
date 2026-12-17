import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Container } from "@/components/Container";

export const metadata: Metadata = {
  title: "اتصل بنا",
  description: "جرّب نموذج التواصل المحلي في Local Stay وعاين رسالتك داخل الصفحة.",
};

export default function ContactPage() {
  return (
    <Container className="support-shell">
      <div className="support-contact">
        <header className="contact-intro support-heading">
          <h1>اتصل بنا</h1>
          <p>جرّب كتابة استفسار عن الإقامة أو وصف مشكلة واجهتك أثناء تصفّح الموقع.</p>
          <aside className="contact-notice" id="contact-notice" aria-label="طريقة عمل النموذج">
            <strong>نموذج تجريبي محلي</strong>
            <p>تظهر معاينة رسالتك داخل هذه الصفحة فقط. لا تُرسل إلى فريق Local Stay أو إلى أي بريد إلكتروني.</p>
          </aside>
        </header>
        <section className="contact-form-panel" aria-labelledby="contact-form-title">
          <h2 id="contact-form-title">اكتب رسالتك</h2>
          <ContactForm />
        </section>
      </div>
    </Container>
  );
}

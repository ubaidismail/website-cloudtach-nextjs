import QueryForm from "@/components/contact/queryForm";
import ContactContent from "@/components/contact/contactContent";

export default function ContactPage() {
  return (
    <section className="contact-page">
      <div className="contact-page-inner">
        <div className="contact-page-layout">
          <ContactContent />
          <QueryForm />
        </div>
      </div>
    </section>
  );
}

import PageShell from "@/components/PageShell";
import ContactForm from "@/components/ContactForm";

export const metadata = { title: "Contact" };

export default function Page() {
  return (
    <PageShell>
      <section className="section-pad bg-cream">
        <div className="container-site grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="eyebrow">Contact</p>
            <h1 className="headline">Start a conversation</h1>
            <p className="muted mt-5 text-lg">
              Share your contact information and our team will follow up to learn how we may be able to help.
            </p>
            <div className="mt-8 space-y-3">
              <p><b>Phone:</b> <a className="text-blue hover:underline" href="tel:+13477225622">(347) 722-5622</a></p>
              <p><b>Email:</b> <a className="text-blue hover:underline" href="mailto:info@msghomeservices11.com">info@msghomeservices11.com</a></p>
              <p><b>Address:</b> 88 E 161st St, Bronx, NY 10451</p>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </PageShell>
  );
}

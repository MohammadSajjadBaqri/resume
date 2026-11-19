import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";

const PrivacyPolicy = () => (
  <Layout>
    <section className="min-h-screen py-16">
      <article className="container mx-auto max-w-3xl px-4">
        <p className="mb-3 font-display text-sm text-primary">SITE INFORMATION</p>
        <h1 className="font-display text-3xl font-bold text-foreground md:text-4xl">Privacy Policy</h1>
        <p className="mt-4 text-sm text-muted-foreground">Last updated: November 15, 2026</p>

        <div className="mt-10 space-y-8 text-sm leading-7 text-muted-foreground">
          <section>
            <h2 className="mb-2 font-display text-lg font-semibold text-foreground">Browsing this website</h2>
            <p>
              By continuing to browse this website, you acknowledge this policy. Basic visitor analytics run automatically; there is no opt-in prompt or analytics settings control.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-lg font-semibold text-foreground">Information and analytics</h2>
            <p>
              Your IP address is sent to ipapi.co to estimate your geographic location. The website does not store raw IP addresses in its visitor analytics database. Analytics may include your country, visit date, and a temporary random session identifier. Depending on your geographic location, page paths, visit times, approximate time on pages, hyperlink clicks, button interactions, and form submissions may also be recorded; otherwise, only country-level visit totals are kept. Interaction labels and targets are limited, and free-form text entered into fields is not recorded. If location cannot be determined, an analytics event is not submitted.
            </p>
            <p className="mt-3">
              Analytics are not used to identify you by name. Information you choose to submit through the contact form is handled separately from visitor analytics.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-lg font-semibold text-foreground">Third-party services</h2>
            <p>
              Information may be transmitted to service providers that help operate this website, including ipapi.co for location estimation, Supabase and other hosting, authentication, database, and AI services, Google Forms for messages submitted through the contact form, and YouTube when a project video is played. These providers may process technical information, including IP addresses, under their own privacy policies and retention practices. The website does not control their independent processing.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-lg font-semibold text-foreground">Retention and deletion requests</h2>
            <p>
              Visitor analytics records are automatically deleted after 365 days. This period applies to the website's analytics records; third-party providers may retain technical logs under their own policies. To request deletion of data related to your visit, contact me through the <Link to="/contact" className="text-primary underline underline-offset-4">Contact Me page</Link>.
            </p>
          </section>
        </div>
      </article>
    </section>
  </Layout>
);

export default PrivacyPolicy;

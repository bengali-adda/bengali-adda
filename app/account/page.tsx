import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PageHead } from "@/components/PageHead";
import { auth0 } from "@/lib/auth0";

// Members-only page. Reading the session makes this the one dynamic route;
// every other page stays prerendered and public.
export const metadata: Metadata = {
  title: "My account",
  robots: { index: false, follow: false },
};

export default async function AccountPage() {
  const session = await auth0.getSession();
  if (!session) redirect("/auth/login?returnTo=/account");

  const { name, email } = session.user;

  return (
    <>
      <PageHead
        bn="আমার অ্যাকাউন্ট"
        en="My account"
        lead={`Welcome${name ? `, ${name}` : ""}. You are signed in to Bengali Adda.`}
      />

      <section className="section" aria-labelledby="details">
        <div className="container reading">
          <div className="card">
            <h2 id="details">Your details</h2>
            <ul className="contact-list">
              {name && <li><strong>Name</strong> {name}</li>}
              {email && <li><strong>Email</strong> {email}</li>}
            </ul>
            <div className="btn-row" style={{ marginTop: 24 }}>
              {/* /auth/logout is handled by the Auth0 proxy, so it needs a full page load. */}
              <a href="/auth/logout" className="btn btn--secondary">Log out</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

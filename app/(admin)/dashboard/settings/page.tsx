import { AvailabilityForm } from "@/components/dashboard/availability-form";
import { Suspense } from "react";
import {
  getAvailabilityForEdit,
  getCvForEdit,
} from "@/lib/admin/queries/settings";
import { PasswordForm } from "@/components/dashboard/password-form";
import { CvForm } from "@/components/dashboard/cv-form";
import { DeleteCv } from "@/components/dashboard/cv-delete";
import { removeCv } from "./actions";

export default function SettingsPage() {
  return (
    <>
      <header className="border-b border-border pb-8">
        <h1 className="text-title">Settings</h1>
        <p className="mt-2 text-muted-foreground">
          What visitors see about you, and how you sign in.
        </p>
      </header>

      <div className="divide-y divide-border">
        <section
          aria-labelledby="availability-title"
          className="grid gap-x-12 gap-y-6 py-10 lg:grid-cols-[16rem_minmax(0,1fr)]"
        >
          <div>
            <h2 id="availability-title" className="text-lg font-bold">
              Availability
            </h2>
            <p className="mt-1 text-sm text-pretty text-muted-foreground">
              When you&apos;re open to work, your message shows as a badge above
              the contact form and in the API panel&apos;s /me response.
            </p>
          </div>
          <Suspense
            fallback={
              <p role="status" className="text-muted-foreground">
                Loading availability…
              </p>
            }
          >
            <AvailabilitySection />
          </Suspense>
        </section>

        <section
          aria-labelledby="cv-title"
          className="grid gap-x-12 gap-y-6 py-10 lg:grid-cols-[16rem_minmax(0,1fr)]"
        >
          <div>
            <h2 id="cv-title" className="text-lg font-bold">
              CV
            </h2>
            <p className="mt-1 text-sm text-pretty text-muted-foreground">
              Anyone can open it, so leave out your home address, phone number
              and personal email.
            </p>
          </div>
          <Suspense
            fallback={
              <p role="status" className="text-muted-foreground">
                Loading CV…
              </p>
            }
          >
            <CvSection />
          </Suspense>
        </section>

        <section
          aria-labelledby="password-title"
          className="grid gap-x-12 gap-y-6 py-10 lg:grid-cols-[16rem_minmax(0,1fr)]"
        >
          <div>
            <h2 id="password-title" className="text-lg font-bold">
              Password
            </h2>
            <p className="mt-1 text-sm text-pretty text-muted-foreground">
              Changing it signs you out everywhere, this browser included.
              You&apos;ll sign in again with the new one.
            </p>
          </div>
          <PasswordForm />
        </section>
      </div>
    </>
  );
}

async function AvailabilitySection() {
  const availability = await getAvailabilityForEdit();
  return <AvailabilityForm availability={availability} />;
}

async function CvSection() {
  const cv = await getCvForEdit();
  return (
    <div className="grid gap-6">
      <CvForm cv={cv} />
      {cv ? <DeleteCv action={removeCv} /> : null}
    </div>
  );
}

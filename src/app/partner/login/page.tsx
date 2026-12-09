import { HeroPhoto } from '@/components/common/hero-photo';
import { Card, CardContent } from '@/components/ui/card';
import { EditForm } from '@/features/admin/components/edit-form';
import { TextField } from '@/features/admin/components/inputs';
import { signInPartner } from '@/features/partner/actions/session';
import { partnerText } from '@/features/partner/partner-text';

const text = partnerText.signIn;

function SignInFields() {
  return (
    <>
      <TextField
        label={text.email}
        type="email"
        name="email"
        required
        autoComplete="username"
      />
      <TextField
        label={text.password}
        type="password"
        name="password"
        required
        autoComplete="current-password"
      />
    </>
  );
}

export default function PartnerSignInPage() {
  return (
    <main className="min-h-svh p-(--frame-inset)">
      <div className="bg-ink relative isolate grid min-h-[calc(100svh-var(--frame-inset)*2)] place-items-center overflow-hidden rounded-3xl p-4">
        <HeroPhoto src="/photos/balaken.jpg" />
        <Card className="motion-safe:animate-rise w-full max-w-md">
          <CardContent>
            <h1 className="mb-5 text-3xl">{text.title}</h1>
            <EditForm action={signInPartner} submitLabel={text.submit}>
              <SignInFields />
            </EditForm>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

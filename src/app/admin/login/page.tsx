import { HeroPhoto } from '@/components/common/hero-photo';
import { Card, CardContent } from '@/components/ui/card';
import { signIn } from '@/features/admin/actions/session';
import { useAdminText } from '@/features/admin/admin-text';
import { EditForm } from '@/features/admin/components/edit-form';
import { TextField } from '@/features/admin/components/inputs';
import { PanelLocaleSwitcher } from '@/features/panel/components/panel-locale-switcher';

function SignInFields() {
  const adminText = useAdminText();

  return (
    <>
      <TextField
        label={adminText.signIn.email}
        type="email"
        name="email"
        required
        autoComplete="username"
      />
      <TextField
        label={adminText.signIn.password}
        type="password"
        name="password"
        required
        autoComplete="current-password"
      />
    </>
  );
}

export default function SignInPage() {
  const adminText = useAdminText();

  return (
    <main className="min-h-svh p-(--frame-inset)">
      <div className="bg-ink relative isolate grid min-h-[calc(100svh-var(--frame-inset)*2)] place-items-center overflow-hidden rounded-3xl p-4">
        <HeroPhoto src="/photos/balaken.jpg" />
        <Card className="motion-safe:animate-rise w-full max-w-md">
          <CardContent>
            <h1 className="mb-5 text-3xl">{adminText.signIn.title}</h1>
            <EditForm action={signIn} submitLabel={adminText.signIn.submit}>
              <SignInFields />
            </EditForm>
            <PanelLocaleSwitcher className="text-muted-foreground mt-3 justify-center" />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

import { HeroPhoto } from '@/components/common/hero-photo';
import { Card, CardContent } from '@/components/ui/card';
import { PanelLocaleSwitcher } from '@/features/panel/components/panel-locale-switcher';
import { EditForm } from '@/features/admin/components/edit-form';
import { TextField } from '@/features/admin/components/inputs';
import { readQrToken } from '@/features/partner/qr-token';
import { signInPartner } from '@/features/partner/actions/session';
import { usePartnerText } from '@/features/partner/partner-text';
import { getPartnerText } from '@/features/partner/partner-text.server';

function SignInFields({ code }: { code: string }) {
  const text = usePartnerText().signIn;

  return (
    <>
      <input type="hidden" name="code" value={code} />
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

export default async function PartnerSignInPage({
  searchParams,
}: PageProps<'/partner/login'>) {
  const text = (await getPartnerText()).signIn;
  const { code } = await searchParams;
  const startCode = typeof code === 'string' ? readQrToken(code) : '';

  return (
    <main className="min-h-svh p-(--frame-inset)">
      <div className="bg-ink relative isolate grid min-h-[calc(100svh-var(--frame-inset)*2)] place-items-center overflow-hidden rounded-3xl p-4">
        <HeroPhoto src="/photos/balaken.jpg" />
        <Card className="motion-safe:animate-rise w-full max-w-md">
          <CardContent>
            <h1 className="mb-5 text-3xl">{text.title}</h1>
            <EditForm action={signInPartner} submitLabel={text.submit}>
              <SignInFields code={startCode} />
            </EditForm>
            <PanelLocaleSwitcher className="text-muted-foreground mt-3 justify-center" />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

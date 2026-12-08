import { signIn } from '@/features/admin/actions/session';
import { EditForm } from '@/features/admin/components/edit-form';
import { TextField } from '@/features/admin/components/inputs';

export default function SignInPage() {
  return (
    <main className="wrap max-w-md pt-16">
      <h1 className="mb-5 text-3xl">Admin panelə giriş</h1>
      <EditForm action={signIn} submitLabel="Daxil ol">
        <TextField
          label="E-poçt"
          type="email"
          name="email"
          required
          autoComplete="username"
        />
        <TextField
          label="Parol"
          type="password"
          name="password"
          required
          autoComplete="current-password"
        />
      </EditForm>
    </main>
  );
}

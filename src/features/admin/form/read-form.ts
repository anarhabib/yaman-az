export function readText(form: FormData, name: string): string {
  return String(form.get(name) ?? '').trim();
}

export function readList(form: FormData, name: string): string[] {
  return form.getAll(name).map((value) => String(value).trim());
}

export function readLines(form: FormData, name: string): string[] {
  return readText(form, name)
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

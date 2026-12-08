const messages: Record<string, string> = {
  '23505': 'Bu ünvan (slug) artıq istifadə olunub.',
  '23503': 'Bu yazıya bağlı məlumat var, silmək olmur.',
  '23514': 'Daxil edilən dəyərlərdən biri qaydaya uyğun deyil.',
  '42501': 'Bu əməliyyat üçün icazəniz yoxdur.',
};

export function describeDbError(error: { code?: string; message: string }) {
  return messages[error.code ?? ''] ?? `Yadda saxlanmadı: ${error.message}`;
}

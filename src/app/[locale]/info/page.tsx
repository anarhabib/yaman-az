import { getTranslations } from 'next-intl/server';

const questions = ['booking', 'pay', 'visa'] as const;

export default async function InfoPage() {
  const translate = await getTranslations('info');

  return (
    <div className="wrap max-w-3xl pt-8">
      <h1 className="mb-5 text-4xl">{translate('title')}</h1>
      {questions.map((question) => (
        <details key={question} className="border-line border-b">
          <summary className="min-h-14 cursor-pointer content-center font-semibold">
            {translate(`${question}Q`)}
          </summary>
          <p className="text-muted pb-4">{translate(`${question}A`)}</p>
        </details>
      ))}
    </div>
  );
}

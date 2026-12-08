import { Labelled } from '@/components/ui/labelled';
import { getCountryName } from '@/utils/country-name';

type CountryFieldProps = { value?: string; countries: { code: string }[] };

export function CountryField({ value, countries }: CountryFieldProps) {
  return (
    <Labelled label="Ölkə">
      <select name="countryCode" defaultValue={value ?? 'AZ'} className="field">
        {countries.map(({ code }) => (
          <option key={code} value={code}>
            {getCountryName(code, 'az')}
          </option>
        ))}
      </select>
    </Labelled>
  );
}

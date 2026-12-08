import { TextField } from '@/features/admin/components/inputs';

type HotelFieldsProps = { name?: string; stars?: number };

export function HotelFields({ name, stars }: HotelFieldsProps) {
  return (
    <>
      <TextField
        label="Otelin adı"
        name="hotelName"
        required
        defaultValue={name}
      />
      <TextField
        label="Ulduz (1-5)"
        name="hotelStars"
        type="number"
        min="1"
        max="5"
        required
        defaultValue={stars ?? 4}
      />
    </>
  );
}

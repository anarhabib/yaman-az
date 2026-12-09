import { useAdminText } from '@/features/admin/admin-text';
import { TextField } from '@/features/admin/components/inputs';

type HotelFieldsProps = { name?: string; stars?: number };

export function HotelFields({ name, stars }: HotelFieldsProps) {
  const adminText = useAdminText();

  return (
    <>
      <TextField
        label={adminText.tour.hotelName}
        name="hotelName"
        required
        defaultValue={name}
      />
      <TextField
        label={adminText.tour.hotelStars}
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

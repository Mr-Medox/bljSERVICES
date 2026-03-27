import ReservationsSection from "@/components/admin/dashboard/ReservationsSection";
import { Reservation } from "@/lib/types/admin";

interface ReservationsListProps {
  reservations: Reservation[];
}

export default function ReservationsList({ reservations }: ReservationsListProps) {
  return <ReservationsSection reservations={reservations} />;
}

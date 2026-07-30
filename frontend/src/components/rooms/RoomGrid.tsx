import { RoomCard } from './RoomCard';
import type { RoomContent } from '@/content/rooms';

export function RoomGrid({ rooms }: { rooms: RoomContent[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {rooms.map((room, index) => (
        <RoomCard key={room.slug} room={room} priority={index < 2} />
      ))}
    </div>
  );
}

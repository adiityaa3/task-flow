import type { UserPresence } from "../../types/types";

interface Props {
  users: UserPresence[];
}

export default function PresenceBar({ users }: Props) {
  return (
    <div className="flex items-center gap-3 px-4 py-2 bg-white shadow-sm border-b sticky top-0 z-30">
      <div className="flex -space-x-2">
        {users.map((u) => (
          <div
            key={u.id}
            className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs border-2 border-white"
            style={{ backgroundColor: u.color }}
          >
            {u.name}
          </div>
        ))}
      </div>

      <span className="text-sm text-gray-600">
        {users.length} people viewing this board
      </span>
    </div>
  );
}
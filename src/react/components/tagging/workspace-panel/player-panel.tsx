import { UserRound } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/hooks";
import {
  addPlayer,
  removePlayer,
  updatePlayer,
} from "@/store/slices/players.slice";
import Panel from "./_panel";

export default function PlayerPanel() {
  const dispatch = useAppDispatch();
  const players = useAppSelector((state) => state.players.items);

  return (
    <Panel
      items={players}
      onAdd={(value) => dispatch(addPlayer(value))}
      onEdit={(itemId, newLabel) =>
        dispatch(updatePlayer({ id: itemId, label: newLabel }))
      }
      icon={<UserRound />}
      contextActions={[
        {
          label: "Edit",
          type: "edit",
          onClick: () => {},
        },
        {
          label: "Delete",
          onClick: (item) => dispatch(removePlayer(item.id)),
          variant: "destructive",
        },
      ]}
    />
  );
}

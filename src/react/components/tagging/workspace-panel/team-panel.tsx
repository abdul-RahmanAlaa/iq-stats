import { ShieldBan } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/hooks";
import { addTeam, removeTeam, updateTeam } from "@/store/slices/teams.slice";
import Panel from "./_panel";

export default function TeamPanel() {
  const dispatch = useAppDispatch();
  const teams = useAppSelector((state) => state.teams.items);

  return (
    <Panel
      items={teams}
      onAdd={(value) => dispatch(addTeam(value))}
      onEdit={(itemId, newLabel) =>
        dispatch(updateTeam({ id: itemId, label: newLabel }))
      }
      icon={<ShieldBan />}
      contextActions={[
        {
          label: "Edit",
          type: "edit",
          onClick: () => {},
        },
        {
          label: "Delete",
          onClick: (item) => dispatch(removeTeam(item.id)),
          variant: "destructive",
        },
      ]}
    />
  );
}

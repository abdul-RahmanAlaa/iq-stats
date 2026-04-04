import { MessageSquareText } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/hooks";
import {
  addComment,
  removeComment,
  updateComment,
} from "@/store/slices/comments.slice";
import Panel from "./_panel";

export default function CommentPanel() {
  const dispatch = useAppDispatch();
  const comments = useAppSelector((state) => state.comments.items);

  return (
    <Panel
      items={comments}
      icon={<MessageSquareText />}
      onAdd={(value) => dispatch(addComment(value))}
      onEdit={(itemId, newLabel) =>
        dispatch(updateComment({ id: itemId, label: newLabel }))
      }
      contextActions={[
        {
          label: "Edit",
          type: "edit",
          onClick: () => {},
        },
        {
          label: "Delete",
          onClick: (item) => dispatch(removeComment(item.id)),
          variant: "destructive",
        },
      ]}
    />
  );
}

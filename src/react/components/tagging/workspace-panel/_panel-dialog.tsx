import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import type { PanelItem } from "@/types";
import { useState } from "react";

type PanelDialogProps = {
  open: boolean;
  editingItem: PanelItem | null;
  onOpenChange: (open: boolean) => void;
  onSave: (value: string) => void;
};

export default function PanelDialog({
  open,
  editingItem,
  onOpenChange,
  onSave,
}: PanelDialogProps) {
  const [value, setValue] = useState(editingItem?.label ?? "");

  const handleSave = () => {
    if (!value.trim()) return;
    onSave(value.trim());
    setValue("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {editingItem ? "Edit Name" : "Add New Item"}
          </DialogTitle>
        </DialogHeader>
        <DialogDescription className="hidden"></DialogDescription>
        <div className="space-y-3">
          <Input
            autoFocus
            placeholder={editingItem ? "Enter new label..." : "Enter label..."}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSave()}
          />
          <div className="flex gap-2">
            <Button onClick={handleSave} className="flex-1" size="sm">
              {editingItem ? "Save" : "Add"}
            </Button>
            <Button
              onClick={() => onOpenChange(false)}
              variant="outline"
              className="flex-1"
              size="sm"
            >
              Cancel
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

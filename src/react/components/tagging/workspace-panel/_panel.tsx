import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import { filterByLabel, sortByLabel, type SortValue } from "@/utils";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Filter, Grid2X2, List, Plus } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import PanelDialog from "./_panel-dialog";
import type { PanelItem } from "@/types";
import { cn } from "@/lib/utils";
import { useState } from "react";

type ContextAction = {
  label: string;
  onClick: (item: PanelItem) => void;
  variant?: "default" | "destructive";
  type?: "edit";
};

type PanelProps = {
  items: PanelItem[];
  icon: React.ReactNode;
  onAdd?: (value: string) => void;
  onEdit?: (itemId: string, newLabel: string) => void;
  contextActions?: ContextAction[];
};

export default function Panel({
  items,
  onAdd,
  icon,
  contextActions,
  onEdit,
}: PanelProps) {
  const [viewMode, setViewMode] = useState<"grid" | "flex">("flex");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortValue>("az");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<PanelItem | null>(null);

  const handleOpenAdd = () => {
    setEditingItem(null);
    setDialogOpen(true);
  };

  const handleEditStart = (item: PanelItem) => {
    setEditingItem(item);
    setDialogOpen(true);
  };

  const handleSave = (value: string) => {
    if (editingItem) {
      onEdit?.(editingItem.id, value);
    } else {
      onAdd?.(value);
    }
    setDialogOpen(false);
    setEditingItem(null);
  };

  const results = sortByLabel(filterByLabel(items, search), sort);

  return (
    <div>
      <div className="flex w-full items-center justify-between gap-2 border-b border-neutral-700 p-2">
        <div className="flex items-center gap-2">
          {onAdd && (
            <Button size="icon" onClick={handleOpenAdd}>
              <Plus />
            </Button>
          )}

          <Input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button size="icon">
                <Filter />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-fit" align="end">
              <DropdownMenuItem onClick={() => setSort("az")}>
                A → Z
              </DropdownMenuItem>

              <DropdownMenuItem onClick={() => setSort("za")}>
                Z → A
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Separator className="bg-neutral-700" orientation="vertical" />

          <Button
            size="icon"
            variant="outline"
            onClick={() => setViewMode("grid")}
            className={
              viewMode === "grid"
                ? "bg-neutral-50! text-neutral-950 hover:text-neutral-500"
                : ""
            }
          >
            <Grid2X2 />
          </Button>

          <Button
            size="icon"
            variant="outline"
            onClick={() => setViewMode("flex")}
            className={
              viewMode === "flex"
                ? "bg-neutral-50! text-neutral-950 hover:text-neutral-500"
                : ""
            }
          >
            <List />
          </Button>
        </div>
      </div>

      <div
        className={cn(
          viewMode === "grid" ? "grid grid-cols-2" : "flex flex-wrap",
          "gap-2 p-2",
        )}
      >
        {results.map((item) => (
          <ContextMenu key={item.id}>
            <ContextMenuTrigger asChild>
              <Card
                size="sm"
                className={cn(
                  viewMode === "grid" ? "w-full" : "w-fit min-w-60",
                  "cursor-context-menu border",
                )}
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="size-8">{icon}</span>

                    {item.label}
                  </CardTitle>
                </CardHeader>
              </Card>
            </ContextMenuTrigger>

            {!!contextActions?.length && (
              <ContextMenuContent>
                {contextActions.map((action) => (
                  <ContextMenuItem
                    key={action.label}
                    onClick={() =>
                      action.type === "edit"
                        ? handleEditStart(item)
                        : action.onClick(item)
                    }
                    className={
                      action.variant === "destructive" ? "text-red-500" : ""
                    }
                  >
                    {action.label}
                  </ContextMenuItem>
                ))}
              </ContextMenuContent>
            )}
          </ContextMenu>
        ))}
      </div>

      <PanelDialog
        key={editingItem?.id ?? "add"}
        open={dialogOpen}
        editingItem={editingItem}
        onOpenChange={setDialogOpen}
        onSave={handleSave}
      />
    </div>
  );
}

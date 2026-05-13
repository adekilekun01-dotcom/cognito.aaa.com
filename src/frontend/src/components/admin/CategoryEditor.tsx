import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  useAdminAllCategories,
  useAdminDeleteCategory,
  useAdminUpsertCategory,
} from "@/hooks/use-backend";
import type { CategoryId, CategoryPublic } from "@/types";
import { formatCredits } from "@/types";
import { Edit2, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface CategoryFormState {
  name: string;
  description: string;
  rewardRate: string;
  icon: string;
  displayOrder: string;
  isActive: boolean;
}

const EMPTY_FORM: CategoryFormState = {
  name: "",
  description: "",
  rewardRate: "10",
  icon: "📊",
  displayOrder: "1",
  isActive: true,
};

function validateForm(form: CategoryFormState): string | null {
  if (!form.name.trim()) return "Name is required.";
  if (!form.description.trim()) return "Description is required.";
  const rate = Number(form.rewardRate);
  if (Number.isNaN(rate) || rate < 0)
    return "Reward rate must be a non-negative number.";
  const order = Number(form.displayOrder);
  if (Number.isNaN(order) || order < 1)
    return "Display order must be at least 1.";
  return null;
}

export function CategoryEditor() {
  const { data: categories = [], isLoading } = useAdminAllCategories();
  const upsert = useAdminUpsertCategory();
  const deleteCat = useAdminDeleteCategory();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<CategoryId | null>(null);
  const [form, setForm] = useState<CategoryFormState>(EMPTY_FORM);
  const [formError, setFormError] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<CategoryPublic | null>(null);

  function openCreate() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormError(null);
    setDialogOpen(true);
  }

  function openEdit(cat: CategoryPublic) {
    setEditingId(cat.id);
    setForm({
      name: cat.name,
      description: cat.description,
      rewardRate: String(Number(cat.rewardRate)),
      icon: cat.icon,
      displayOrder: String(Number(cat.displayOrder)),
      isActive: cat.isActive,
    });
    setFormError(null);
    setDialogOpen(true);
  }

  function handleSave() {
    const err = validateForm(form);
    if (err) {
      setFormError(err);
      return;
    }
    upsert.mutate(
      {
        id: editingId !== null ? editingId : undefined,
        name: form.name.trim(),
        description: form.description.trim(),
        rewardRate: BigInt(Math.round(Number(form.rewardRate))),
        icon: form.icon.trim(),
        displayOrder: BigInt(Math.round(Number(form.displayOrder))),
        isActive: form.isActive,
      },
      {
        onSuccess: () => {
          toast.success(editingId ? "Category updated." : "Category created.");
          setDialogOpen(false);
        },
        onError: () => toast.error("Failed to save category."),
      },
    );
  }

  function handleDelete() {
    if (!deleteTarget) return;
    deleteCat.mutate(deleteTarget.id, {
      onSuccess: () => {
        toast.success(`"${deleteTarget.name}" deleted.`);
        setDeleteTarget(null);
      },
      onError: () => toast.error("Failed to delete category."),
    });
  }

  return (
    <div className="space-y-4" data-ocid="admin.cms.categories.section">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display font-semibold text-foreground">
            Contribution Categories
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Manage data categories users can contribute to.
          </p>
        </div>
        <Button
          size="sm"
          onClick={openCreate}
          className="gap-2 bg-accent text-accent-foreground hover:opacity-90"
          data-ocid="admin.cms.categories.add_button"
        >
          <Plus size={14} />
          Add Category
        </Button>
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden shadow-subtle">
        {isLoading ? (
          <div className="p-4 space-y-3">
            {Array.from({ length: 3 }, (_, i) => i).map((i) => (
              <Skeleton key={i} className="h-14" />
            ))}
          </div>
        ) : categories.length === 0 ? (
          <div
            className="p-10 text-center text-muted-foreground text-sm"
            data-ocid="admin.cms.categories.empty_state"
          >
            No categories yet. Click "Add Category" to create the first one.
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/20">
                <th className="text-left px-4 py-3 text-xs uppercase tracking-wider text-muted-foreground font-medium">
                  Icon
                </th>
                <th className="text-left px-4 py-3 text-xs uppercase tracking-wider text-muted-foreground font-medium">
                  Name
                </th>
                <th className="text-left px-4 py-3 text-xs uppercase tracking-wider text-muted-foreground font-medium hidden md:table-cell">
                  Description
                </th>
                <th className="text-right px-4 py-3 text-xs uppercase tracking-wider text-muted-foreground font-medium">
                  Rate
                </th>
                <th className="text-center px-4 py-3 text-xs uppercase tracking-wider text-muted-foreground font-medium">
                  Order
                </th>
                <th className="text-center px-4 py-3 text-xs uppercase tracking-wider text-muted-foreground font-medium">
                  Status
                </th>
                <th className="text-right px-4 py-3 text-xs uppercase tracking-wider text-muted-foreground font-medium">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {categories.map((cat, idx) => (
                <tr
                  key={cat.id}
                  className="hover:bg-muted/10 transition-colors"
                  data-ocid={`admin.cms.categories.item.${idx + 1}`}
                >
                  <td className="px-4 py-3 text-lg">{cat.icon}</td>
                  <td className="px-4 py-3 font-medium text-foreground">
                    {cat.name}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground hidden md:table-cell max-w-xs truncate">
                    {cat.description}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-secondary">
                    {formatCredits(cat.rewardRate)} cr
                  </td>
                  <td className="px-4 py-3 text-center text-muted-foreground">
                    {String(cat.displayOrder)}
                  </td>
                  <td className="px-4 py-3 text-center">
                    {cat.isActive ? (
                      <Badge className="bg-secondary/10 text-secondary border-secondary/30 text-xs">
                        Active
                      </Badge>
                    ) : (
                      <Badge
                        variant="outline"
                        className="text-muted-foreground text-xs"
                      >
                        Inactive
                      </Badge>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => openEdit(cat)}
                        className="h-7 w-7 p-0 text-muted-foreground hover:text-foreground"
                        data-ocid={`admin.cms.categories.edit_button.${idx + 1}`}
                      >
                        <Edit2 size={13} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setDeleteTarget(cat)}
                        className="h-7 w-7 p-0 text-muted-foreground hover:text-destructive"
                        data-ocid={`admin.cms.categories.delete_button.${idx + 1}`}
                      >
                        <Trash2 size={13} />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Add/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent
          className="bg-card border-border max-w-md"
          data-ocid="admin.cms.categories.dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display">
              {editingId ? "Edit Category" : "New Category"}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-2">
            {formError && (
              <p
                className="text-xs text-destructive bg-destructive/10 rounded-lg px-3 py-2"
                data-ocid="admin.cms.categories.field_error"
              >
                {formError}
              </p>
            )}

            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1.5 col-span-2">
                <Label htmlFor="cat-name" className="text-xs">
                  Name *
                </Label>
                <Input
                  id="cat-name"
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
                  placeholder="e.g. Sleep Patterns"
                  className="bg-background border-input"
                  data-ocid="admin.cms.categories.name.input"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="cat-icon" className="text-xs">
                  Icon
                </Label>
                <Input
                  id="cat-icon"
                  value={form.icon}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, icon: e.target.value }))
                  }
                  placeholder="😴"
                  className="bg-background border-input text-center text-lg"
                  data-ocid="admin.cms.categories.icon.input"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="cat-desc" className="text-xs">
                Description *
              </Label>
              <Textarea
                id="cat-desc"
                value={form.description}
                onChange={(e) =>
                  setForm((f) => ({ ...f, description: e.target.value }))
                }
                placeholder="What kind of data users contribute in this category..."
                rows={3}
                className="bg-background border-input resize-none"
                data-ocid="admin.cms.categories.description.textarea"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="cat-rate" className="text-xs">
                  Reward Rate (credits) *
                </Label>
                <Input
                  id="cat-rate"
                  type="number"
                  min="0"
                  value={form.rewardRate}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, rewardRate: e.target.value }))
                  }
                  className="bg-background border-input"
                  data-ocid="admin.cms.categories.reward_rate.input"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="cat-order" className="text-xs">
                  Display Order *
                </Label>
                <Input
                  id="cat-order"
                  type="number"
                  min="1"
                  value={form.displayOrder}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, displayOrder: e.target.value }))
                  }
                  className="bg-background border-input"
                  data-ocid="admin.cms.categories.display_order.input"
                />
              </div>
            </div>

            <div className="flex items-center justify-between bg-muted/20 rounded-lg px-3 py-2.5">
              <div>
                <p className="text-sm font-medium text-foreground">Active</p>
                <p className="text-xs text-muted-foreground">
                  Visible to contributors
                </p>
              </div>
              <Switch
                checked={form.isActive}
                onCheckedChange={(v) => setForm((f) => ({ ...f, isActive: v }))}
                data-ocid="admin.cms.categories.active.switch"
              />
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setDialogOpen(false)}
              data-ocid="admin.cms.categories.cancel_button"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              disabled={upsert.isPending}
              className="bg-accent text-accent-foreground hover:opacity-90"
              data-ocid="admin.cms.categories.submit_button"
            >
              {upsert.isPending
                ? "Saving…"
                : editingId
                  ? "Save Changes"
                  : "Create Category"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirm Dialog */}
      <Dialog
        open={!!deleteTarget}
        onOpenChange={(o) => !o && setDeleteTarget(null)}
      >
        <DialogContent
          className="bg-card border-border max-w-sm"
          data-ocid="admin.cms.categories.delete.dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display text-destructive">
              Delete Category
            </DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Are you sure you want to delete{" "}
            <span className="font-semibold text-foreground">
              {deleteTarget?.name}
            </span>
            ? This action cannot be undone.
          </p>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setDeleteTarget(null)}
              data-ocid="admin.cms.categories.delete.cancel_button"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={deleteCat.isPending}
              data-ocid="admin.cms.categories.delete.confirm_button"
            >
              {deleteCat.isPending ? "Deleting…" : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

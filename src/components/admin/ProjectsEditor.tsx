import { Plus, Save, Trash2 } from "lucide-react";
import { useState } from "react";
import type { ProjectItem } from "@/lib/portfolio";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

const EMPTY_PROJECT: ProjectItem = {
  title: "",
  kind: { en: "Cloud project", de: "Cloud-Projekt" },
  text: { en: "", de: "" },
  tags: [],
  inProgress: true,
  link: "",
};

export function ProjectsEditor({
  initial,
  onSave,
}: {
  initial: ProjectItem[];
  onSave: (data: ProjectItem[]) => Promise<void>;
}) {
  const [items, setItems] = useState<ProjectItem[]>(initial);
  const [saving, setSaving] = useState(false);

  function updateItem(idx: number, patch: Partial<ProjectItem>) {
    setItems((prev) => prev.map((it, i) => (i === idx ? { ...it, ...patch } : it)));
  }

  function addProject() {
    setItems((prev) => [{ ...EMPTY_PROJECT, title: "New Project" }, ...prev]);
  }

  function deleteProject(idx: number) {
    setItems((prev) => prev.filter((_, i) => i !== idx));
  }

  async function handleSave() {
    setSaving(true);
    try {
      const cleaned = items
        .filter((p) => p.title.trim().length > 0)
        .map((p) => {
          const base: ProjectItem = {
            title: p.title.trim(),
            kind: { en: p.kind.en.trim(), de: p.kind.de.trim() || p.kind.en.trim() },
            text: { en: p.text.en.trim(), de: p.text.de.trim() || p.text.en.trim() },
            tags: p.tags.map((t) => t.trim()).filter(Boolean),
          };
          if (p.inProgress) base.inProgress = true;
          if (p.link?.trim()) base.link = p.link.trim();
          return base;
        });
      await onSave(cleaned);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button type="button" variant="outline" onClick={addProject}>
          <Plus className="mr-2 h-4 w-4" /> Add project
        </Button>
        <Button type="button" onClick={handleSave} disabled={saving}>
          <Save className="mr-2 h-4 w-4" /> {saving ? "Saving..." : "Save projects"}
        </Button>
      </div>

      {items.map((p, idx) => (
        <div key={idx} className="space-y-4 rounded-xl border border-border bg-card p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-semibold">{p.title || "Untitled project"}</h3>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 text-xs text-muted-foreground">
                <Switch
                  checked={Boolean(p.inProgress)}
                  onCheckedChange={(checked) => updateItem(idx, { inProgress: checked })}
                />
                {p.inProgress ? "In progress" : "Completed"}
              </label>
              <Button type="button" variant="ghost" size="sm" onClick={() => deleteProject(idx)} className="text-destructive hover:text-destructive">
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <Label>Project title</Label>
              <Input value={p.title} onChange={(e) => updateItem(idx, { title: e.target.value })} />
            </div>
            <div className="space-y-1">
              <Label>GitHub / Website URL</Label>
              <Input type="url" value={p.link ?? ""} onChange={(e) => updateItem(idx, { link: e.target.value })} placeholder="https://github.com/..." />
            </div>
            <div className="space-y-1">
              <Label>Category (English)</Label>
              <Input value={p.kind.en} onChange={(e) => updateItem(idx, { kind: { ...p.kind, en: e.target.value } })} />
            </div>
            <div className="space-y-1">
              <Label>Category (German)</Label>
              <Input value={p.kind.de} onChange={(e) => updateItem(idx, { kind: { ...p.kind, de: e.target.value } })} />
            </div>
            <div className="space-y-1">
              <Label>Description (English)</Label>
              <Textarea rows={2} value={p.text.en} onChange={(e) => updateItem(idx, { text: { ...p.text, en: e.target.value } })} />
            </div>
            <div className="space-y-1">
              <Label>Description (German)</Label>
              <Textarea rows={2} value={p.text.de} onChange={(e) => updateItem(idx, { text: { ...p.text, de: e.target.value } })} />
            </div>
            <div className="space-y-1 sm:col-span-2">
              <Label>Tags (comma separated)</Label>
              <Input
                value={p.tags.join(", ")}
                onChange={(e) => updateItem(idx, { tags: e.target.value.split(",").map((s) => s.trim()) })}
                placeholder="AWS, Terraform, Docker"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
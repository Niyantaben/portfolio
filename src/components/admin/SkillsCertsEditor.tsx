import { Plus, Save, Trash2 } from "lucide-react";
import { useState } from "react";
import type { CertificationItem, SkillGroup } from "@/lib/portfolio";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export function SkillsEditor({
  initial,
  onSave,
}: {
  initial: SkillGroup[];
  onSave: (data: SkillGroup[]) => Promise<void>;
}) {
  const [groups, setGroups] = useState<SkillGroup[]>(initial);
  const [saving, setSaving] = useState(false);

  function update(idx: number, patch: Partial<SkillGroup>) {
    setGroups((prev) => prev.map((g, i) => (i === idx ? { ...g, ...patch } : g)));
  }

  async function handleSave() {
    setSaving(true);
    try {
      const cleaned = groups
        .filter((g) => g.group.en.trim())
        .map((g) => ({
          group: { en: g.group.en.trim(), de: g.group.de.trim() || g.group.en.trim() },
          items: g.items.map((s) => s.trim()).filter(Boolean),
        }));
      await onSave(cleaned);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={() => setGroups((prev) => [...prev, { group: { en: "New Category", de: "Neue Kategorie" }, items: [] }])}
        >
          <Plus className="mr-2 h-4 w-4" /> Add skill group
        </Button>
        <Button type="button" onClick={handleSave} disabled={saving}>
          <Save className="mr-2 h-4 w-4" /> {saving ? "Saving..." : "Save skills"}
        </Button>
      </div>

      {groups.map((g, idx) => (
        <div key={idx} className="space-y-3 rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-mono text-sm text-primary">{g.group.en || "Skill group"}</h3>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setGroups((prev) => prev.filter((_, i) => i !== idx))}
              className="text-destructive hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <Label>Group name (English)</Label>
              <Input value={g.group.en} onChange={(e) => update(idx, { group: { ...g.group, en: e.target.value } })} />
            </div>
            <div className="space-y-1">
              <Label>Group name (German)</Label>
              <Input value={g.group.de} onChange={(e) => update(idx, { group: { ...g.group, de: e.target.value } })} />
            </div>
            <div className="space-y-1 sm:col-span-2">
              <Label>Skills (comma separated)</Label>
              <Input
                value={g.items.join(", ")}
                onChange={(e) => update(idx, { items: e.target.value.split(",").map((s) => s.trim()) })}
                placeholder="AWS, Azure, Terraform"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function CertificationsEditor({
  initial,
  onSave,
}: {
  initial: CertificationItem[];
  onSave: (data: CertificationItem[]) => Promise<void>;
}) {
  const [items, setItems] = useState<CertificationItem[]>(initial);
  const [saving, setSaving] = useState(false);

  function update(idx: number, patch: Partial<CertificationItem>) {
    setItems((prev) => prev.map((c, i) => (i === idx ? { ...c, ...patch } : c)));
  }

  async function handleSave() {
    setSaving(true);
    try {
      const cleaned = items
        .filter((c) => c.name.en.trim())
        .map((c) => ({
          name: { en: c.name.en.trim(), de: c.name.de.trim() || c.name.en.trim() },
          issuer: c.issuer.trim(),
          done: c.done,
        }));
      await onSave(cleaned);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={() => setItems((prev) => [{ name: { en: "New Certification", de: "Neues Zertifikat" }, issuer: "", done: false }, ...prev])}
        >
          <Plus className="mr-2 h-4 w-4" /> Add certification
        </Button>
        <Button type="button" onClick={handleSave} disabled={saving}>
          <Save className="mr-2 h-4 w-4" /> {saving ? "Saving..." : "Save certifications"}
        </Button>
      </div>

      {items.map((c, idx) => (
        <div key={idx} className="space-y-3 rounded-xl border border-border bg-card p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-semibold">{c.name.en || "Untitled"}</h3>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 text-xs text-muted-foreground">
                <Switch checked={!c.done} onCheckedChange={(inProg) => update(idx, { done: !inProg })} />
                {c.done ? "Completed" : "In progress"}
              </label>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setItems((prev) => prev.filter((_, i) => i !== idx))}
                className="text-destructive hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="space-y-1">
              <Label>Name (English)</Label>
              <Input value={c.name.en} onChange={(e) => update(idx, { name: { ...c.name, en: e.target.value } })} />
            </div>
            <div className="space-y-1">
              <Label>Name (German)</Label>
              <Input value={c.name.de} onChange={(e) => update(idx, { name: { ...c.name, de: e.target.value } })} />
            </div>
            <div className="space-y-1">
              <Label>Issuer</Label>
              <Input value={c.issuer} onChange={(e) => update(idx, { issuer: e.target.value })} placeholder="AWS / DCI / Cisco" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
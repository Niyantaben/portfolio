import { Plus, Save, Trash2 } from "lucide-react";
import { useState } from "react";
import type { TimelineItem } from "@/data/profile";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function TimelineEditor({
  label,
  initial,
  onSave,
}: {
  label: string;
  initial: TimelineItem[];
  onSave: (data: TimelineItem[]) => Promise<void>;
}) {
  const [items, setItems] = useState<TimelineItem[]>(initial);
  const [saving, setSaving] = useState(false);

  function update(idx: number, patch: Partial<TimelineItem>) {
    setItems((prev) => prev.map((it, i) => (i === idx ? { ...it, ...patch } : it)));
  }

  function addItem() {
    setItems((prev) => [
      {
        title: { en: `New ${label}`, de: `Neu` },
        org: "",
        period: { en: "2026 – Present", de: "2026 – Heute" },
        points: [{ en: "", de: "" }],
      },
      ...prev,
    ]);
  }

  function updatePoint(idx: number, pIdx: number, lang: "en" | "de", val: string) {
    const item = items[idx];
    if (!item) return;
    const nextPoints = item.points.map((pt, j) => (j === pIdx ? { ...pt, [lang]: val } : pt));
    update(idx, { points: nextPoints });
  }

  async function handleSave() {
    setSaving(true);
    try {
      const cleaned = items
        .filter((it) => it.title.en.trim())
        .map((it) => ({
          title: { en: it.title.en.trim(), de: it.title.de.trim() || it.title.en.trim() },
          org: it.org.trim(),
          period: { en: it.period.en.trim(), de: it.period.de.trim() || it.period.en.trim() },
          points: it.points
            .filter((pt) => pt.en.trim() || pt.de.trim())
            .map((pt) => ({ en: pt.en.trim(), de: pt.de.trim() || pt.en.trim() })),
        }));
      await onSave(cleaned);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button type="button" variant="outline" onClick={addItem}>
          <Plus className="mr-2 h-4 w-4" /> Add {label.toLowerCase()}
        </Button>
        <Button type="button" onClick={handleSave} disabled={saving}>
          <Save className="mr-2 h-4 w-4" /> {saving ? "Saving..." : `Save ${label.toLowerCase()}`}
        </Button>
      </div>

      {items.map((item, idx) => (
        <div key={idx} className="space-y-4 rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-semibold">{item.title.en || "Untitled"}</h3>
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
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <Label>Title (English)</Label>
              <Input value={item.title.en} onChange={(e) => update(idx, { title: { ...item.title, en: e.target.value } })} />
            </div>
            <div className="space-y-1">
              <Label>Title (German)</Label>
              <Input value={item.title.de} onChange={(e) => update(idx, { title: { ...item.title, de: e.target.value } })} />
            </div>
            <div className="space-y-1 sm:col-span-2">
              <Label>Organization / Institution</Label>
              <Input value={item.org} onChange={(e) => update(idx, { org: e.target.value })} />
            </div>
            <div className="space-y-1">
              <Label>Period (English)</Label>
              <Input value={item.period.en} onChange={(e) => update(idx, { period: { ...item.period, en: e.target.value } })} />
            </div>
            <div className="space-y-1">
              <Label>Period (German)</Label>
              <Input value={item.period.de} onChange={(e) => update(idx, { period: { ...item.period, de: e.target.value } })} />
            </div>
          </div>

          <div className="space-y-3 border-t border-border pt-3">
            <div className="flex items-center justify-between">
              <Label>Highlights / Bullet points</Label>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => update(idx, { points: [...item.points, { en: "", de: "" }] })}
              >
                <Plus className="mr-1 h-3.5 w-3.5" /> Add bullet
              </Button>
            </div>
            {item.points.map((pt, pIdx) => (
              <div key={pIdx} className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
                <Textarea
                  rows={2}
                  placeholder="English"
                  value={pt.en}
                  onChange={(e) => updatePoint(idx, pIdx, "en", e.target.value)}
                />
                <Textarea
                  rows={2}
                  placeholder="German"
                  value={pt.de}
                  onChange={(e) => updatePoint(idx, pIdx, "de", e.target.value)}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => update(idx, { points: item.points.filter((_, j) => j !== pIdx) })}
                  className="self-start text-destructive hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
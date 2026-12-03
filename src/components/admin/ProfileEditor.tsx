import { Plus, Save, X } from "lucide-react";
import { useState, type FormEvent } from "react";
import type { ProfileData } from "@/lib/portfolio";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ProfileEditor({
  initial,
  onSave,
}: {
  initial: ProfileData;
  onSave: (data: ProfileData) => Promise<void>;
}) {
  const [form, setForm] = useState<ProfileData>(initial);
  const [newTag, setNewTag] = useState("");
  const [saving, setSaving] = useState(false);

  function addTag() {
    const tag = newTag.trim();
    if (!tag || form.stack.includes(tag)) return;
    setForm((f) => ({ ...f, stack: [...f.stack, tag] }));
    setNewTag("");
  }

  function removeTag(tag: string) {
    setForm((f) => ({ ...f, stack: f.stack.filter((t) => t !== tag) }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    setSaving(true);
    try {
      await onSave(form);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 rounded-xl border border-border bg-card p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="p-name">Full name</Label>
          <Input id="p-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="p-email">Contact email</Label>
          <Input id="p-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="p-loc">Location</Label>
          <Input id="p-loc" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="p-github">GitHub URL</Label>
          <Input id="p-github" type="url" value={form.github} onChange={(e) => setForm({ ...form, github: e.target.value })} />
        </div>
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="p-linkedin">LinkedIn URL</Label>
          <Input id="p-linkedin" type="url" value={form.linkedin} onChange={(e) => setForm({ ...form, linkedin: e.target.value })} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label>Role (English)</Label>
          <Input value={form.role.en} onChange={(e) => setForm({ ...form, role: { ...form.role, en: e.target.value } })} />
        </div>
        <div className="space-y-1.5">
          <Label>Role (German)</Label>
          <Input value={form.role.de} onChange={(e) => setForm({ ...form, role: { ...form.role, de: e.target.value } })} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label>Home intro (English)</Label>
          <Textarea rows={3} value={form.intro.en} onChange={(e) => setForm({ ...form, intro: { ...form.intro, en: e.target.value } })} />
        </div>
        <div className="space-y-1.5">
          <Label>Home intro (German)</Label>
          <Textarea rows={3} value={form.intro.de} onChange={(e) => setForm({ ...form, intro: { ...form.intro, de: e.target.value } })} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label>About summary (English)</Label>
          <Textarea rows={3} value={form.about.en} onChange={(e) => setForm({ ...form, about: { ...form.about, en: e.target.value } })} />
        </div>
        <div className="space-y-1.5">
          <Label>About summary (German)</Label>
          <Textarea rows={3} value={form.about.de} onChange={(e) => setForm({ ...form, about: { ...form.about, de: e.target.value } })} />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Hero tech stack badges</Label>
        <div className="flex flex-wrap gap-2">
          {form.stack.map((tag) => (
            <span key={tag} className="inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary px-2.5 py-1 font-mono text-xs">
              {tag}
              <button type="button" onClick={() => removeTag(tag)} aria-label={`Remove ${tag}`} className="text-muted-foreground hover:text-destructive">
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
        <div className="flex max-w-sm gap-2">
          <Input
            value={newTag}
            onChange={(e) => setNewTag(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
            placeholder="Add tech (e.g. Kubernetes)"
          />
          <Button type="button" variant="outline" onClick={addTag}>
            <Plus className="mr-1 h-4 w-4" /> Add
          </Button>
        </div>
      </div>

      <Button type="submit" disabled={saving}>
        <Save className="mr-2 h-4 w-4" /> {saving ? "Saving..." : "Save profile"}
      </Button>
    </form>
  );
}
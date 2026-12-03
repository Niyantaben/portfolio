import { Plus, Save, Trash2 } from "lucide-react";
import { useState } from "react";
import type { FaqItem, LanguageItem } from "@/lib/portfolio";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function LanguagesFaqEditor({
  initialLanguages,
  initialFaq,
  onSaveLanguages,
  onSaveFaq,
}: {
  initialLanguages: LanguageItem[];
  initialFaq: FaqItem[];
  onSaveLanguages: (data: LanguageItem[]) => Promise<void>;
  onSaveFaq: (data: FaqItem[]) => Promise<void>;
}) {
  const [langs, setLangs] = useState<LanguageItem[]>(initialLanguages);
  const [faqs, setFaqs] = useState<FaqItem[]>(initialFaq);
  const [savingLangs, setSavingLangs] = useState(false);
  const [savingFaq, setSavingFaq] = useState(false);

  async function handleSaveLangs() {
    setSavingLangs(true);
    try {
      const cleaned = langs
        .filter((l) => l.name.en.trim())
        .map((l) => ({
          name: { en: l.name.en.trim(), de: l.name.de.trim() || l.name.en.trim() },
          level: { en: l.level.en.trim(), de: l.level.de.trim() || l.level.en.trim() },
        }));
      await onSaveLanguages(cleaned);
    } finally {
      setSavingLangs(false);
    }
  }

  async function handleSaveFaq() {
    setSavingFaq(true);
    try {
      const cleaned = faqs
        .filter((f) => f.q.en.trim())
        .map((f) => ({
          q: { en: f.q.en.trim(), de: f.q.de.trim() || f.q.en.trim() },
          a: { en: f.a.en.trim(), de: f.a.de.trim() || f.a.en.trim() },
        }));
      await onSaveFaq(cleaned);
    } finally {
      setSavingFaq(false);
    }
  }

  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-lg font-semibold">Languages</h2>
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setLangs((prev) => [...prev, { name: { en: "", de: "" }, level: { en: "", de: "" } }])}
            >
              <Plus className="mr-1 h-4 w-4" /> Add language
            </Button>
            <Button type="button" size="sm" onClick={handleSaveLangs} disabled={savingLangs}>
              <Save className="mr-1 h-4 w-4" /> {savingLangs ? "Saving..." : "Save languages"}
            </Button>
          </div>
        </div>
        {langs.map((l, idx) => (
          <div key={idx} className="grid gap-3 rounded-xl border border-border bg-card p-4 sm:grid-cols-[1fr_1fr_1fr_1fr_auto]">
            <Input placeholder="Language (EN)" value={l.name.en} onChange={(e) => setLangs((prev) => prev.map((x, i) => (i === idx ? { ...x, name: { ...x.name, en: e.target.value } } : x)))} />
            <Input placeholder="Language (DE)" value={l.name.de} onChange={(e) => setLangs((prev) => prev.map((x, i) => (i === idx ? { ...x, name: { ...x.name, de: e.target.value } } : x)))} />
            <Input placeholder="Level (EN)" value={l.level.en} onChange={(e) => setLangs((prev) => prev.map((x, i) => (i === idx ? { ...x, level: { ...x.level, en: e.target.value } } : x)))} />
            <Input placeholder="Level (DE)" value={l.level.de} onChange={(e) => setLangs((prev) => prev.map((x, i) => (i === idx ? { ...x, level: { ...x.level, de: e.target.value } } : x)))} />
            <Button type="button" variant="ghost" size="sm" onClick={() => setLangs((prev) => prev.filter((_, i) => i !== idx))} className="text-destructive hover:text-destructive">
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-lg font-semibold">FAQ</h2>
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setFaqs((prev) => [...prev, { q: { en: "", de: "" }, a: { en: "", de: "" } }])}
            >
              <Plus className="mr-1 h-4 w-4" /> Add FAQ
            </Button>
            <Button type="button" size="sm" onClick={handleSaveFaq} disabled={savingFaq}>
              <Save className="mr-1 h-4 w-4" /> {savingFaq ? "Saving..." : "Save FAQ"}
            </Button>
          </div>
        </div>
        {faqs.map((f, idx) => (
          <div key={idx} className="space-y-3 rounded-xl border border-border bg-card p-5">
            <div className="flex justify-end">
              <Button type="button" variant="ghost" size="sm" onClick={() => setFaqs((prev) => prev.filter((_, i) => i !== idx))} className="text-destructive hover:text-destructive">
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <Label>Question (English)</Label>
                <Input value={f.q.en} onChange={(e) => setFaqs((prev) => prev.map((x, i) => (i === idx ? { ...x, q: { ...x.q, en: e.target.value } } : x)))} />
              </div>
              <div className="space-y-1">
                <Label>Question (German)</Label>
                <Input value={f.q.de} onChange={(e) => setFaqs((prev) => prev.map((x, i) => (i === idx ? { ...x, q: { ...x.q, de: e.target.value } } : x)))} />
              </div>
              <div className="space-y-1">
                <Label>Answer (English)</Label>
                <Textarea rows={2} value={f.a.en} onChange={(e) => setFaqs((prev) => prev.map((x, i) => (i === idx ? { ...x, a: { ...x.a, en: e.target.value } } : x)))} />
              </div>
              <div className="space-y-1">
                <Label>Answer (German)</Label>
                <Textarea rows={2} value={f.a.de} onChange={(e) => setFaqs((prev) => prev.map((x, i) => (i === idx ? { ...x, a: { ...x.a, de: e.target.value } } : x)))} />
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
// Chọn đúng bản chữ của Bản đồ nội tâm và Nhật ký quan sát theo ngôn ngữ.
import { archetypes } from "@/data/archetypes";
import { CAU_HOI_EN, HO_SO_EN } from "@/data/m01-en";
import type { NgonNgu } from "@/data/ngon-ngu";
import { practices, type Practice } from "@/data/practices";
import { practicesEn } from "@/data/practices-en";
import { testQuestions } from "@/data/test-config";
import type { ArchetypeKey, ArchetypeProfile, TestQuestion } from "@/types";

const KEYS = Object.keys(archetypes) as ArchetypeKey[];

const cauHoiEn: TestQuestion[] = testQuestions.map((q) => ({
  ...q,
  text: CAU_HOI_EN[q.id].text,
  options: q.options.map((o, i) => ({ ...o, label: CAU_HOI_EN[q.id].labels[i] })),
}));

const hoSoEn = Object.fromEntries(
  KEYS.map((k) => {
    const { shortName: _ngan, email: _email, ...chu } = HO_SO_EN[k];
    return [k, { ...archetypes[k], ...chu }];
  }),
) as Record<ArchetypeKey, ArchetypeProfile>;

export function cauHoiM01(lang: NgonNgu): TestQuestion[] {
  return lang === "en" ? cauHoiEn : testQuestions;
}

export function hoSoM01(lang: NgonNgu): Record<ArchetypeKey, ArchetypeProfile> {
  return lang === "en" ? hoSoEn : archetypes;
}

/** Tên ngắn dùng trong câu: "Lo Âu" / "Worry". */
export function tenNganM01(key: ArchetypeKey, lang: NgonNgu): string {
  return lang === "en" ? HO_SO_EN[key].shortName : archetypes[key].name.replace(/^Xu hướng\s+/, "");
}

export function nhatKy(lang: NgonNgu): Record<string, Practice> {
  return lang === "en" ? practicesEn : practices;
}

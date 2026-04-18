import { CATEGORIES } from "@/lib/constants";
import {
  Waves, Palette, FlaskConical, Music, Shield, BookOpen, Smile, Leaf,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  Waves, Palette, FlaskConical, Music, Shield, BookOpen, Smile, Leaf,
};

export function CategoriesTitle() {
  return (
    <div className="mb-14 text-center">
      <span className="mb-3 inline-block rounded-full bg-primary-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
        Wide Selections
      </span>
      <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
        Limitless Explorations & Learning
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-500">
        Find the perfect activities across 8 categories to spark your
        child&apos;s passion and growth.
      </p>
    </div>
  );
}

export function CategoriesGrid() {
  return (
    <>
      {CATEGORIES.map((category) => {
        const IconComponent = ICON_MAP[category.icon];
        return (
          <article
            key={category.id}
            className="group relative cursor-pointer overflow-hidden rounded-2xl border border-gray-100 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover"
          >
            <div
              className="absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-[0.07] transition-transform duration-300 group-hover:scale-150"
              style={{ backgroundColor: category.color }}
            />
            <div
              className="relative mb-4 flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110"
              style={{ backgroundColor: `${category.color}12` }}
            >
              {IconComponent && (
                <IconComponent
                  className="h-7 w-7"
                  style={{ color: category.color }}
                />
              )}
            </div>
            <h3 className="font-bold text-gray-900">{category.name}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-gray-500">
              {category.description}
            </p>
          </article>
        );
      })}
    </>
  );
}

import type { Meta, StoryObj } from "@storybook/react";

type SwatchItem = { name: string; className: string; note?: string };
type RawSwatch = { label: string; cssVar: string };
type RadiusItem = { label: string; className: string };
type SpacingItem = { key: string; px: string; className: string };
type TypeItem = { label: string; className: string; meta: string };

function Section({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-200">
      <div className="space-y-50">
        <div className="text-preset-2">{title}</div>
        {subtitle ? <div className="text-preset-4m text-muted">{subtitle}</div> : null}
      </div>
      {children}
    </section>
  );
}

function Swatch({ item }: { item: SwatchItem }) {
  return (
    <div className="space-y-75">
      <div className="flex items-center justify-between gap-200">
        <div className="text-preset-4">{item.name}</div>
        {item.note ? <div className="text-preset-5 text-muted">{item.note}</div> : null}
      </div>
      <div className={`h-150 rounded-12 border border-border ${item.className}`} />
    </div>
  );
}

function RawPaletteCard({ item }: { item: RawSwatch }) {
  return (
    <div className="rounded-12 border border-border bg-surface p-200">
      <div className="text-preset-5 text-muted">{item.label}</div>
      <div
        className="mt-100 h-150 rounded-10 border border-border"
        style={{ background: `var(${item.cssVar})` }}
      />
      <div className="mt-100 text-preset-5 text-muted">{item.cssVar}</div>
    </div>
  );
}

function RadiusRow({ item }: { item: RadiusItem }) {
  return (
    <div className="flex items-center gap-200">
      <div className="w-250 text-preset-5 text-muted">{item.label}</div>
      <div className={`h-125 w-600 bg-accent ${item.className}`} />
    </div>
  );
}

function SpacingRow({ item }: { item: SpacingItem }) {
  return (
    <div className="flex items-center gap-200">
      <div className="w-300 text-preset-5 text-muted">
        {item.key} <span className="opacity-70">({item.px})</span>
      </div>
      <div className={`h-100 bg-accent rounded-8 ${item.className}`} />
    </div>
  );
}

function TypeRow({ item }: { item: TypeItem }) {
  return (
    <div className="space-y-75">
      <div className="flex items-center justify-between gap-200">
        <div className="text-preset-5 text-muted">{item.label}</div>
        <div className="text-preset-5 text-muted">{item.meta}</div>
      </div>
      <div className={`${item.className} text-primary`}>
        The quick brown fox jumps over the lazy dog.
      </div>
    </div>
  );
}

function DesignTokensPage() {
  const semanticSwatches: SwatchItem[] = [
    { name: "bg-bg", className: "bg-bg", note: "Page background" },
    { name: "bg-surface", className: "bg-surface", note: "Card surface" },
    { name: "border-border", className: "bg-surface", note: "Border is visible around this swatch" },
    { name: "text-primary", className: "bg-surface", note: "Text sample below" },
    { name: "text-muted", className: "bg-surface", note: "Text sample below" },
    { name: "bg-accent", className: "bg-accent", note: "Brand accent" },
    { name: "bg-danger", className: "bg-danger", note: "Danger/error" },
  ];

  const rawPalette: RawSwatch[] = [
    { label: "neutral-900", cssVar: "--neutral-900" },
    { label: "neutral-800", cssVar: "--neutral-800" },
    { label: "neutral-500", cssVar: "--neutral-500" },
    { label: "neutral-400", cssVar: "--neutral-400" },
    { label: "neutral-300", cssVar: "--neutral-300" },
    { label: "neutral-100", cssVar: "--neutral-100" },
    { label: "neutral-0", cssVar: "--neutral-0" },
    { label: "teal-700", cssVar: "--teal-700" },
    { label: "teal-800", cssVar: "--teal-800" },
    { label: "red-600", cssVar: "--red-600" },
    { label: "red-800", cssVar: "--red-800" },
  ];

  const radiusItems: RadiusItem[] = [
    { label: "rounded-0", className: "rounded-0" },
    { label: "rounded-4", className: "rounded-4" },
    { label: "rounded-6", className: "rounded-6" },
    { label: "rounded-8", className: "rounded-8" },
    { label: "rounded-10", className: "rounded-10" },
    { label: "rounded-12", className: "rounded-12" },
    { label: "rounded-16", className: "rounded-16" },
    { label: "rounded-20", className: "rounded-20" },
    { label: "rounded-24", className: "rounded-24" },
    { label: "rounded-full", className: "rounded-full" },
  ];

  const spacingItems: SpacingItem[] = [
    { key: "w-0", px: "0px", className: "w-0" },
    { key: "w-25", px: "2px", className: "w-25" },
    { key: "w-50", px: "4px", className: "w-50" },
    { key: "w-75", px: "6px", className: "w-75" },
    { key: "w-100", px: "8px", className: "w-100" },
    { key: "w-125", px: "10px", className: "w-125" },
    { key: "w-150", px: "12px", className: "w-150" },
    { key: "w-200", px: "16px", className: "w-200" },
    { key: "w-250", px: "20px", className: "w-250" },
    { key: "w-300", px: "24px", className: "w-300" },
    { key: "w-400", px: "32px", className: "w-400" },
    { key: "w-500", px: "40px", className: "w-500" },
    { key: "w-600", px: "48px", className: "w-600" },
    { key: "w-800", px: "64px", className: "w-800" },
    { key: "w-1000", px: "80px", className: "w-1000" },
    { key: "w-1200", px: "96px", className: "w-1200" },
    { key: "w-1400", px: "112px", className: "w-1400" },
    { key: "w-1600", px: "128px", className: "w-1600" },
    { key: "w-1800", px: "140px", className: "w-1800" },
  ];

  const typeItems: TypeItem[] = [
    { label: "text-preset-1", className: "text-preset-1", meta: "24px / 140% / 700" },
    { label: "text-preset-2", className: "text-preset-2", meta: "20px / 120% / 700" },
    { label: "text-preset-2sb", className: "text-preset-2sb", meta: "20px / 120% / 600" },
    { label: "text-preset-3", className: "text-preset-3", meta: "16px / 140% / 600" },
    { label: "text-preset-3m", className: "text-preset-3m", meta: "16px / 130% / 500" },
    { label: "text-preset-4", className: "text-preset-4", meta: "14px / 140% / 600" },
    { label: "text-preset-4m", className: "text-preset-4m", meta: "14px / 150% / 500" },
    { label: "text-preset-5", className: "text-preset-5", meta: "12px / 140% / 500" },
  ];

  return (
    <div className="min-h-screen bg-bg p-400 font-sans text-primary">
      <div className="mx-auto w-full max-w-5xl space-y-500">
        <div className="space-y-100">
          <div className="text-preset-1">Design Tokens</div>
          <div className="text-preset-4m text-muted">
            This page renders Tailwind utilities mapped to your Figma tokens.
          </div>
        </div>

        <Section title="Semantic Colors">
          <div className="grid grid-cols-1 gap-300 md:grid-cols-2">
            {semanticSwatches.map((s) => (
              <Swatch key={s.name} item={s} />
            ))}
          </div>

          <div className="grid grid-cols-1 gap-200 md:grid-cols-2">
            <div className="rounded-12 border border-border bg-surface p-300">
              <div className="text-preset-3 text-primary">Primary text</div>
              <div className="mt-100 text-preset-4m text-muted">Muted text example</div>
            </div>
            <div className="rounded-12 border border-border bg-surface p-300">
              <div className="text-preset-4 text-primary">Border check</div>
              <div className="mt-150 h-100 rounded-8 border border-border bg-bg" />
            </div>
          </div>
        </Section>

        <Section
          title="Raw Palette"
          subtitle="These read CSS variables like --neutral-900 directly. If a swatch is blank, that CSS var isn’t defined yet."
        >
          <div className="grid grid-cols-2 gap-300 md:grid-cols-4">
            {rawPalette.map((p) => (
              <RawPaletteCard key={p.label} item={p} />
            ))}
          </div>
        </Section>

        <Section title="Radius">
          <div className="rounded-12 border border-border bg-surface p-300 space-y-150">
            {radiusItems.map((r) => (
              <RadiusRow key={r.label} item={r} />
            ))}
          </div>
        </Section>

        <Section title="Spacing" subtitle="Bars use w-* so you can visually compare lengths.">
          <div className="rounded-12 border border-border bg-surface p-300 space-y-150 overflow-x-auto">
            {spacingItems.map((s) => (
              <SpacingRow key={s.key} item={s} />
            ))}
          </div>
        </Section>

        <Section title="Typography">
          <div className="rounded-12 border border-border bg-surface p-300 space-y-300">
            {typeItems.map((t) => (
              <TypeRow key={t.label} item={t} />
            ))}
          </div>
        </Section>
      </div>
    </div>
  );
}

const meta: Meta<typeof DesignTokensPage> = {
  title: "Design System/Design Tokens",
  component: DesignTokensPage,
  parameters: { layout: "fullscreen" },
};

export default meta;

type Story = StoryObj<typeof DesignTokensPage>;
export const All: Story = {};

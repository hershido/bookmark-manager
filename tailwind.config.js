

export default {
  theme: {
    extend: {
      /* Colors -> now you can use bg-surface, text-primary, border-border, etc. */
      colors: {
        bg: "var(--color-bg)",
        surface: "var(--color-surface)",
        border: "var(--color-border)",
        primary: "var(--color-primary)",
        muted: "var(--color-muted)",
        accent: "var(--color-accent)",
        danger: "var(--color-danger)",
      },

      /* Radius -> rounded-12 matches Figma radius-12 */
      borderRadius: {
        0: "var(--radius-0)",
        4: "var(--radius-4)",
        6: "var(--radius-6)",
        8: "var(--radius-8)",
        10: "var(--radius-10)",
        12: "var(--radius-12)",
        16: "var(--radius-16)",
        20: "var(--radius-20)",
        24: "var(--radius-24)",
        full: "var(--radius-full)",
      },

      /* Spacing -> p-300 = 24px, gap-150 = 12px, etc */
      spacing: {
        0: "0px",
        25: "2px",
        50: "4px",
        75: "6px",
        100: "8px",
        125: "10px",
        150: "12px",
        200: "16px",
        250: "20px",
        300: "24px",
        400: "32px",
        500: "40px",
        600: "48px",
        800: "64px",
        1000: "80px",
        1200: "96px",
        1400: "112px",
        1600: "128px",
        1800: "140px",
      },

      /* Typography */
      fontFamily: {
        sans: "var(--font-sans)",
      },

      /* Your “Text Presets” as utilities: text-preset-1..5 */
      fontSize: {
        "preset-1": ["24px", { lineHeight: "140%", letterSpacing: "0px", fontWeight: "700" }],
        "preset-2": ["20px", { lineHeight: "120%", letterSpacing: "0px", fontWeight: "700" }],
        "preset-2sb": ["20px", { lineHeight: "120%", letterSpacing: "0px", fontWeight: "600" }],
        "preset-3": ["16px", { lineHeight: "140%", letterSpacing: "0px", fontWeight: "600" }],
        "preset-3m": ["16px", { lineHeight: "130%", letterSpacing: "0px", fontWeight: "500" }],
        "preset-4": ["14px", { lineHeight: "140%", letterSpacing: "0px", fontWeight: "600" }],
        "preset-4m": ["14px", { lineHeight: "150%", letterSpacing: "0px", fontWeight: "500" }],
        "preset-5": ["12px", { lineHeight: "140%", letterSpacing: "0px", fontWeight: "500" }],
      },
    },
  },
} 

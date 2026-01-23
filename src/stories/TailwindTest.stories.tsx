import type { Meta, StoryObj } from "@storybook/react";

function TailwindTest() {
  return (
    <div className="p-6 space-y-4">
      <div className="rounded-xl border p-4">
        <div className="text-xl font-semibold">Tailwind in Storybook</div>
        <div className="text-sm opacity-70">
          If this is styled (padding, rounded corners, font sizes), it works.
        </div>
      </div>

      <button className="rounded-lg bg-black px-4 py-2 text-white">
        Button
      </button>
    </div>
  );
}

const meta: Meta<typeof TailwindTest> = {
  title: "Debug/Tailwind Test",
  component: TailwindTest,
};
export default meta;

type Story = StoryObj<typeof TailwindTest>;
export const Basic: Story = {};

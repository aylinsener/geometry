export default function Home() {
  const colorChips = [
    { name: 'Red', hex: '#d92d20' },
    { name: 'Blue', hex: '#155eef' },
    { name: 'Yellow', hex: '#fdb022' },
    { name: 'Green', hex: '#12b76a' },
    { name: 'Orange', hex: '#f79009' },
    { name: 'Black', hex: '#101828' },
    { name: 'White', hex: '#ffffff', border: true },
    { name: 'Gray', hex: '#98a2b3' },
  ]

  return (
    <div
      className="min-h-screen bg-white text-black"
      style={{ fontFamily: 'Courier New, Courier, monospace' }}
    >
      <div className="mx-auto max-w-5xl px-6 py-10 md:px-10 md:py-14">
        <header className="mb-12 flex items-start justify-between border-b border-black pb-6">
          <div>
            <div className="text-[11px] uppercase tracking-[0.22em]">
              Private access
            </div>
            <h1 className="mt-3 text-2xl md:text-4xl">GEOMETRY / RENDER</h1>
          </div>
          <div className="max-w-xs text-right text-[11px] leading-5 text-black/70">
            Ultra-realistic rendering from axonometry, point-of-view reference,
            material logic, and atmosphere guidance.
          </div>
        </header>

        <main className="grid gap-10 md:grid-cols-[1.2fr_0.8fr]">
          <section className="space-y-8">
            <div className="border border-black">
              <div className="border-b border-black px-4 py-3 text-xs uppercase tracking-[0.18em]">
                Input
              </div>
              <div className="space-y-6 p-4 md:p-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <UploadCard
                    title="Upload axonometry"
                    subtitle="Structural source. Geometry must be preserved strictly."
                    previewLabel="AXONOMETRY"
                  />
                  <UploadCard
                    title="Upload point-of-view screenshot"
                    subtitle="Framing source. Composition can shift slightly for a better image."
                    previewLabel="POINT OF VIEW"
                  />
                </div>

                <div className="border-t border-black pt-6">
                  <div className="mb-3 text-xs uppercase tracking-[0.18em]">
                    Material colors
                  </div>
                  <div className="mb-4 flex flex-wrap gap-2">
                    {colorChips.map((chip) => (
                      <button
                        key={chip.name}
                        className="flex items-center gap-2 border border-black px-3 py-2 text-xs uppercase tracking-[0.08em]"
                        type="button"
                      >
                        <span
                          className={`h-3 w-3 ${chip.border ? 'border border-black' : ''}`}
                          style={{ backgroundColor: chip.hex }}
                        />
                        {chip.name}
                      </button>
                    ))}
                    <button
                      type="button"
                      className="border border-dashed border-black px-3 py-2 text-xs uppercase tracking-[0.08em]"
                    >
                      + Add color
                    </button>
                  </div>

                  <p className="text-[11px] leading-5 text-black/60">
                    Suggested workflow: Red = brick / Blue = glass / Yellow =
                    wood / Green = vegetation / Orange = terracotta or warm
                    facade / Gray = concrete / Black = metal / White = plaster
                    or light surfaces.
                  </p>
                </div>

                <Field
                  label="Material description"
                  placeholder={`Red = rough brick
Blue = reflective glass
Yellow = light oak
Green = dense vegetation
Orange = terracotta
Gray = exposed concrete`}
                  textarea
                />

                <Field
                  label="Environment prompt"
                  placeholder="Quiet residential context, early evening, humid air, soft reflections, subtle vegetation, realistic sky, understated atmosphere"
                  textarea
                />

                <div className="grid gap-6 md:grid-cols-[1fr_0.9fr]">
                  <UploadCard
                    title="Lighting / atmosphere reference"
                    subtitle="Optional. Used for mood, contrast, lighting direction, and tonal quality."
                    previewLabel="LIGHTING REF"
                    compact
                  />

                  <div className="border border-black">
                    <div className="border-b border-black px-4 py-3 text-xs uppercase tracking-[0.18em]">
                      Render settings
                    </div>
                    <div className="space-y-5 p-4">
                      <SelectLike label="Aspect ratio" value="16:9" />
                      <SelectLike label="Time of day" value="Golden hour" />
                      <SelectLike label="Realism level" value="Ultra" />
                      <div>
                        <div className="mb-2 text-[11px] uppercase tracking-[0.16em]">
                          Geometry adherence
                        </div>
                        <div className="border border-black px-3 py-3 text-sm">
                          Strict / locked
                        </div>
                        <p className="mt-2 text-[11px] leading-5 text-black/65">
                          Geometry, proportions, and architectural form remain
                          fixed. Only slight composition adjustment is allowed.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <button className="w-full border border-black bg-black px-4 py-4 text-sm uppercase tracking-[0.22em] text-white transition hover:bg-white hover:text-black">
                  Generate
                </button>
              </div>
            </div>
          </section>

          <aside className="space-y-8">
            <div className="border border-black">
              <div className="border-b border-black px-4 py-3 text-xs uppercase tracking-[0.18em]">
                Output
              </div>
              <div className="p-4 md:p-6">
                <div className="aspect-[4/5] border border-black bg-[linear-gradient(180deg,#f5f5f5_0%,#efefef_35%,#d8d8d8_100%)] p-4">
                  <div className="flex h-full items-end justify-between border border-dashed border-black/40 p-4">
                    <div className="max-w-[70%]">
                      <div className="text-[10px] uppercase tracking-[0.22em]">
                        Preview render
                      </div>
                      <div className="mt-2 text-sm leading-6">
                        Ultra-realistic architectural image respecting source
                        geometry and user-defined material logic.
                      </div>
                    </div>
                    <div className="text-[10px] uppercase tracking-[0.18em] text-black/60">
                      1 image
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex gap-3">
                  <button className="flex-1 border border-black px-3 py-3 text-xs uppercase tracking-[0.18em]">
                    Download
                  </button>
                  <button className="flex-1 border border-black px-3 py-3 text-xs uppercase tracking-[0.18em]">
                    Regenerate
                  </button>
                </div>
              </div>
            </div>

            <div className="border border-black p-4 md:p-6">
              <div className="text-xs uppercase tracking-[0.18em]">
                Generation rules
              </div>
              <ul className="mt-4 space-y-3 text-sm leading-6">
                <li>Geometry is preserved strictly.</li>
                <li>Materials follow the user-defined color legend.</li>
                <li>Lighting follows the reference image when provided.</li>
                <li>Only one final image is generated.</li>
                <li>Access is private by shared link.</li>
              </ul>
            </div>
          </aside>
        </main>
      </div>
    </div>
  )
}

function UploadCard({
  title,
  subtitle,
  previewLabel,
  compact = false,
}: {
  title: string
  subtitle: string
  previewLabel: string
  compact?: boolean
}) {
  return (
    <div className="border border-black">
      <div className="border-b border-black px-4 py-3 text-xs uppercase tracking-[0.16em]">
        {title}
      </div>
      <div className={compact ? 'p-4' : 'p-4 md:p-5'}>
        <div className="flex aspect-[4/3] items-center justify-center border border-dashed border-black bg-black/[0.02]">
          <div className="text-center">
            <div className="text-[11px] uppercase tracking-[0.22em]">
              {previewLabel}
            </div>
            <div className="mt-3 inline-block border border-black px-3 py-2 text-xs uppercase tracking-[0.14em]">
              Choose file
            </div>
          </div>
        </div>
        <p className="mt-3 text-[11px] leading-5 text-black/65">{subtitle}</p>
      </div>
    </div>
  )
}

function Field({
  label,
  placeholder,
  textarea = false,
}: {
  label: string
  placeholder: string
  textarea?: boolean
}) {
  return (
    <div>
      <div className="mb-2 text-[11px] uppercase tracking-[0.16em]">
        {label}
      </div>
      {textarea ? (
        <textarea
          className="min-h-[120px] w-full resize-none border border-black px-4 py-3 text-sm outline-none placeholder:text-black/35"
          placeholder={placeholder}
        />
      ) : (
        <input
          className="w-full border border-black px-4 py-3 text-sm outline-none placeholder:text-black/35"
          placeholder={placeholder}
        />
      )}
    </div>
  )
}

function SelectLike({
  label,
  value,
}: {
  label: string
  value: string
}) {
  return (
    <div>
      <div className="mb-2 text-[11px] uppercase tracking-[0.16em]">
        {label}
      </div>
      <div className="flex items-center justify-between border border-black px-3 py-3 text-sm">
        <span>{value}</span>
        <span className="text-xs">▾</span>
      </div>
    </div>
  )
}
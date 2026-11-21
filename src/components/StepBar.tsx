interface Props {
  current: number // 0-3
}

export function StepBar({ current }: Props) {
  return (
    <div>
      <div className="steps">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`step-dot ${i < current ? 'is-done' : i === current ? 'is-active' : ''}`}
          />
        ))}
      </div>
    </div>
  )
}
export type Day = { date: string; contributionCount: number };
export function Contributions({ days }: { days: Day[] }) {
  return (
    <section className="contrib" aria-label="GitHub contributions">
      <h3>Contribution history</h3>
      {days.length > 0 ? (
        <>
          <div className="day-grid">
            {days.map((day) => (
              <span
                key={day.date}
                style={{
                  opacity: day.contributionCount
                    ? Math.min(
                        1,
                        0.4 + Math.log2(day.contributionCount + 1) * 0.14,
                      )
                    : 0.1,
                }}
                title={
                  day.date + " · " + day.contributionCount + " contributions"
                }
              />
            ))}
          </div>
          <p>
            {days.reduce((n, d) => n + d.contributionCount, 0)} contributions in
            the displayed period.
          </p>
        </>
      ) : (
        <p>The contribution calendar is available on GitHub.</p>
      )}
      <a href="https://github.com/abhinavhq#js-contribution-activity">
        View contribution activity
      </a>
    </section>
  );
}

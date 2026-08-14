import { Fragment } from "react";
import Spacer from "./components/Spacer";
import data from "./data";
import type { CSSProperties } from "react";
import type { Walk, WalkGroup } from "./types";

//обчислення часу між двома датами та конвертація у хвилини
const minutesBetween = (start: string, end: string) =>
  Math.max(0, (new Date(end).getTime() - new Date(start).getTime()) / 60_000);

//функція групування прогулянок у групи
const groupWalks = (walks: Walk[]): WalkGroup[] =>
  walks.reduce<WalkGroup[]>((groups, walk) => {
    const currentGroup = groups[groups.length - 1];
    const previousWalk = currentGroup?.[currentGroup.length - 1];

    //якщо між прогулянками немає 15 хвилин то вони додаються до однієї групи якщо ні то створюється нова група
    if (
      currentGroup &&
      previousWalk &&
      minutesBetween(previousWalk.to, walk.from) <= 15
    ) {
      currentGroup.push(walk);
    } else {
      groups.push([walk]);
    }

    return groups;
  }, []);

const groups = groupWalks(data);
const dayStart = "2023-05-30T00:00:00+00:00";
const dayEnd = "2023-05-31T00:00:00+00:00";

function App() {
  return (
    <main className="page">
      <section className="walks">
        <header className="walks-header">
          <h2>Tue 30 May</h2>
          <h2>{data.length} visits</h2>
        </header>

        <div className="timeline">
          {/* створення вільного місця між початком дня та першою прогулянкою */}
          <Spacer minutes={minutesBetween(dayStart, groups[0][0].from)} />
          {groups.map((group, index) => {
            const nextGroup = groups[index + 1];
            const groupEnd = group[group.length - 1].to;

            return (
              <Fragment key={group[0].from}>
                {/* передаємо кількість прогулянок у группі для css grid */}
                <div
                  className="walk-cluster"
                  style={{ "--count": group.length } as CSSProperties}
                >
                  {group.map((walk) => (
                    <span className="walk-dot" key={walk.from} />
                  ))}
                </div>
                {/* вільне місце між останньою прогулянкою та кінцем дня */}
                <Spacer
                  minutes={minutesBetween(
                    groupEnd,
                    nextGroup ? nextGroup[0].from : dayEnd,
                  )}
                />
              </Fragment>
            );
          })}
        </div>
      </section>
    </main>
  );
}

export default App;

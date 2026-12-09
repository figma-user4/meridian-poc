import type { CalendarDate } from "@internationalized/date";

import { Calendar, Card } from "@heroui/react";
import { parseDate } from "@internationalized/date";
import { useId, useState } from "react";

// This is the last day of the dashboard's September demo reporting period.
const initialDate = parseDate("2026-09-30");
const navigation = [
  { slot: "previous", label: "Previous month", icon: "b8c93.svg" },
  { slot: "next", label: "Next month", icon: "4dedc.svg" },
] as const;
const hoverTransition = "transition-colors duration-200 ease-linear motion-reduce:transition-none";

export function DashboardCalendar() {
  const titleId = useId();
  const [selectedDate, setSelectedDate] = useState<CalendarDate | null>(initialDate);

  return (
    <Card className="gap-3 rounded-xl border border-border p-4 shadow-none sm:p-6">
      <Card.Title id={titleId} className="font-inter-medium text-base leading-7 font-medium">
        Calendar
      </Card.Title>
      <Calendar
        aria-labelledby={titleId}
        className="w-full max-w-none font-inter-medium font-medium"
        defaultFocusedValue={initialDate}
        firstDayOfWeek="sun"
        value={selectedDate}
        onChange={(date) => setSelectedDate((current) => current?.compare(date) === 0 ? null : date)}
      >
        <Calendar.Header className="min-h-14 px-0 pb-0">
          <Calendar.Heading className="text-sm leading-6 font-medium" />
          {navigation.map(({ slot, label, icon }) => (
            <Calendar.NavButton
              key={slot}
              slot={slot}
              aria-label={label}
              className="group size-11 rounded-md data-hovered:bg-transparent data-pressed:scale-100"
            >
              <span className={`relative grid size-6 place-items-center rounded-md group-data-hovered:bg-default ${hoverTransition}`}>
                <img className="motion-safe:transition-opacity motion-safe:duration-200 motion-safe:ease-linear group-data-hovered:opacity-0" src={`/assets/${icon}`} alt="" width={16} height={16} />
                <img
                  className={`absolute opacity-0 motion-safe:transition-opacity motion-safe:duration-200 motion-safe:ease-linear group-data-hovered:opacity-100 ${slot === "next" ? "-scale-x-100" : ""}`}
                  src="/assets/d27be.svg"
                  alt=""
                  width={16}
                  height={16}
                />
              </span>
            </Calendar.NavButton>
          ))}
        </Calendar.Header>
        <Calendar.Grid className="gap-y-0.5 pb-2" weekdayStyle="short">
          <Calendar.GridHeader>
            {(day) => <Calendar.HeaderCell className="py-2 text-sm leading-6">{day}</Calendar.HeaderCell>}
          </Calendar.GridHeader>
          <Calendar.GridBody>
            {(date) => (
              <Calendar.Cell
                date={date}
                className={`mx-auto min-h-11 max-w-12 rounded-full text-sm leading-6 text-foreground data-today:not-data-selected:not-data-hovered:bg-transparent data-today:not-data-selected:text-foreground data-hovered:not-data-selected:bg-default ${hoverTransition} ${
                  date.compare(initialDate) === 0
                    ? "data-selected:bg-[rgba(4,133,247,0.15)] data-selected:text-[#2563eb]"
                    : "data-selected:bg-[#0485f7] data-selected:text-[#fcfcfc]"
                }`}
              />
            )}
          </Calendar.GridBody>
        </Calendar.Grid>
      </Calendar>
    </Card>
  );
}

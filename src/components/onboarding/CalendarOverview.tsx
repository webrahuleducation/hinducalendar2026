import { getDaysInMonth, getDay, format } from "date-fns";
import { getEventsForDate } from "@/data/hinduEvents2027";
import { cn } from "@/lib/utils";
import { monthTranslationKeys } from "@/i18n/months";
import { toLocaleDigits } from "@/i18n/format";
import { useLanguage } from "@/contexts/LanguageContext";

export default function CalendarOverview() {
  const { t, language } = useLanguage();
  const weekdays = [
    "weekday.sun", "weekday.mon", "weekday.tue", "weekday.wed",
    "weekday.thu", "weekday.fri", "weekday.sat",
  ] as const;

  return (
    <div className="w-full flex justify-center">
      <div className="w-full max-w-5xl px-3">
        <div className="grid grid-cols-3 gap-2 rounded-xl border border-border/50 bg-card p-2 shadow-spiritual sm:grid-cols-4 sm:gap-3 sm:p-3">
          {Array.from({ length: 12 }, (_, month) => {
            const firstWeekday = getDay(new Date(2027, month, 1));
            const daysInMonth = getDaysInMonth(new Date(2027, month, 1));
            const cells = Array.from({ length: 42 }, (_, index) => {
              const dayNumber = index - firstWeekday + 1;
              if (dayNumber < 1 || dayNumber > daysInMonth) return null;

              const date = format(new Date(2027, month, dayNumber), "yyyy-MM-dd");
              const events = getEventsForDate(date);
              return {
                dayNumber,
                hasVrat: events.some((event) => event.type === "vrat"),
                hasUtsav: events.some((event) => event.type === "utsav"),
              };
            });

            return (
              <section key={month} className="min-w-0 rounded-lg bg-background/70 p-2">
                <h3 className="mb-1 text-center text-xs font-bold uppercase tracking-wide text-primary">
                  {t(monthTranslationKeys[month])}
                </h3>
                <div className="grid grid-cols-7 gap-px">
                  {weekdays.map((key) => (
                    <span key={key} className="text-center text-[8px] font-semibold text-muted-foreground">
                      {t(key)}
                    </span>
                  ))}
                  {cells.map((cell, index) => (
                    <span
                      key={index}
                      className={cn(
                        "flex aspect-square items-center justify-center rounded-sm text-[8px] leading-none",
                        cell?.hasVrat && cell.hasUtsav && "bg-gradient-to-r from-primary to-secondary text-primary-foreground",
                        cell?.hasVrat && !cell.hasUtsav && "bg-primary text-primary-foreground",
                        cell?.hasUtsav && !cell.hasVrat && "bg-secondary text-secondary-foreground",
                        cell && !cell.hasVrat && !cell.hasUtsav && "text-foreground",
                      )}
                    >
                      {cell ? toLocaleDigits(cell.dayNumber, language) : ""}
                    </span>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <div className="flex justify-center gap-6 mt-3 text-sm text-muted-foreground">
          <span className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-vrat" />
            {t("common.legendVrat")}
          </span>
          <span className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-secondary" />
            {t("common.legendUtsav")}
          </span>
        </div>
      </div>
    </div>
  );
}

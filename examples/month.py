from calendar import monthrange
from datetime import datetime, timedelta, timezone

from indonesia_holidays import get_next_holiday, get_working_days, list_supported_years

# Jakarta uses Western Indonesian Time (UTC+7) year-round.
today = datetime.now(timezone(timedelta(hours=7))).date()

if today.year not in list_supported_years():
    print(f"No holiday data for {today.year}.")
else:
    end = today.replace(day=monthrange(today.year, today.month)[1])
    holiday = get_next_holiday(today)
    label = f"{holiday.date} {holiday.name}" if holiday else "none in published data"
    print("Next national holiday:", label)
    print("Working days left (including today):", get_working_days(today, end))

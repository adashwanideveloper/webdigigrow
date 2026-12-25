// Festive banners on the home page. Each one switches itself on and off by the
// date in India, every year, a little before and after the day itself. Dates
// are [month, day] and both ends are included; only one banner shows at a time.
// To see one early, open /?festive=christmas or /?festive=new-year.
export const festivals = [
  { key: "christmas", from: [12, 15], to: [12, 26] },
  { key: "new-year", from: [12, 27], to: [1, 10] }
];

function dayInIndia(date) {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date);
  const get = (type) => Number(parts.find((p) => p.type === type).value);
  return { year: get("year"), day: get("month") * 100 + get("day") };
}

// The key of the festival on this date, or null.
export function festivalOn(date = new Date()) {
  const { day } = dayInIndia(date);
  const active = festivals.find(({ from, to }) => {
    const a = from[0] * 100 + from[1];
    const b = to[0] * 100 + to[1];
    return a <= b ? day >= a && day <= b : day >= a || day <= b;
  });
  return active?.key ?? null;
}

// The year people wish each other: next year from July on, else this year.
export function newYearOn(date = new Date()) {
  const { year, day } = dayInIndia(date);
  return day >= 700 ? year + 1 : year;
}

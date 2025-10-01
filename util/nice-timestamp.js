export function niceTimeStamp(date = new Date()) {
  const time = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).format(date);

  const ms = date.getMilliseconds().toString().padStart(5, "0");
  return `${time}.${ms}`;
}

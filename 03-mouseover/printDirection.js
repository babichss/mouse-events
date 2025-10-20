const eventTypes = [
  "mouseover",
  "mouseout",
  "mouseenter",
  "mouseleave",
];

function getDirection(name) {
  return name.endsWith("over") || name.endsWith("enter")
    ? "←"
    : "→";
}

export function printDirection(event) {
  const targetType = event.target.dataset.target;
  const relatedTargetType =
    event.relatedTarget?.dataset.target ||
    event.relatedTarget?.tagName;

  if (eventTypes.includes(event.type)) {
    console.log(
      `${event.type}: ${targetType} ${getDirection(
        event.type
      )} ${relatedTargetType}`
    );
  }
}

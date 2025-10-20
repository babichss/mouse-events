["pointerdown", "pointerup", "pointermove"].forEach(
  (eventName) => {
    document.addEventListener(
      eventName,
      (e) => {
        console.group(e.type);
        console.log(`type: ${e.pointerType}`);
        console.log(`id: ${e.pointerId}`);
        console.log(`primary: ${e.isPrimary}`);
        console.groupEnd();
      },
      { once: true }
    );
  }
);

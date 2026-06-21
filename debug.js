// ── DROP THIS AS A <script> TAG RIGHT BEFORE </body> ──
// It will print every pin-spacer's height and which element it wraps.
// Run this AFTER the page fully loads, then share the console output.

window.addEventListener("load", () => {
  setTimeout(() => {
    console.group("=== PIN SPACER AUDIT ===");

    const spacers = document.querySelectorAll(".pin-spacer");
    console.log(`Total pin spacers found: ${spacers.length}`);

    spacers.forEach((spacer, i) => {
      const child = spacer.firstElementChild;
      const rect  = spacer.getBoundingClientRect();
      const style = window.getComputedStyle(spacer);
      console.group(`Spacer #${i + 1}`);
      console.log("Wraps:      ", child ? child.className || child.id : "nothing");
      console.log("Height:     ", spacer.offsetHeight, "px");
      console.log("Top offset: ", spacer.offsetTop, "px");
      console.log("Rect top:   ", rect.top + window.scrollY, "px from page top");
      console.log("padding-top:", style.paddingTop);
      console.log("Raw style:  ", spacer.getAttribute("style"));
      console.groupEnd();
    });

    // Also check body + html scroll height vs client height
    console.log("---");
    console.log("document.body.scrollHeight: ", document.body.scrollHeight);
    console.log("document.body.clientHeight: ", document.body.clientHeight);
    console.log("document.documentElement.scrollHeight: ", document.documentElement.scrollHeight);
    console.log("window.innerHeight: ", window.innerHeight);
    console.log("Blank space estimate: ", document.body.scrollHeight - document.documentElement.clientHeight - window.scrollY, "px");

    console.groupEnd();
  }, 500);
});
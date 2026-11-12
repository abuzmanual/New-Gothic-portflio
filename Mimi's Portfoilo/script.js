(() => {
	const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	const finePointer = window.matchMedia("(pointer: fine)").matches;

	if (reducedMotion || !finePointer) {
		return;
	}

	const colors = ["#a70000", "#450000", "#ff9d9d"];
	let lastSparkleTime = 0;
	let lastX = 0;
	let lastY = 0;

	window.addEventListener("pointermove", (event) => {
		if (event.pointerType !== "mouse" && event.pointerType !== "pen") {
			return;
		}

		const now = performance.now();
		const distance = Math.hypot(event.clientX - lastX, event.clientY - lastY);
		if (now - lastSparkleTime < 45 && distance < 14) {
			return;
		}

		const sparkle = document.createElement("span");
		sparkle.className = "cursor-sparkle";
		sparkle.textContent = "✦";
		sparkle.style.left = `${event.clientX}px`;
		sparkle.style.top = `${event.clientY}px`;
		sparkle.style.color = colors[Math.floor(Math.random() * colors.length)];
		sparkle.style.setProperty("--sparkle-size", `${10 + Math.random() * 9}px`);
		sparkle.style.setProperty("--drift-x", `${Math.random() * 32 - 16}px`);
		document.body.append(sparkle);

		sparkle.addEventListener("animationend", () => sparkle.remove(), { once: true });
		lastSparkleTime = now;
		lastX = event.clientX;
		lastY = event.clientY;
	}, { passive: true });
})();

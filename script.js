// Initial vertical positioning

        const main = document.querySelector("main");
        const container = document.querySelector(".container");
        const projects = document.querySelectorAll(".project");

        function centerInitially() {
            if ([...projects].some(project => project.open)) {
                return;
            }

            main.style.marginTop = "0px";

            const containerHeight = container.clientHeight;
            const contentHeight = main.offsetHeight;

            const top = Math.max(
                0,
                Math.round((containerHeight - contentHeight) / 2)
            );

            main.style.marginTop = `${top}px`;
        }

        window.addEventListener("load", centerInitially);

        window.addEventListener("resize", centerInitially);


        // Lifeline animation

        const path = document.getElementById("lifeline-path");

        const height = 600;
        const center = 50;

        let time = 0;

        function animate() {
            time += 0.018;

            let d = "";

            for (let y = 0; y <= height; y += 2) {

                const envelope = Math.sin(Math.PI * y / height);

                const wave =
                    Math.sin(y * 0.025 + time) * 18
                    + Math.sin(y * 0.065 - time * 1.4) * 10
                    + Math.sin(y * 0.12 + time * 0.7) * 5
                    + Math.sin(y * 0.008 + time * 0.5) * 12;

                const x = center + wave * envelope;

                d += (y === 0 ? "M" : "L") + x + " " + y + " ";
            }

            path.setAttribute("d", d);

            requestAnimationFrame(animate);
        }

        animate();


        // Theme toggle

        const toggle = document.getElementById("theme-toggle");
        const icon = document.getElementById("theme-icon");
        const label = document.getElementById("theme-label");

        function setTheme(theme) {

            const isLight = theme === "light";

            document.documentElement.classList.toggle("light", isLight);
            document.documentElement.style.colorScheme = theme;

            icon.textContent = "◐";
            label.textContent = isLight ? "dark" : "light";
            toggle.classList.toggle("active", isLight);

            toggle.setAttribute(
                "aria-label",
                `Switch to ${isLight ? "dark" : "light"} mode`
            );

            document.querySelector('meta[name="theme-color"]')
                .setAttribute(
                    "content",
                    isLight ? "#f5f5f5" : "#0a0a0a"
                );

            localStorage.setItem("theme", theme);
        }

        toggle.addEventListener("click", () => {
            const isLight = document.documentElement.classList.contains("light");

            setTheme(isLight ? "dark" : "light");
        });

        setTheme(initialTheme);

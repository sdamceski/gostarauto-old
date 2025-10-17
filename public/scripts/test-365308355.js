(async () => {
    // Wait for the #contact-buttons to exist
    function waitElement(selector) {
        return new Promise(function (resolve) {
            let elm = document.querySelector(selector);
            if (elm) {
                resolve(elm);
                return;
            }
            const observer = new MutationObserver(function () {
                elm = document.querySelector(selector);
                if (elm) {
                    observer.disconnect();
                    resolve(elm);
                }
            });
            observer.observe(document, {
                subtree: true,
                childList: true
            });
        });
    }

    // Inject the test button if not already present
    function injectTestButton(selector) {
        const container = document.querySelector(selector);
        if (!container) return;
        if (container.querySelector("#test-injected-btn")) return;

        // Create the button
        const btn = document.createElement("button");
        btn.id = "test-injected-btn";
        btn.className = "btn btn-sm show-tooltip test-injected-btn";
        btn.innerHTML = `<i class="fas fa-vial"></i> <span class="test-injected-span">Test Button</span>`;

        btn.onclick = function (e) {
            e.preventDefault();
            alert("Test Button Clicked!");
            // Your logic here
        };

        container.prepend(btn);
    }

    // Re-inject button on route changes if needed
    function handleInjection() {
        waitElement("#contact-buttons").then(() => {
            injectTestButton("#contact-buttons");
        });
    }

    // Run once
    handleInjection();

    // Optional: Listen to route or DOM change events to re-inject as needed
    window.addEventListener("routeChangeEvent", handleInjection);

})();
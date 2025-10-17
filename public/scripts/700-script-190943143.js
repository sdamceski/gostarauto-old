(async () => {
    window.mainScript = document.querySelector('#creditReportScript');
    let contactData = '';
    let uid = mainScript.getAttribute('data-uid') ?? null
    const NOLC_API = "https://gostarauto.com/api/credit-report/list";
    const PLACEHOLDER_REPORT_URL = "#";
    let dropdown = '';

    let contactId = null;
    let locationId = null;
    let popupRef = null;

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

    function getLocationId() {
        try {
            const pathParts = window.location.pathname.split('/');
            const locationIndex = pathParts.indexOf('location') + 1;
            return pathParts[locationIndex] || '';
        } catch (e) {
            return '';
        }
    }

    function getContactId() {
        // return {
        //     contactId: '{{ user.contact_id }}' ?? '656565',
        //     locationId: '{{ location.id }}' ?? '123'
        // };
        const url = window.location.href;
        const match = url.match(/contacts\/detail\/([^/]+)/);
        return match ? match[1] : null;

        // const locationMatch = window.location.href.match(/\/location\/([^/]+)/);
        // const contactMatch = window.location.href.match(/\/contacts\/([^/?#]+)/);
        // const button = document.querySelector("button[link*='contactId=']");
        // return {
        //   contactId: button?.getAttribute("link")?.match(/contactId=([^&]+)/)?.[1] || contactMatch?.[1] || null,
        //   locationId: button?.getAttribute("link")?.match(/locationId=([^&]+)/)?.[1] || locationMatch?.[1] || (window.HL?.getLocationId?.() || null)
        // };
    }

    async function fetchCreditReports(contactId, locationId) {
        const res = await fetch(NOLC_API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                contactId: contactId,
                locationId: locationId
            })
        });
        const json = await res.json();
        const creditData = json.credit;
        contactData = json.contact;
        let d = creditData?.data?.creditReportsCollection?.edges?.map(edge => edge.node) || [];
        return d
    }


    function openMoparOrPopup(url, title = "Credit Report") {
        alert(123);

        if (window.HL?.openWidget) {                     // ── HL widget mode ──
            window.HL.openWidget("iframe", {
                src: url,
                title,
                preferredWidth: 1200
            });
            popupRef = "hl";                               // وِجٹ ریفرنس

        } else {                                         // ── Browser popup ──
            const w = 1000, h = 800;
            const left = (screen.width - w) / 2;
            const top = (screen.height - h) / 2;
            popupRef = window.open(
                url,
                title,
                `width=${w},height=${h},top=${top},left=${left}`
            );
        }

        document.addEventListener("click", (event) => {
            console.log(event);
            alert(23);
            if (!popupRef.contains(event.target) && event.target !== btn)
                popupRef
                    .remove();
        }, {
            once: true
        });
    }

    // function openMoparOrPopup(url, title = "Credit Report") {

    //     document.removeEventListener('click', handlePageClick, true);

    //     if (window.HL?.openWidget) {
    //         window.HL.openWidget("iframe", {
    //             src: url,
    //             title,
    //             preferredWidth: 1200
    //         });
    //     } else {
    //         const w = 1000,
    //             h = 800;
    //         const left = (screen.width - w) / 2;
    //         const top = (screen.height - h) / 2;
    //         window.open(url, title, `width=${w},height=${h},top=${top},left=${left}`);
    //     }

    //     setTimeout(() => {
    //         document.addEventListener('click', handlePageClick, true);
    //     }, 0);
    // }

    function openCreditForm() {
        const overlay = document.createElement("div");
        overlay.id = "overlay";
        overlay.className = "credit-app-overlay";
        // Create modal container
        const modal = document.createElement("div");
        modal.id = "creditModal";
        // Create form element
        const form = document.createElement("form");
        form.id = "creditForm";

        form.innerHTML = `
      <div class="form-header"><h3>Run New Credit Report</h3></div>
      <form id="creditForm">


        <div class="form-row">
          <div class="form-group">
            <label>First Name</label>
            <input type="text" class="form-control" id="firstName" name="firstName" required />
          </div>
          <div class="form-group">
            <label>Middle Name</label>
            <input type="text" name="middle_name" id="middle_name" class="form-control"/>
          </div>
          <div class="form-group">
            <label>Last Name</label>
            <input type="text" name="lastName" required class="form-control" />
          </div>
        </div>

        <div class="form-group">
          <label>Address</label>
          <input type="text" name="address1" required class="form-control" />
        </div>

        <div class="form-group" >
         <label>Bureau Types</label>
         <div style="display: flex; flex-wrap: wrap;">
  <label style="flex: 0 0 33%; display: flex; align-items: center;"><input type="checkbox" name="experian" checked />&nbsp;Experian</label>
  <label style="flex: 0 0 33%; display: flex; align-items: center;"><input type="checkbox" name="equifax" checked />&nbsp;Equifax</label>
  <label style="flex: 0 0 33%; display: flex; align-items: center;"><input type="checkbox" name="transunion" checked />&nbsp;TransUnion</label>
  </div>
</div>

        <div class="form-row">
          <div class="form-group">
            <label>City</label>
            <input type="text" name="city" required class="form-control" />
          </div>
          <div class="form-group">
            <label>State</label>
            <input type="text" name="state" required class="form-control" />
          </div>
          <div class="form-group">
            <label>ZIP</label>
            <input type="text" name="postalCode" required class="form-control" />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>Date of Birth</label>
            <input type="date" name="dateOfBirth" required class="form-control"/>
          </div>
          <div class="form-group">
            <label>SSN</label>
            <input type="password" name="social_security_number" required class="form-control" />
          </div>
        </div>
        <div class="credit-footer-action">
            <button type="submit" class="btn btn-success">Submit</button>
            <button type="button" class="btn btn-danger" id="cancelBtn">Cancel</button>
        </div>
      </form>
    `;

        // Append form to modal and modal/overlay to body
        modal.appendChild(form);
        document.body.appendChild(overlay);
        document.body.appendChild(modal);

        populateForm(contactData, document.getElementById('creditForm'));

        // Cancel button logic
        document.getElementById("cancelBtn").onclick = () => {
            modal.remove();
            overlay.remove();
            dropdown.remove();
        };

        // Submit handler
        form.onsubmit = (e) => {
            e.preventDefault();

            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());

            console.log("Submitted data:", data);
            data.contact_id = contactId;
            data.location_id = locationId;
            // Custom function call
            runCreditReport(data);

            // Clean up modal
            modal.remove();
            overlay.remove();
            dropdown.remove();
        };
    }

    function handlePageClick() {
        alert(234);
        if (!popupRef) return;

        if (popupRef === "hl" && window.HL?.closeWidget) {
            window.HL.closeWidget();
        } else if (popupRef && !popupRef.closed) {
            popupRef.close();
        }

        popupRef = null; // ریفرنس صاف
    }

    function runCreditReport(data) {
        fetch('https://gostarauto.com/api/credit-report/settle', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })
            .then(res => res.json())
            .then(response => {
                console.log('Credit report response:', response);
                if (response.status && response.src) {
                    alert(response.src)
                    openMoparOrPopup(response.src)
                } else {
                    alert(response.message)
                }
                // Optionally show a success message or close modal
            })
            .catch(error => {
                console.error('Submission error:', error);
            });
    }


    function populateForm(contactData, formElement) {
        const elements = formElement.querySelectorAll('input, select, textarea');

        elements.forEach(el => {
            const key = el.name || el.id; // prioritize 'name' over 'id'
            if (contactData.hasOwnProperty(key)) {
                el.value = contactData[key];
            }
        });
    }
    function createCreditReportDropdown(reports, contactId, contactDetails) {
        dropdown = '';
        dropdown = document.createElement("div");
        dropdown.className = "custom-deal-dropdown";
        const newBtn = document.createElement("button");
        newBtn.textContent = "+ Run New Credit Report";
        newBtn.className = "btn btn-sm btn-primary create-credit-btn";
        newBtn.onclick = () => {
            openCreditForm();
        };


        if (!reports.length) {
            dropdown.innerHTML = `<div style="font-size:14px; color:#777;">No credit reports found.</div>`;
            dropdown.appendChild(newBtn);

            return dropdown;
        }

        // Group reports by createdAt timestamp
        const groupedReports = {};
        reports.forEach(report => {
            const key = report.createdAt + "_" + report.fullName?.first + report.fullName?.last;
            groupedReports[key] = groupedReports[key] || [];
            groupedReports[key].push(report);
        });
        console.log(groupedReports);
        const bureauIcons = {
            EQUIFAX: "https://storage.googleapis.com/msgsndr/ZWry4bE66uaqlPng8WjQ/media/67fd3bd70f63bf775e29981b.png",
            TRANS_UNION: "https://storage.googleapis.com/msgsndr/ZWry4bE66uaqlPng8WjQ/media/67fd3bf7a119410b40c5b672.png",
            EXPERIAN: "https://storage.googleapis.com/msgsndr/ZWry4bE66uaqlPng8WjQ/media/67fd3bd771384b4077b578d1.png"
        };

        Object.values(groupedReports).forEach(group => {
            const mainReport = group[0];
            const name = `${mainReport.fullName?.first || ""} ${mainReport.fullName?.last || ""}`
                .trim();
            const date = new Date(mainReport.createdAt);
            const url = mainReport.url ?? '#';
            const isRecent = Date.now() - date.getTime() <= 30 * 86400000;
            const formattedDate = date.toLocaleString();

            const bureauScoreHTML = mainReport.creditBureau.map(bureau => {
                const icon = bureauIcons[bureau]; // e.g., bureau = "Experian"
                return icon ? `
                            <span style="display:flex; align-items:center; gap:4px;">
                                <img src="${icon}" alt="${bureau}" style="width:16px; height:16px;" />
                            </span>
                         ` : '';
            }).join(`<span style="margin: 0 6px; color: #ccc;">|</span>`);

            const card = document.createElement("div");
            Object.assign(card.style, {
                marginBottom: "14px",
                padding: "10px",
                border: "1px solid #eee",
                borderRadius: "8px",
                backgroundColor: isRecent ? "#e6f7ff" : "#fafafa",
                fontSize: "12px"
            });

            card.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:flex-start;">
          <div style="flex-grow:1;">
            <div style="display:flex; gap:6px; flex-wrap:wrap; font-weight:600;">
              <span>${name}</span>
              ${isRecent ? `<span style="font-size:10px; color:green; background:#e0f5e9; padding:1px 6px; border-radius:4px;">🟢 Recent</span>` : ""}
            </div>
            <div style="display:flex; gap:8px; margin:4px 0;">${bureauScoreHTML}</div>
            <div style="font-size:11px; color:#555;">
              <strong>Ran at:</strong>  ${formattedDate}
            </div>
          </div>
          <div class="view-report" style="cursor:pointer; padding-left:10px;" title="View Report">
            <i class="fas fa-eye" style="font-size:15px; color:#2c5fdb;">View</i>
          </div>
        </div>
      `;

            card.querySelector(".view-report").onclick = () => {
                openMoparOrPopup(`${url}?id=${mainReport.uuid}`,
                    "View Credit Report");
                dropdown.remove();
            };

            dropdown.appendChild(card);
        });

        dropdown.appendChild(newBtn);

        return dropdown;
    }
    let is_already_working = false;
    async function injectCreditButton(selector) {
        const container = document.querySelector(selector);
        if (!container) return;
        if (container.querySelector("#creditDropdownBtn")) return;
        contactId = getContactId();
        locationId = getLocationId();
        if (!contactId || !uid) return;
        const isValid = await isValidLocation(uid, locationId);
        if (!isValid) return;
        // addBootstrap();
        if (isValid) {
            if (is_already_working) return;
            is_already_working = true;
            const btn = document.createElement("button");
            btn.id = "creditDropdownBtn";
            btn.className = "btn btn-sm credit-btn  btn-primary";
            btn.innerHTML = `<i class="fas fa-file-alt"></i> <span>Credit Report</span>`;

            btn.onclick = async (e) => {
                e.stopPropagation();
                document.querySelector(".custom-deal-dropdown")?.remove();

                btn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> <span>Loading...</span>`;
                btn.disabled = true;

                try {

                    if (!contactId || !locationId) return alert("Missing contact or location ID");

                    const reports = await fetchCreditReports(contactId, locationId);
                    reports.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

                    const dropdown = createCreditReportDropdown(reports, contactId, {});
                    const rect = btn.getBoundingClientRect();
                    dropdown.style.top = `${rect.bottom + window.scrollY}px`;
                    dropdown.style.left = `${rect.left + window.scrollX}px`;
                    document.body.appendChild(dropdown);

                    document.addEventListener("click", (event) => {
                        if (!dropdown.contains(event.target) && event.target !== btn)
                            dropdown
                                .remove();
                    }, {
                        once: true
                    });
                } catch (err) {
                    console.error("Error:", err);
                    alert("Something went wrong.");
                } finally {
                    btn.innerHTML = `<i class="fas fa-file-alt"></i> <span>Credit Report</span>`;
                    btn.disabled = false;
                }
            };

            container.prepend(btn);
            is_already_working = false;
        }


    }

    async function isValidLocation(uid, locationId) {
        try {
            const res = await fetch('https://gostarauto.com/api/credit-report/check/valid/location', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    uid: uid,
                    locationId: locationId
                })
            });
            const response = await res.json();
            console.log('Credit report response:', response);
            return response.status === true;

        } catch (error) {
            console.error('Error:', error);
            return false;
        }
    }
    // Call the function to add Bootstrap


    function debounce(fn, delay) {
        let timer = null;
        return function (...args) {
            clearTimeout(timer);
            timer = setTimeout(() => fn.apply(this, args), delay);
        };
    }

    const debouncedRouteChange = debounce(function onRouteChange() {
        const url = window.location.href;
        if (!url.includes("/contacts/detail/")) return;
        if (is_already_working) return;
        setTimeout(() => {
            waitElement("#toolbar-contact-buttons").then(() => {
                injectCreditButton("#toolbar-contact-buttons");
            });
        }, 1000);
    }, 800); // Debounce for 300ms (adjust as needed)


    // function onRouteChange() {
    //     const url = window.location.href;
    //     if (!url.includes("/contacts/detail/")) return; // Adjust if your path differs

    //     setTimeout(() => {
    //         waitElement("#toolbar-contact-buttons").then(() => {
    //             injectCreditButton("#toolbar-contact-buttons");
    //         });
    //     }, 1000);
    // }


    // Initial run
    // onRouteChange();


    window.addEventListener('routeChangeEvent', debouncedRouteChange);

})();
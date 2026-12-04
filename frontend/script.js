const ancor = document.querySelectorAll("a");
const sel = document.querySelectorAll("section");

const login = document.getElementById("login");

if (login) {
  login.addEventListener("click", async (evt) => {
    evt.preventDefault();

    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const response = await fetch("http://localhost:7000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        email,
        password,
      }),
    });
    const result = await response.json();
    console.log(result);
  });
}

const signup = document.getElementById("Signup");

if (signup) {
  signup.addEventListener("click", async (evt) => {
    evt.preventDefault();

    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
      const response = await fetch("http://localhost:7000/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          email,
          password,
        }),
      });

      const result = await response.json();

      console.log("Server response:", result);

      if (response.ok) {
        alert("Signup successful!");
        window.location.href = "login.html";
      } else {
        alert(result.message);
      }
    } catch (error) {
      console.error("Signup request failed:", error);
    }
  });
}

ancor.forEach((element) => {
  element.addEventListener("click", (evt) => {
    ancor.forEach((el) => {
      el.classList.remove("active");
    });
    element.classList.add("active");
    console.log(element.id);

    if (element.id == 1) {
      sel.forEach((element) => {
        element.classList.add("hidden");
        if (element.id === "home") {
          element.classList.remove("hidden");
        }
      });
    } else if (element.id == 2) {
      sel.forEach((element) => {
        console.log(element);
        element.classList.add("hidden");
        if (element.id === "scan") {
          element.classList.remove("hidden");
        }
      });
    } else if (element.id == 3) {
      sel.forEach((element) => {
        element.classList.add("hidden");
        if (element.id === "result") {
          element.classList.remove("hidden");
        }
      });
    } else if (element.id == 4) {
      sel.forEach((element) => {
        element.classList.add("hidden");
        if (element.id === "XSS") {
          element.classList.remove("hidden");
        }
      });
    } else if (element.id == 5) {
      sel.forEach((element) => {
        element.classList.add("hidden");
        if (element.id === "types") {
          element.classList.remove("hidden");
        }
      });
    } else if (element.id == 6) {
      sel.forEach((element) => {
        element.classList.add("hidden");
        if (element.id === "prevention") {
          element.classList.remove("hidden");
        }
      });
    }
  });
});

const scan_btn = document.getElementById("home_scan");
if (scan_btn) {
  scan_btn.addEventListener("click", (evt) => {
    sel.forEach((element) => {
      element.classList.add("hidden");
      if (element.id === "scan") {
        element.classList.remove("hidden");
      }
      ancor.forEach((el) => {
        el.classList.remove("active");
      });
      document.getElementById("2").classList.add("active");
    });
  });
}

const msg = document.querySelector(".msg");
const output = document.querySelector(".output");
const res = document.querySelector(".findingmsg");

async function scan() {
  if (!document.getElementById("url").value) {
    alert("Please enter a URL");
    return;
  }

  ancor.forEach((el) => {
    el.classList.remove("active");
  });
  sel.forEach((element) => {
    element.classList.add("hidden");
    if (element.id === "result") {
      element.classList.remove("hidden");
    }
  });
  document.getElementById("3").classList.add("active");

  const response = await fetch("http://localhost:7000/url", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      url: document.getElementById("url").value,
    }),
  });

  const result = await response.json();
  console.log(result);

  // msg.innerHTML = result.url;
  console.log(response.statusText);
  if (response.statusText === "OK") {
    output.innerHTML = `<h3>SUCESSFUL</h3><li>Successfully scanned the URL: ${result.url}</li>`;
    while (res.firstChild) {
      res.firstChild.remove("True");
    }
    for (let i = 0; i < result.numberoffindings; i++) {
      const findings = document.createElement("div");
      findings.classList.add("findingmeg");
      findings.innerHTML = `<h3>Finding ${i + 1} </h3> <p>Finding ${i + 1}: This is a sample finding.</p>`;
      res.appendChild(findings);
    }
  } else {
    output.innerHTML =
      `<h3>FAILED</h3><li>Failed to scan the URL: ${result.url}</li>` +
      "<li>Please enter the correct url</li>";
  }
  document.querySelector(".pageanalysed").innerHTML =
    `No of pages analysed: ${result.pageAnalysed}`;
  document.querySelector(".highrisk").innerHTML =
    `No   of high risk findings: ${result.highRiskFindings}`;
  document.querySelector(".lowrisk").innerHTML =
    `No of low risk findings: ${result.numberoffindings - result.highRiskFindings}`;
  document.querySelector(".no_of_findings").innerHTML =
    `No of findings: ${result.numberoffindings}`;
}

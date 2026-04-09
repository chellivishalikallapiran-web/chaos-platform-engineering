const API = "http://localhost:5000";

async function loadExperiments() {
  const res = await fetch(API + "/experiments");
  const data = await res.json();

  const list = document.getElementById("list");
  list.innerHTML = "";

  data.forEach(exp => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${exp.name}
      <button onclick="runExp(${exp.id})">Run</button>
    `;
    list.appendChild(li);
  });
}

async function runExp(id) {
  await fetch(API + "/run/" + id);
  alert("Experiment executed!");
}

loadExperiments();
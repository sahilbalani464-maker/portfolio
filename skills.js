(() => {
  const { disciplines, skills } = SKILL_DATA;
  const disciplineById = new Map(disciplines.map(d => [d.id, d]));
  const skillById = new Map(skills.map(s => [s.id, s]));
  const links = [];
  skills.forEach(s => (s.related || []).forEach(target => {
    if (skillById.has(target) && s.id < target) links.push({source:s.id,target});
  }));

  document.getElementById("skill-count").textContent = skills.length;
  document.getElementById("discipline-count").textContent = disciplines.length;
  document.getElementById("project-count").textContent = "—";
  document.getElementById("year").textContent = new Date().getFullYear();

  const filters = document.getElementById("discipline-filters");
  disciplines.forEach(d => {
    const label = document.createElement("label");
    label.innerHTML = `<input type="checkbox" value="${d.id}" checked><span class="level-dot" style="background:${d.color}"></span>${d.name}`;
    filters.appendChild(label);
  });

  const overview = document.getElementById("discipline-overview");
  disciplines.forEach(d => {
    const count = skills.filter(s => s.discipline === d.id).length;
    const card = document.createElement("div");
    card.className = "discipline-card";
    card.innerHTML = `<div class="discipline-card-top"><strong>${d.name}</strong><span>${count} SKILLS</span></div><div class="bar"><i style="width:${count/skills.length*100}%;background:${d.color}"></i></div>`;
    overview.appendChild(card);
  });

  const svg = d3.select("#skill-graph");
  const width = () => document.querySelector(".graph-wrap").clientWidth;
  const height = 545;
  const root = svg.append("g");
  const zoom = d3.zoom().scaleExtent([0.35, 2.5]).on("zoom", e => root.attr("transform", e.transform));
  svg.call(zoom);
  const linkSel = root.append("g").selectAll("line");
  const nodeSel = root.append("g").selectAll("g");
  let simulation, nodes = [], linkData = [], selectedId = null;

  const levelColor = {1:"#d5d9d3",2:"#b5c99d",3:"#91b76c",4:"#6f9c45",5:"#293d2c"};
  const levelName = {1:"Exploring",2:"Beginner",3:"Developing",4:"Proficient",5:"Advanced"};

  function activeFilters() {
    const chosenDisc = new Set([...filters.querySelectorAll("input:checked")].map(x => x.value));
    const chosenLevels = new Set([...document.querySelectorAll("#level-filters input:checked")].map(x => +x.value));
    const term = document.getElementById("skill-search").value.trim().toLowerCase();
    return skills.filter(s => chosenDisc.has(s.discipline) && chosenLevels.has(s.level) &&
      (!term || s.name.toLowerCase().includes(term) || s.description.toLowerCase().includes(term)));
  }

  function render() {
    const active = activeFilters();
    const ids = new Set(active.map(s => s.id));
    nodes = active.map(s => ({...s}));
    linkData = links.filter(l => ids.has(l.source) && ids.has(l.target)).map(l => ({...l}));
    document.getElementById("visible-count").textContent = `${nodes.length} NODES VISIBLE`;
    const nodeIds = new Set(nodes.map(n => n.id));

    if (simulation) simulation.stop();
    linkSel.data(linkData, d => `${d.source.id || d.source}-${d.target.id || d.target}`).join("line")
      .attr("class","link");
    nodeSel.data(nodes, d => d.id).join(
      enter => {
        const g = enter.append("g").attr("class","node").call(d3.drag()
          .on("start",(event,d)=>{if(!event.active)simulation.alphaTarget(.25).restart();d.fx=d.x;d.fy=d.y;})
          .on("drag",(event,d)=>{d.fx=event.x;d.fy=event.y;})
          .on("end",(event,d)=>{if(!event.active)simulation.alphaTarget(0);d.fx=null;d.fy=null;}));
        g.append("circle").attr("r", d => 5 + d.level*1.55);
        g.append("text").attr("dy", d => 17 + d.level*1.55).attr("text-anchor","middle").text(d=>d.name);
        g.on("click",(event,d)=>{event.stopPropagation();selectSkill(d.id);});
        return g;
      },
      update => update,
      exit => exit.remove()
    ).attr("class",d => `node${selectedId===d.id?" selected":""}`)
      .select("circle").attr("fill",d=>levelColor[d.level]);

    const nodeGroups = root.selectAll(".node");
    nodeGroups.select("text").text(d=>d.name);
    simulation = d3.forceSimulation(nodes)
      .force("link",d3.forceLink(linkData).id(d=>d.id).distance(78).strength(.55))
      .force("charge",d3.forceManyBody().strength(-180))
      .force("center",d3.forceCenter(width()/2,height/2))
      .force("collide",d3.forceCollide().radius(d=>19+d.level*1.8))
      .on("tick",()=>{
        root.selectAll(".link").attr("x1",d=>d.source.x).attr("y1",d=>d.source.y).attr("x2",d=>d.target.x).attr("y2",d=>d.target.y);
        nodeGroups.attr("transform",d=>`translate(${d.x},${d.y})`);
      });
    if (selectedId && !nodeIds.has(selectedId)) clearDetails();
  }

  function selectSkill(id) {
    selectedId = id;
    const s = skillById.get(id);
    root.selectAll(".node").classed("selected",d=>d.id===id).classed("dim",d=>d.id!==id && !(s.related||[]).includes(d.id));
    const related = (s.related||[]).map(x=>skillById.get(x)).filter(Boolean);
    const d = disciplineById.get(s.discipline);
    const panel = document.getElementById("details-panel");
    panel.innerHTML = `<div class="detail-kicker">SKILL DETAILS / ${String(skills.findIndex(x=>x.id===id)+1).padStart(2,"0")}</div>
      <h3 class="detail-name">${s.name}</h3><div class="detail-tags"><span class="tag">${d.name}</span><span class="tag">${levelName[s.level]}</span></div>
      <div class="detail-label">CURRENT LEVEL</div><div class="level-meter">${[1,2,3,4,5].map(n=>`<i class="${n<=s.level?"filled":""}"></i>`).join("")}</div>
      <div class="detail-label">ABOUT</div><p class="detail-description">${s.description}</p>
      <div class="detail-label">RELATED SKILLS</div><div class="related-list">${related.length?related.map(r=>`<span>${r.name}</span>`).join(""):"<span>None linked yet</span>"}</div>`;
  }
  function clearDetails() {
    selectedId = null;
    root.selectAll(".node").classed("selected",false).classed("dim",false);
    document.getElementById("details-panel").innerHTML = `<div class="detail-kicker">SKILL DETAILS</div><div class="empty-detail"><span class="empty-icon">＋</span><h3>Select a node</h3><p>Choose any skill in the graph to view its discipline, level, description, and related topics.</p></div>`;
  }
  document.getElementById("skill-search").addEventListener("input",render);
  filters.addEventListener("change",render);
  document.getElementById("level-filters").addEventListener("change",render);
  document.getElementById("reset-view").addEventListener("click",()=>{svg.transition().duration(400).call(zoom.transform,d3.zoomIdentity);clearDetails();});
  document.getElementById("show-all").addEventListener("click",()=>{
    [...filters.querySelectorAll("input"),...document.querySelectorAll("#level-filters input")].forEach(x=>x.checked=true);
    document.getElementById("skill-search").value="";
    render();clearDetails();
  });
  svg.on("click",clearDetails);
  window.addEventListener("resize",()=>{if(simulation)simulation.force("center",d3.forceCenter(width()/2,height/2)).alpha(.25).restart();});
  render();
})();
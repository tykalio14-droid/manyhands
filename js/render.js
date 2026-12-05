/* MANYHANDS — shared card renderers */

function campaignCardHTML(c) {
  const p = pct(c.raised, c.goal);
  return `
  <a href="/campaign.html?slug=${c.slug}" class="campaign-card" data-filter-item data-category="${c.category}">
    <div class="cover ph ph-${c.category}" data-icon="${c.icon}">
      <span class="cat-tag">${c.categoryLabel}</span>
    </div>
    <div class="body">
      <div class="loc">${c.location}</div>
      <h3>${c.title}</h3>
      <div class="progress"><div class="progress-fill" data-percent="${p}"></div></div>
      <div class="stats">
        <span class="raised">${fmtMoney(c.raised)} raised</span>
        <span class="goal">${p}% of ${fmtMoney(c.goal)}</span>
      </div>
    </div>
  </a>`;
}

function opportunityCardHTML(o) {
  return `
  <a href="/invest-opportunity.html?slug=${o.slug}" class="opportunity-card">
    <span class="tag">${o.category} · ${o.status}</span>
    <h3>${o.title}</h3>
    <p>${o.summary}</p>
    <div class="meta">
      <div><b>${fmtMoney(o.target, { compact: true })}</b>target raise</div>
      <div><b>${fmtMoney(o.min)}</b>minimum pledge</div>
    </div>
  </a>`;
}

function renderInto(mountId, items, renderFn) {
  const mount = document.getElementById(mountId);
  if (!mount) return;
  mount.innerHTML = items.map(renderFn).join("");
}

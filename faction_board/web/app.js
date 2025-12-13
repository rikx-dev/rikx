const appEl = document.getElementById('app');
const gridEl = document.getElementById('faction-grid');
const statsEl = document.getElementById('stats');
const closeBtn = document.getElementById('close');
const refreshBtn = document.getElementById('refresh');

let factions = [];

function renderStats(list) {
  const totalMembers = list.reduce((acc, faction) => acc + faction.members.length, 0);
  const onDutyMembers = list.reduce(
    (acc, faction) => acc + faction.members.filter((m) => m.onDuty).length,
    0
  );

  statsEl.innerHTML = '';

  const statTemplates = [
    {
      label: 'Fraktsioone',
      value: list.length,
      accent: '--accent',
      suffix: '',
    },
    {
      label: 'Liikmeid kokku',
      value: totalMembers,
      accent: '--text',
      suffix: '',
    },
    {
      label: 'Tööl',
      value: onDutyMembers,
      accent: '#34d399',
      suffix: `${Math.round((onDutyMembers / Math.max(totalMembers, 1)) * 100)}%`,
    },
  ];

  statTemplates.forEach((stat) => {
    const card = document.createElement('div');
    card.className = 'stat-card';

    const label = document.createElement('p');
    label.className = 'stat-label';
    label.textContent = stat.label;

    const value = document.createElement('p');
    value.className = 'stat-value';
    value.style.color = stat.accent;
    value.innerHTML = `${stat.value} ${stat.suffix ? `<small>${stat.suffix}</small>` : ''}`;

    card.append(label, value);
    statsEl.append(card);
  });
}

function renderFactions(list) {
  gridEl.innerHTML = '';

  list.forEach((faction) => {
    const card = document.createElement('article');
    card.className = 'faction-card';

    const badge = document.createElement('div');
    badge.className = 'faction-badge';
    badge.style.background = `${faction.color}20`;
    badge.style.border = `1px solid ${faction.color}55`;
    badge.style.color = faction.color;

    const dot = document.createElement('span');
    dot.className = 'dot';
    dot.style.background = faction.color;

    const title = document.createElement('span');
    title.textContent = faction.name;

    badge.append(dot, title);

    const slogan = document.createElement('p');
    slogan.textContent = faction.slogan;

    const memberList = document.createElement('div');
    memberList.className = 'member-list';

    faction.members
      .slice()
      .sort((a, b) => Number(b.onDuty) - Number(a.onDuty))
      .forEach((member) => {
        const item = document.createElement('div');
        item.className = 'member';

        const info = document.createElement('div');
        info.className = 'info';

        const name = document.createElement('span');
        name.className = 'name';
        name.textContent = member.name;

        const rank = document.createElement('span');
        rank.className = 'rank';
        rank.textContent = member.rank;

        info.append(name, rank);

        const pill = document.createElement('span');
        pill.className = `pill ${member.onDuty ? 'on' : 'off'}`;
        pill.textContent = member.onDuty ? 'Tööl' : 'Vaba';

        item.append(info, pill);
        memberList.append(item);
      });

    card.append(badge, slogan, memberList);
    gridEl.append(card);
  });
}

function setVisible(visible) {
  appEl.classList.toggle('hidden', !visible);
  document.body.style.display = visible ? 'block' : 'none';
}

function handleMessage(event) {
  const { type, factions: factionData, show } = event.data;

  if (type === 'toggle') {
    setVisible(show);
    return;
  }

  if (type === 'setFactions' && Array.isArray(factionData)) {
    factions = factionData;
    renderStats(factions);
    renderFactions(factions);
  }
}

window.addEventListener('message', handleMessage);

closeBtn.addEventListener('click', () => {
  fetch(`https://${GetParentResourceName()}/close`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{}',
  });
});

refreshBtn.addEventListener('click', () => {
  fetch(`https://${GetParentResourceName()}/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{}',
  });
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeBtn.click();
  }
});


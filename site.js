'use strict';

document.documentElement.classList.add('has-js');

// Local presentation data. These controls never connect to the underlying machines.
const stages = {
  collect: {
    label: '01 / Inputs', title: 'Collect what changed. Check what arrived.',
    copy: 'Scheduled jobs and long-running collectors gather game events, player status and market observations. A response arriving does not automatically make it usable.',
    checks: ['Validate source shape, identities and available timestamps.', 'Track freshness and distinguish an unchanged feed from a new event.', 'Bound paid requests with local credit budgets and usage records.'],
    link: 'inputs', linkText: 'Read the input design →'
  },
  preserve: {
    label: '02 / Evidence', title: 'Keep the information available at the time.',
    copy: 'SQLite records and retained source snapshots connect inputs, calculations and later outcomes. Version identities make a changed implementation distinguishable from an earlier one.',
    checks: ['Preserve source and observation times separately when available.', 'Keep revisions identifiable instead of rewriting the earlier forecast.', 'Use controlled database writers, read-only views and verified backups.'],
    link: 'evidence', linkText: 'Read about evidence and replay →'
  },
  model: {
    label: '03 / Calculation', title: 'Model the game. Keep the comparison honest.',
    copy: 'Each sport has its own state and calculation methods. Established models and research challengers stay identifiable, with shared simulated paths connecting related outcomes.',
    checks: ['Represent sport-specific availability, timing and opportunity.', 'Check consistency between team and player outcomes.', 'Separate an experimental result from permission to replace the established model.'],
    link: 'coherence', linkText: 'Read about coherent calculations →'
  },
  publish: {
    label: '04 / Visibility', title: 'Show the output with its status and limits.',
    copy: 'Dashboards bring game state, estimates and operating context together. A deliberate hold, a stale input and a failed worker need different explanations.',
    checks: ['Keep data age, missing inputs and research labels visible.', 'Recheck validity before eligible research notifications are submitted.', 'Treat provider acceptance and actual phone receipt as different facts.'],
    link: 'visibility', linkText: 'Read about visibility and alerts →'
  },
  review: {
    label: '05 / Feedback', title: 'Check the outcome—and the operating path.',
    copy: 'Later results support evaluation, while replay and health checks support investigation. Changes need their own evidence and a recovery path.',
    checks: ['Compare forecasts with retained outcomes and declared references.', 'Investigate expected work that produced no output.', 'Verify a change before removing its recovery point.'],
    link: 'changes', linkText: 'Read about verification and recovery →'
  }
};

const element = id => document.getElementById(id);
const stageButtons = [...document.querySelectorAll('[data-stage]')];
const shotButtons = [...document.querySelectorAll('[data-shot]')];

function selectStage(key) {
  const stage = stages[key];
  if (!stage) return;
  stageButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.stage === key)));
  element('stage-label').textContent = stage.label;
  element('stage-title').textContent = stage.title;
  element('stage-copy').textContent = stage.copy;
  element('stage-link').href = 'engineering.html#' + stage.link;
  element('stage-link').textContent = stage.linkText;
  const items = stage.checks.map(text => {
    const item = document.createElement('li');
    item.textContent = text;
    return item;
  });
  element('stage-checks').replaceChildren(...items);
}

stageButtons.forEach(button => button.addEventListener('click', () => selectStage(button.dataset.stage)));
document.querySelectorAll('[data-print]').forEach(button => {
  button.addEventListener('click', () => window.print());
});

const menuToggle = document.querySelector('.menu-toggle');
const navigation = element('primary-navigation');
if (menuToggle && navigation) {
  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    navigation.dataset.open = String(open);
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    navigation.dataset.open = 'false';
  }));
  navigation.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      menuToggle.setAttribute('aria-expanded', 'false');
      navigation.dataset.open = 'false';
      menuToggle.focus();
    }
  });
}

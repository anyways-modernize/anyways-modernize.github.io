const MS_PER_WEEK = 7 * 24 * 60 * 60 * 1000;
const ROTATION_START = new Date(Date.UTC(2026, 5, 1));
const QUESTS_URL = '/data/weeklyquests.json';

function getUtcMonday(date) {
  const utcDate = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const day = utcDate.getUTCDay();
  const daysSinceMonday = day === 0 ? 6 : day - 1;

  utcDate.setUTCDate(utcDate.getUTCDate() - daysSinceMonday);
  return utcDate;
}

function getQuestIndex(date, questCount) {
  const currentWeek = getUtcMonday(date);
  const firstWeek = getUtcMonday(ROTATION_START);
  const weeksSinceStart = Math.floor((currentWeek - firstWeek) / MS_PER_WEEK);

  return ((weeksSinceStart % questCount) + questCount) % questCount;
}

function isValidQuest(quest) {
  return quest && typeof quest.text === 'string' && typeof quest.url === 'string';
}

const SAVED = 'quest';                                      // the week in which this visitor accepted the quest, kept in their own browser only

function renderQuest(questElement, quest) {
  const board = questElement.closest('.quest');
  const stamp = board.querySelector('.stamp');
  const week = getUtcMonday(new Date()).toISOString().slice(0, 10);
  const site = new URL(quest.url).hostname.replace(/^www\./, '');
  const complete = (now) => {
    board.classList.add('done');
    board.classList.toggle('now', now);
    stamp.innerHTML = 'Quest<br>complete!';
  };

  questElement.textContent = quest.text;
  board.querySelector('#quest-site').textContent = quest.url;

  const accept = (event) => {
    if (event.type === 'auxclick' && event.button !== 1) return;
    if (board.classList.contains('done')) return;
    try { localStorage.setItem(SAVED, week); } catch { /* private window */ }
    setTimeout(() => complete(true), 150);                    // after the click, so the link still opens
  };

  board.querySelectorAll('#quest-site, #quest-accept').forEach((link) => {
    link.href = quest.url;
    link.addEventListener('click', accept);
    link.addEventListener('auxclick', accept);
  });
  board.querySelector('#quest-accept').setAttribute('aria-label', `Accept quest: visit ${site} (new tab)`);

  let saved = null;
  try { saved = localStorage.getItem(SAVED); } catch { /* private window */ }
  if (saved === week) complete(false);                        // a new week brings a new quest
}

async function loadQuests() {
  const response = await fetch(QUESTS_URL, { cache: 'no-store' });

  if (!response.ok) {
    throw new Error(`Failed to load quests: ${response.status}`);
  }

  const quests = await response.json();

  if (!Array.isArray(quests) || quests.length === 0 || !quests.every(isValidQuest)) {
    throw new Error('Weekly quest data is invalid.');
  }

  return quests;
}

const questElement = document.getElementById('quest-text');

if (questElement) {
  loadQuests()
    .then((quests) => {
      const quest = quests[getQuestIndex(new Date(), quests.length)];

      renderQuest(questElement, quest);
    })
    .catch((error) => {
      console.error(error);
      questElement.textContent = 'Weekly quest is unavailable right now.';
      questElement.closest('.quest').classList.add('lost');
    });
}

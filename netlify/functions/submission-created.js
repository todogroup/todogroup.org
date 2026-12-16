const FORM_NAME = 'agentic-ai-show-and-tell';
const REPO = 'todogroup/working-groups';
const LABELS = ['agentic-ai-ospo'];
const REVIEW_TEAM = '@todogroup/chairs-aiagents-wg';

function clean(value, max) {
  return String(value ?? '')
    .replace(/\r\n?/g, '\n')
    .replace(/@(?=[A-Za-z0-9])/g, '@​')
    .trim()
    .slice(0, max);
}

function section(heading, value) {
  return value ? `### ${heading}\n${value}\n` : '';
}

function buildIssue(data) {
  const title = clean(data.title, 150).replace(/\n/g, ' ');
  const body = [
    section('Topic', clean(data.topic, 100)),
    section('What would you like to share?', clean(data.summary, 5000)),
    section('Takeaways for OSPO practitioners', clean(data.takeaways, 3000)),
    section('Related links', clean(data.links, 2000)),
    section('Preferred timing', clean(data.timing, 200)),
    `### Review Team\n${REVIEW_TEAM}\n`,
  ].filter(Boolean).join('\n');
  return { title: `Show and tell proposal: ${title}`, body, labels: LABELS };
}

exports.handler = async (event) => {
  const { payload } = JSON.parse(event.body || '{}');
  if (!payload || payload.form_name !== FORM_NAME) return { statusCode: 200 };

  const token = process.env.AGENTICAI_WG_ISSUES_GITHUB;
  if (!token) throw new Error('AGENTICAI_WG_ISSUES_GITHUB is not set');

  const response = await fetch(`https://api.github.com/repos/${REPO}/issues`, {
    method: 'POST',
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'todogroup.org',
      'X-GitHub-Api-Version': '2022-11-28',
    },
    body: JSON.stringify(buildIssue(payload.data || {})),
  });

  if (!response.ok) throw new Error(`GitHub issue creation failed: ${response.status} ${await response.text()}`);
  return { statusCode: 200 };
};

exports.buildIssue = buildIssue;

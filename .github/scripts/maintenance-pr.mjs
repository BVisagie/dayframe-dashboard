import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { appendFileSync, mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const temporary = mkdtempSync(join(tmpdir(), 'dayframe-maintenance-'));
try {
  const kind = process.env.MAINTENANCE_KIND;
  const repository = process.env.GITHUB_REPOSITORY;
  if (!['skill', 'bootstrap'].includes(kind ?? '') || !repository || !/^[\w.-]+\/[\w.-]+$/.test(repository) || !process.env.GH_TOKEN) throw new Error();
  const candidate = process.env.BOOTSTRAP_CANDIDATE ?? '';
  if (kind === 'bootstrap' && !/^6\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(candidate)) throw new Error();
  const revision = kind === 'skill' ? createHash('sha256').update(readFileSync('.agents/skills/frontend-design/SKILL.md')).update(readFileSync('.agents/skills/frontend-design/LICENSE.txt')).digest('hex').slice(0, 12) : candidate;
  const branch = `maintenance/${kind === 'skill' ? 'frontend-design' : 'bootstrap'}-${revision}`;
  /** @param {string} command @param {string[]} args */
  const run = (command, args) => {
    const result = spawnSync(command, args, { encoding: 'utf8', timeout: 120_000, maxBuffer: 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] });
    if (result.status !== 0 || result.error) throw new Error();
    return result.stdout;
  };
  /** @param {string} path @param {string} field */
  const list = (path, field) => run('gh', ['api', '--paginate', path, '--jq', `.[].${field}`]).split('\n');
  // Actions may not open pull requests here, so each candidate gets a pushed branch and a tracking issue.
  // A branch or issue left by an earlier run, including a closed issue, is reused rather than recreated.
  const branchExists = list(`repos/${repository}/git/matching-refs/heads/${branch}`, 'ref').includes(`refs/heads/${branch}`);
  let title = `Sync canonical frontend design skill ${revision}`;
  let body = 'Updates the unmodified canonical skill and licence and records their upstream revision.\n\n- [ ] Review upstream changes and licence provenance.\n- [ ] Require CI and the trusted full-history secret check on the pull request.\n';
  if (kind === 'bootstrap') {
    if (JSON.parse(readFileSync('package.json', 'utf8')).dependencies.bootstrap !== candidate) throw new Error();
    title = `Upgrade Bootstrap to ${candidate}`;
    body = `Pins Bootstrap ${candidate} for a dedicated upgrade review. The branch still requires implementation and visual review before merge.\n\n- [ ] Review every entry in the feature map against the release.\n- [ ] Record renamed tokens, adopted components, removed workarounds and the custom CSS footprint.\n- [ ] Run \`npm run check\`, \`npm test\`, \`npm run build\` and the fast \`npm run test:browser\`; require CI and the trusted full-history secret check on the pull request.\n- [ ] Manually review affected controls and themes. Additional browser engines and viewport cases are optional developer checks.\n- [ ] Keep the CSS browser target at Bootstrap's support floor.\n`;
  }
  if (branchExists) {
    console.log('The maintenance branch already exists; it is unchanged.');
  } else {
    const paths = kind === 'skill' ? ['.agents/skills/frontend-design/SKILL.md', '.agents/skills/frontend-design/LICENSE.txt', '.agents/skills/frontend-design/UPSTREAM.md'] : ['package.json', 'package-lock.json', 'docs/bootstrap-log.md', 'docs/roadmap.md'];
    if (kind === 'bootstrap') {
      appendFileSync('docs/bootstrap-log.md', `\n## ${candidate} — review pending\n\nCandidate pin prepared by the weekly registry check. Before merge, record token\nchanges, component adoption, workarounds and the app CSS footprint, and review\nthe feature map. Run \`npm run check\`, \`npm test\`, \`npm run build\` and the fast\n\`npm run test:browser\`, and manually review affected controls and themes.\nRequire CI and the trusted full-history secret check on this candidate.\nAdditional browser engines and viewport cases are optional developer checks.\n`);
      const roadmap = readFileSync('docs/roadmap.md', 'utf8');
      const marker = '### Feature map\n';
      if (!roadmap.includes(marker)) throw new Error();
      writeFileSync('docs/roadmap.md', roadmap.replace(marker, `${marker}\nBootstrap \`${candidate}\` upgrade review is pending. Review every mapping below\nbefore merging the candidate pin.\n`));
    }
    run('git', ['switch', '-c', branch]);
    run('git', ['add', '--', ...paths]);
    run('git', ['-c', 'user.name=Dayframe automation', '-c', 'user.email=automation@users.noreply.github.com', 'commit', '-m', title]);
    const authorization = Buffer.from(`x-access-token:${process.env.GH_TOKEN}`).toString('base64');
    run('git', ['-c', `http.https://github.com/.extraheader=AUTHORIZATION: basic ${authorization}`, 'push', `https://github.com/${repository}.git`, `HEAD:refs/heads/${branch}`]);
    console.log('Pushed a dedicated maintenance branch.');
  }
  if (list(`repos/${repository}/issues?state=all&per_page=100`, 'title').includes(title)) {
    console.log('A maintenance issue already exists; it is unchanged.');
  } else {
    const file = join(temporary, 'body.md');
    writeFileSync(file, `${body}\nOpen the pull request from [\`${branch}\`](https://github.com/${repository}/compare/main...${branch}?expand=1). A pull request opened by a maintainer runs CI and the privacy check automatically.\n`);
    run('gh', ['issue', 'create', '--repo', repository, '--title', title, '--body-file', file]);
    console.log('Opened a maintenance issue.');
  }
} catch {
  console.error('Maintenance preparation failed. Review the run securely.');
  process.exitCode = 1;
} finally { rmSync(temporary, { recursive: true, force: true }); }

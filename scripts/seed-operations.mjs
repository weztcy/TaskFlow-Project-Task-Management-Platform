import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { crc32 } from 'node:zlib';
import { portfolios, staff } from './seed-catalog.mjs';

const colors = ['#e8dcd1', '#e8dff3', '#dbe9e6', '#f4dfd9', '#dce7f4', '#f3e5c9'];
const projectColors = ['#e7e2fa', '#dff0e9', '#faebd7', '#e0eafa'];
const teamStyle = {
  studio: ['palette', 'Design', 'Content', 'Research'],
  product: ['phone', 'Development', 'QA', 'Release'],
  delivery: ['sparkles', 'Delivery', 'Enablement', 'Planning'],
  operations: ['megaphone', 'Operations', 'Support', 'Quality'],
  finance: ['sparkles', 'Finance', 'Controls', 'Reporting'],
};
const invited = [
  ['Irene Cahyadi', 'Luis Romero', 'Nora Bailey', 'Ari Wijaya', 'Leila Osman', 'Ben Wallace'],
  ['Mateo Cruz', 'Imani Okafor', 'Rizky Utama', 'Jade Nguyen', 'Wen Lin', 'Ella Weber'],
  ['Nabil Farouk', 'Eva Klein', 'Mila Anders', 'Oscar Toh', 'Dewi Saraswati', 'Felix Meyer'],
];
const roles = ['Administrator', 'Project Manager', 'Team Member'];
const slug = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const email = (name) => `${slug(name).replaceAll('-', '.')}@atlasrow.example`;
const digest = (value) => createHash('sha256').update(value).digest('hex');
const stableId = (kind, ...parts) => `atlas-${kind}-${digest(parts.join('/')).slice(0, 20)}`;
const leadIds = ['dimas-pratama', 'sarah-wilson', 'alex-morgan'];
const day = 86400000;

function randomFor(key) {
  let state = parseInt(digest(key).slice(0, 8), 16);
  return (limit) => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return Math.floor((state / 4294967296) * limit);
  };
}

function taskStages(subject, team) {
  const build = { studio: 'Design', product: 'Implement', delivery: 'Prepare', operations: 'Set up', finance: 'Build' }[team];
  const review = { studio: 'Review', product: 'Test', delivery: 'Walk through', operations: 'Pilot', finance: 'Reconcile' }[team];
  return [
    {
      title: `Check the current ${subject}`, label: 2,
      detail: `Pull the last two cycles for ${subject} and compare where the teams had to make manual corrections. Bring the recurring exceptions to the handoff.`,
      steps: ['Gather the latest source material', 'Record discrepancies with their owners', 'Share the baseline with the project lead'],
      notes: [`The previous handoff for ${subject} is in last month's review pack. Use that version as the baseline.`, 'I’ve removed the duplicate examples. The remaining cases are ready to use.'],
    },
    {
      title: `Agree requirements for ${subject}`, label: 3,
      detail: `Set the acceptance criteria and name the person who will approve ${subject}. Document how the team will handle exceptions after handoff.`,
      steps: ['Draft acceptance criteria', 'Confirm the approver', 'Capture exceptions in the sign-off notes'],
      notes: [`Can we keep the edge cases for ${subject} in a separate section? They tend to get lost in the handoff.`, 'The acceptance criteria reflect the call. I left one scenario for the reviewer to confirm.'],
    },
    {
      title: `${build} ${subject}`, label: 1,
      detail: `Use the agreed criteria to deliver ${subject} in the shared review area. Include a standard case and an exception so the reviewer can compare both.`,
      steps: ['Prepare a first working version', 'Run the standard and exception cases', 'Post the version for sign-off'],
      notes: [`The first pass on ${subject} is ready. I’d like a second pair of eyes on the exception path before we hand it over.`, 'Both cases are documented now. I’ve marked the assumption that still needs sign-off.'],
    },
    {
      title: `${review} ${subject} with the receiving team`, label: 2,
      detail: `Verify ${subject} with the people who will run it day to day. Keep a short record of decisions and give any follow-up a named owner and due date.`,
      steps: ['Confirm the review sample', 'Walk through exceptions with the receiving team', 'Record the decision and owner'],
      notes: [`I can cover the walkthrough for ${subject}. Please send the example that required a manual correction.`, 'The main case passed. I’ve separated the follow-up so it can be tracked on its own.'],
    },
    {
      title: `Hand over ${subject}`, label: 3,
      detail: `Publish the approved version of ${subject}, identify where support questions should go and let the receiving team know when the change takes effect.`,
      steps: ['Publish the approved material', 'Confirm the support contact', 'Send the handoff to the receiving team'],
      notes: [`Please include the effective date when you share ${subject}; the receiving team is planning next week’s rota.`, 'Handoff sent. I’ve added the escalation contact to the shared notes.'],
    },
    {
      title: `Check first-week results for ${subject}`, label: 2,
      detail: `Compare the first week of ${subject} with the baseline and decide which issues need follow-up. Use support feedback alongside the operational figures.`,
      steps: ['Compare the first week with the baseline', 'Review feedback with the owner', 'Log follow-up actions'],
      notes: [`For the first-week review of ${subject}, please distinguish one-off questions from repeat problems.`, 'The owner has agreed to pick up the repeat issue in the next cycle.'],
    },
  ];
}

// The attachment endpoint accepts ZIP. Store the work notes and a CSV checkpoint log in a standard archive.
function zip(entries, date) {
  const local = [];
  const central = [];
  let offset = 0;
  const [year, month, dayOfMonth] = date.split('-').map(Number);
  const dosDate = ((year - 1980) << 9) | (month << 5) | dayOfMonth;
  for (const [name, content] of entries) {
    const filename = Buffer.from(name);
    const bytes = Buffer.from(content);
    const header = Buffer.alloc(30);
    header.writeUInt32LE(0x04034b50, 0);
    header.writeUInt16LE(20, 4);
    header.writeUInt16LE(dosDate, 12);
    header.writeUInt32LE(crc32(bytes), 14);
    header.writeUInt32LE(bytes.length, 18);
    header.writeUInt32LE(bytes.length, 22);
    header.writeUInt16LE(filename.length, 26);
    local.push(header, filename, bytes);

    const record = Buffer.alloc(46);
    record.writeUInt32LE(0x02014b50, 0);
    record.writeUInt16LE(20, 4);
    header.copy(record, 6, 4, 28);
    record.writeUInt32LE(offset, 42);
    central.push(record, filename);
    offset += header.length + filename.length + bytes.length;
  }
  const directory = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(directory.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...local, directory, end]);
}

export function buildOperations(now, loginHash, unavailableHash) {
  const calendar = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Bangkok', dateStyle: 'short' });
  const midnight = Date.parse(`${calendar.format(now)}T00:00:00+07:00`);
  const date = (offset) => new Date(midnight + offset * day + 12 * 3600000).toISOString().slice(0, 10);
  const at = (offset, hour = 10, minute = 0) => new Date(Math.min(now.getTime(), midnight + offset * day + (hour * 60 + minute) * 60000)).toISOString();
  const byTeam = {};
  const users = [];
  for (const [team, members] of Object.entries(staff)) {
    byTeam[team] = members.map(([name, title], index) => {
      const key = slug(name);
      const role = key === leadIds[0] ? roles[0] : (key === leadIds[1] || index === 2) ? roles[1] : roles[2];
      const profile = { id: `atlas-person-${key}`, name, email: email(name), role, color: colors[(users.length + index) % colors.length], title };
      users.push({ id: profile.id, email: profile.email, password_hash: leadIds.includes(key) ? loginHash : unavailableHash, profile });
      return profile;
    });
  }
  const [admin, manager, engineer] = leadIds.map((key) => users.find((u) => u.id === `atlas-person-${key}`).profile);
  const people = new Map(users.map(({ profile }) => [profile.id, profile]));
  const workspaces = portfolios.map((portfolio, w) => {
    const ws = { id: `atlas-row-${portfolio.key}`, name: portfolio.name, description: portfolio.description, version: 1 };
    const rows = { workspaces: [ws], workspace_members: [], projects: [], project_members: [], tasks: [], invitations: [], activities: [], activity_reads: [], attachments: [] };
    const files = [];
    const members = portfolio.teams.flatMap((team) => byTeam[team]);
    const workspaceRole = (person) => person.id === byTeam[portfolio.teams[0]][0].id && w > 0 ? roles[0] : person.role;
    rows.workspace_members = members.map((person) => ({ workspace_id: ws.id, user_id: person.id, role: workspaceRole(person) }));
    const chosenMembers = members.filter((person) => ![admin, manager, engineer].includes(person));
    const invitePeople = invited[w].map((name) => ({ email: email(name), role: roles[2] }));
    const invitations = [
      ...chosenMembers.filter((_, index) => (index + w) % 4 === 0).map((person) => ({ email: person.email, role: workspaceRole(person), status: 'Accepted' })),
      ...invitePeople.map((person, index) => ({ ...person, role: index === 1 ? roles[1] : person.role, status: ['Pending', 'Pending', 'Expired', 'Pending', 'Revoked', 'Expired'][index] })),
    ];
    for (const [index, invite] of invitations.entries()) {
      rows.invitations.push({ id: stableId('invite', ws.id, invite.email), workspace_id: ws.id, ...invite, token_hash: invite.status === 'Pending' || invite.status === 'Expired' ? digest(randomBytes(32)) : null, expires_at: at(invite.status === 'Pending' ? 0 : -(3 + index * 2)) });
      if (invite.status === 'Pending') rows.invitations.at(-1).expires_at = new Date(now.getTime() + (3 + index % 4) * day).toISOString();
    }

    portfolio.projects.forEach(([name, projectStatus, team, purpose, constraint, deliverables], p) => {
      const projectId = `atlas-${portfolio.key}-${String(p + 1).padStart(2, '0')}-${slug(name)}`;
      const random = randomFor(projectId);
      const [icon, ...labels] = teamStyle[team];
      const projectStart = { Active: -32 - random(12), Planning: -12, 'On Hold': -51, Completed: -72 - random(20), Cancelled: -59 }[projectStatus];
      const projectDue = { Active: 18 + random(30), Planning: 46 + random(21), 'On Hold': 22, Completed: -5 - random(18), Cancelled: -19 }[projectStatus];
      const primary = byTeam[team];
      const core = Array.from({ length: 6 + p % 2 }, (_, index) => primary[(p * 3 + index) % primary.length]);
      const partners = portfolio.teams.filter((group) => group !== team).flatMap((group, index) => {
        const offset = (p * 3 + index * 2) % byTeam[group].length;
        return [byTeam[group][offset], byTeam[group][(offset + 1) % byTeam[group].length]];
      });
      const projectPeople = [...new Set([admin, ...(p % 4 !== 3 ? [manager] : []), ...(p < 2 || p === 5 ? [engineer] : []), ...core, ...partners])];
      const priority = ['High', 'High', 'Medium', 'Urgent', 'Medium', 'Medium', 'Low', 'High', 'Low'][p];
      const project = { id: projectId, name, description: purpose, color: projectColors[p % projectColors.length], icon, status: projectStatus, start: date(projectStart), due: date(projectDue), members: projectPeople.map((person) => person.id), priority };
      rows.projects.push({ id: projectId, workspace_id: ws.id, data: project });
      rows.project_members.push(...project.members.map((user_id) => ({ project_id: projectId, user_id })));

      const addActivity = (task, actor, message, timestamp, key) => {
        const id = stableId('event', task.id, key);
        rows.activities.push({ id, workspace_id: ws.id, user_id: actor.id, task_id: task.id, text: message, created_at: timestamp });
        for (const person of [...new Set([admin, manager, engineer, actor])]) {
          if (project.members.includes(person.id) && (person.id === actor.id || random(100) < 57)) {
            rows.activity_reads.push({ activity_id: id, user_id: person.id });
          }
        }
      };

      deliverables.forEach((subject, d) => {
        const stages = taskStages(subject, team).slice(0, (d + p) % 7 === 0 ? 4 : (d + p) % 3 === 0 ? 6 : 5);
        const recent = projectStatus === 'Active' && d < 4;
        const kickoff = recent ? -13 - random(9) : projectStart + random(projectStatus === 'Completed' ? 20 : 10);
        const completedSteps = { Active: recent ? 1 + random(3) : 2 + random(stages.length - 1), Planning: d < 3 ? 1 : 0, 'On Hold': 1 + random(2), Completed: stages.length, Cancelled: d < 4 ? 1 + random(2) : 0 }[projectStatus];
        const workOwner = core[(d + p) % core.length];
        const reviewer = core[(d + p + 2) % core.length];
        const addAttachment = d % 3 === 0 || recent;
        stages.forEach((stage, s) => {
          const id = stableId('task', projectId, subject, stage.title);
          const activeStep = s === completedSteps && ['Active', 'Planning', 'On Hold'].includes(projectStatus);
          const taskStatus = s < completedSteps ? 'Completed' : activeStep && (projectStatus !== 'Planning' || d < 3) ? (d + p) % 3 === 0 ? 'Review' : 'In Progress' : 'To Do';
          const owner = p < 4 && d < 3 && s === completedSteps ? [admin, manager, engineer][d] : [workOwner, reviewer, ...partners][(s + d) % (2 + partners.length)];
          const created = Math.min(0, kickoff + s * (recent ? 3 : 4) + random(3));
          const finish = taskStatus === 'Completed' ? Math.min(projectStatus === 'Completed' || projectStatus === 'Cancelled' ? projectDue : 0, created + 2 + random(6)) : null;
          const start = taskStatus === 'To Do' && projectStatus !== 'Cancelled' ? Math.max(created, Math.min(projectDue - 2, -2 + s * 2 + random(7))) : Math.min(finish ?? 0, created + random(2));
          const deadline = Math.max(start, Math.min(projectDue, start + 3 + random(12)));
          const taskPriority = ['Low', 'Medium', 'Medium', 'Medium', 'High', 'High', 'Urgent'][random(7)];
          const assignee = taskStatus === 'To Do' && d > 3 && random(9) === 0 ? '' : (project.members.includes(owner.id) ? owner.id : workOwner.id);
          const archived = taskStatus === 'Completed' && !recent && d > 1 && (projectStatus === 'Cancelled' || random(27) === 0);
          const task = { id, projectId, title: stage.title, description: `${stage.detail}\n\n${constraint}`, assignee, status: taskStatus, priority: taskPriority, start: date(start), due: date(deadline), label: labels[stage.label - 1], createdAt: at(created, 9, random(55)), subtasks: [], comments: [] };
          if (finish !== null) task.completedAt = at(finish, 15, random(55));
          if (archived) task.archived = true;
          const done = { 'To Do': 0, 'In Progress': 1, Review: 2, Completed: 3 }[taskStatus];
          task.subtasks = stage.steps.map((title, step) => ({ id: stableId('step', id, title), title, done: step < done }));
          const actor = people.get(task.assignee) || workOwner;
          if (taskStatus !== 'To Do' || random(3) === 0) {
            const commentAt = Math.min(finish ?? 0, created + 1);
            task.comments.push({ id: stableId('comment', id, 0), user: reviewer.id, body: stage.notes[0], at: at(commentAt, 10, random(59)) });
            if (taskStatus === 'Review' || (taskStatus === 'Completed' && random(3) !== 0)) {
              task.comments.push({ id: stableId('comment', id, 1), user: actor.id, body: d % 5 === 0 ? constraint : stage.notes[1], at: at(Math.min(finish ?? 0, commentAt + 1), 13, random(59)) });
            }
          }
          rows.tasks.push({ id, project_id: projectId, assignee: task.assignee || null, data: task });

          addActivity(task, workOwner, `${workOwner.name.split(' ')[0]} created “${task.title}”`, task.createdAt, 'created');
          if ((taskStatus === 'Completed' && s === completedSteps - 1 && d % 3 === 0) || (activeStep && d % 2 === 0)) {
            const action = taskStatus === 'Completed' ? 'completed' : taskStatus === 'Review' ? 'requested review on' : taskStatus === 'In Progress' ? 'started' : 'scheduled';
            const timestamp = task.completedAt || at(Math.min(0, created + 2), 11, random(59));
            addActivity(task, actor, `${actor.name.split(' ')[0]} ${action} “${task.title}”`, timestamp, 'status');
          }
          if (task.comments.length && d % 4 === 0 && s === 0) {
            const comment = task.comments[0];
            addActivity(task, reviewer, `${reviewer.name.split(' ')[0]} commented on “${task.title}”`, comment.at, 'comment');
          }

          const attachmentStage = Math.min(completedSteps, stages.length - 1);
          if (addAttachment && s === attachmentStage) {
            const attachmentId = stableId('file', id);
            const storageKey = `${randomUUID()}.zip`;
            const timestamp = task.comments.at(-1)?.at || task.createdAt;
            const csv = ['checkpoint,state,owner,planned_due', ...task.subtasks.map((step) => `${step.title},${step.done ? 'Complete' : 'Open'},${actor.name},${task.due}`)].join('\r\n');
            const bytes = zip([
              ['handoff.md', `# ${task.title}\n\nProject: ${name}\nOwner: ${actor.name}\nStatus: ${taskStatus}\nTarget: ${task.due}\n\n${task.description}\n\n${task.comments.map((comment) => `${people.get(comment.user).name}: ${comment.body}`).join('\n\n')}\n`],
              ['checkpoints.csv', csv],
            ], timestamp.slice(0, 10));
            rows.attachments.push({ id: attachmentId, task_id: id, user_id: actor.id, name: `${slug(subject)}-handoff.zip`, mime: 'application/zip', size: bytes.length, storage_key: storageKey, created_at: timestamp });
            files.push({ key: storageKey, bytes });
          }
        });
      });
    });
    return { id: ws.id, rows, files };
  });
  return { users, workspaces };
}

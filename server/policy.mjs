import { isDeepStrictEqual } from 'node:util';
export class HttpError extends Error { constructor(status,message){super(message);this.status=status;} }
const same=isDeepStrictEqual;
export function authorizeWorkspace(before,after,userId,role){
 const admin=role==='Administrator';const manager=admin||role==='Project Manager';
 if(!manager && (before.name!==after.name||before.description!==after.description))throw new HttpError(403,'Only an administrator can change workspace settings.');
 if(!admin && (!same(before.people,after.people)||before.name!==after.name||before.description!==after.description))throw new HttpError(403,'Only an administrator can manage workspace members and settings.');
 if(!after.people.some(p=>p.role==='Administrator'))throw new HttpError(400,'A workspace must keep at least one administrator.');
 const people=new Set(before.people.map(p=>p.id));
 if(after.people.some(p=>!people.has(p.id)))throw new HttpError(400,'Members must join using an invitation.');
 if(!manager && !same(before.projects,after.projects))throw new HttpError(403,'Only project managers can change projects.');
 for(const p of after.projects){if(p.members.some(id=>!after.people.some(u=>u.id===id)))throw new HttpError(400,'Project members must belong to the workspace.');}
 if(!manager && !same(before.invitations,after.invitations))throw new HttpError(403,'Only managers can create invitations.');
 if(!admin && after.invitations.some(i=>i.role==='Administrator'&&!before.invitations.some(x=>x.id===i.id)))throw new HttpError(403,'Only administrators can invite administrators.');
 for(const t of before.tasks){if(!after.tasks.some(n=>n.id===t.id)&&!manager)throw new HttpError(403,'Only managers can delete tasks.');}
 for(const t of after.tasks){
  const project=after.projects.find(p=>p.id===t.projectId);if(!project)throw new HttpError(400,'Task project not found.');
  if(t.assignee&&!project.members.includes(t.assignee))throw new HttpError(400,'Assignee must be a project member.');
  const old=before.tasks.find(x=>x.id===t.id);
  for(const c of t.comments){const previous=old?.comments.find(x=>x.id===c.id);if(!previous&&c.user!==userId)throw new HttpError(403,'Comments must use your own identity.');if(previous&&previous.user!==userId&&!same(previous,c))throw new HttpError(403,'You can only edit your own comments.');}
  if(!manager){
   if(!project.members.includes(userId))throw new HttpError(403,'Join this project before editing its tasks.');
   if(!old) {if(t.assignee && t.assignee!==userId)throw new HttpError(403,'Only managers can assign tasks to another member.');}
   else if(!same(old,t)){
    const allowed=['comments','subtasks','createdAt','completedAt'];if(old.assignee===userId)allowed.push('title','description','status','priority','start','due','label');
    const without=obj=>Object.fromEntries(Object.entries(obj).filter(([k])=>!allowed.includes(k)));
    if(!same(without(old),without(t)))throw new HttpError(403,'You do not have permission to make this task change.');
    for(const c of t.comments){const prev=old.comments.find(x=>x.id===c.id);if(!prev&&c.user!==userId)throw new HttpError(403,'Comments must use your own identity.');if(prev&&prev.user!==userId&&!same(prev,c))throw new HttpError(403,'You can only edit your own comments.');}
    for(const c of old.comments){if(!t.comments.some(x=>x.id===c.id)&&c.user!==userId)throw new HttpError(403,'You can only delete your own comments.');}
   }
  }
 }
 return true;
}

export type Status = 'To Do' | 'In Progress' | 'Review' | 'Completed';
export type Priority = 'Low' | 'Medium' | 'High' | 'Urgent';
export type Person = { id: string; name: string; email: string; role: string; color: string; title?: string };
export type Project = { id: string; name: string; description: string; color: string; icon: string; status: string; start?:string; due: string; members: string[]; priority: Priority };
export type Task = { id: string; title: string; description: string; projectId: string; assignee: string; status: Status; priority: Priority; start?:string; due: string; label: string; archived?: boolean; createdAt?:string; completedAt?:string; subtasks: {id:string;title:string;done:boolean}[]; comments: {id:string;user:string;body:string;at:string}[] };
export type Activity = { id: string; text: string; at: string; user: string; taskId?: string; read?: boolean };
export type Workspace = {id:string;name:string;description:string;people:Person[];projects:Project[];tasks:Task[];activities:Activity[];invitations:{id:string;email:string;role:string;status:string}[];version?:number};
export type Store = { currentWorkspace: string; user: Person; workspaces: Workspace[] };
export const statuses:Status[] = ['To Do','In Progress','Review','Completed'];
export const priorities:Priority[] = ['Low','Medium','High','Urgent'];
export const uid = () => crypto.randomUUID();
export const today = () => new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Bangkok'});
export const initials = (s:string) => s.split(' ').slice(0,2).map(x=>x[0]).join('');
export const shortDate = (s:string) => s ? new Date(s+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric'}) : 'No deadline';
export const percent = (tasks:Task[]) => tasks.length ? Math.round(tasks.filter(t=>t.status==='Completed').length/tasks.length*100) : 0;
const people:Person[] = [
 {id:'dimas',name:'Dimas Pratama',email:'dimas@example.com',role:'Administrator',color:'#e8dcd1',title:'Product Designer'},
 {id:'sarah',name:'Sarah Wilson',email:'sarah@example.com',role:'Project Manager',color:'#e8dff3',title:'Product Manager'},
 {id:'alex',name:'Alex Morgan',email:'alex@example.com',role:'Team Member',color:'#dbe9e6',title:'Frontend Developer'},
 {id:'olivia',name:'Olivia Chen',email:'olivia@example.com',role:'Team Member',color:'#f4dfd9',title:'Brand Designer'},
 {id:'james',name:'James Miller',email:'james@example.com',role:'Team Member',color:'#dce7f4',title:'Backend Developer'}
];
const projects:Project[] = [
 {id:'website',name:'Website Redesign',description:'A fresh digital experience for our next chapter.',color:'#e7e2fa',icon:'sparkles',status:'Active',due:'2026-11-24',members:people.map(p=>p.id),priority:'High'},
 {id:'mobile',name:'Mobile App',description:'Making everyday moments a little more effortless.',color:'#dff0e9',icon:'phone',status:'Active',due:'2026-12-08',members:['dimas','alex','sarah','james'],priority:'High'},
 {id:'brand',name:'Brand Identity',description:'Building a brand that feels unmistakably us.',color:'#faebd7',icon:'palette',status:'Active',due:'2026-11-28',members:['dimas','sarah','olivia'],priority:'Medium'},
 {id:'marketing',name:'Q4 Marketing',description:'Thoughtful campaigns. Meaningful connections.',color:'#e0eafa',icon:'megaphone',status:'Planning',due:'2026-12-15',members:['dimas','sarah','olivia'],priority:'Medium'}
];
export function seed():Store {
 const specs: [string,string,string,Status,Priority,string,string][] = [
 ['Design homepage wireframes','website','dimas','In Progress','High','2026-11-09','Design'],
 ['Set up authentication flow','mobile','alex','In Progress','High','2026-11-10','Development'],
 ['Explore logo concepts','brand','olivia','Review','Medium','2026-11-11','Branding'],
 ['Review landing page copy','website','dimas','To Do','Medium','2026-11-12','Content'],
 ['Build reusable UI components','website','alex','In Progress','High','2026-11-13','Development'],
 ['Create social media templates','marketing','olivia','To Do','Low','2026-11-15','Design'],
 ['Finalize color palette','brand','dimas','Completed','Medium','2026-11-06','Branding'],
 ['Conduct stakeholder interviews','website','sarah','Completed','High','2026-11-04','Research'],
 ['Map the onboarding journey','mobile','dimas','To Do','Medium','2026-11-14','Design'],
 ['Document API endpoints','mobile','james','Review','High','2026-11-12','Development'],
 ['Audit current website','website','sarah','Completed','Medium','2026-11-02','Research'],
 ['Define brand personality','brand','sarah','Completed','Medium','2026-11-03','Branding'],
 ['Prepare campaign brief','marketing','sarah','Completed','Medium','2026-11-05','Content'],
 ['Fix navigation on mobile','website','alex','To Do','Urgent','2026-11-07','Development'],
 ['Build project database schema','mobile','james','Completed','High','2026-11-06','Development'],
 ['Review accessibility checklist','website','dimas','Review','Medium','2026-11-10','Design']
 ];
 return {currentWorkspace:'studio',user:people[0],workspaces:[{id:'studio',name:'Studio Workspace',description:'A little structure. A lot of great work.',people,projects,tasks:specs.map((s,i)=>({id:`TF-${101+i}`,title:s[0],description:'Let’s create something thoughtful, useful, and easy to use. Keep the project goals and our users at the center of every decision.',projectId:s[1],assignee:s[2],status:s[3],priority:s[4],due:s[5],label:s[6],createdAt:'2026-11-01T08:00:00Z',completedAt:s[3]==='Completed'?s[5]+'T08:00:00Z':undefined,subtasks:i===0?[{id:'s1',title:'Explore layout directions',done:true},{id:'s2',title:'Create desktop wireframes',done:true},{id:'s3',title:'Adapt for mobile',done:false}]:[],comments:i===0?[{id:'c1',user:'sarah',body:'Love the direction so far. Let’s keep the navigation simple and give the content a little room to breathe.',at:'2026-11-09T08:30:00Z'}]:[]})),activities:[
 {id:'a1',text:'Sarah completed “Conduct stakeholder interviews”',user:'sarah',at:'2026-11-09T07:10:00Z',taskId:'TF-108'},
 {id:'a2',text:'Alex started “Build reusable UI components”',user:'alex',at:'2026-11-09T06:45:00Z',taskId:'TF-105'},
 {id:'a3',text:'Olivia added a comment to “Explore logo concepts”',user:'olivia',at:'2026-11-09T05:30:00Z',taskId:'TF-103'}
 ],invitations:[]}]};
}

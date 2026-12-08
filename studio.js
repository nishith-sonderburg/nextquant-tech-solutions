const el = id => document.getElementById(id);
const jarvis = el('jarvis');
el('openJarvis').onclick = () => jarvis.showModal();
el('closeJarvis').onclick = () => jarvis.close();
const services = [
  ['AI workflows', /\b(ai|automation|automate|document|invoices?|approval|review)\b/i, 'Choose a representative input and define which decisions a person must approve.'],
  ['Commerce systems', /\b(shop|store|orders?|commerce|checkout|selling|catalog)\b/i, 'Trace one order through checkout and fulfillment, including one failed payment.'],
  ['SaaS platforms', /\b(saas|subscription|tenant|onboarding)\b/i, 'Start with one tenant, one role and the first action that delivers value.'],
  ['Software products', /\b(api|software|application|app|dashboard|internal|tool)\b/i, 'Name the user and the task they should complete in the first release.']
];
function message(text, user=false, action){
  const p=document.createElement('p');
  p.className=user?'visitor':'guide';
  p.textContent=text;
  if(action){
    const a=document.createElement('a');
    a.href=action[1]; a.textContent=action[0]; a.className='textlink';
    a.onclick=()=>{jarvis.close();requestAnimationFrame(()=>document.querySelector(action[1]).focus({preventScroll:true}));};
    p.append(document.createElement('br'),a);
  }
  el('messages').append(p); el('messages').scrollTop=el('messages').scrollHeight;
}
function answer(text){
  text=text.trim(); if(!text)return;
  message(text,true);
  const match=services.find(s=>s[1].test(text));
  if(/invoice|outreach|revenue|prospect|pipeline|morning brief|desktop|local model/i.test(text))message('Desktop JARVIS can research a public GitHub organization, prepare a proposal or outreach draft, format an invoice draft and summarize due follow-ups. The private workspace runs on your laptop.',false,['Explore desktop JARVIS','#deeptech']);
  else if(/deep.?tech|type.?vii|type.?7|orbital|civilization/i.test(text))message('The Type VII observatory is a speculative interface. The working prototypes below it cover laptop inference, queue simulation and human review.',false,['Explore deep tech','#deeptech']);
  else if(/remote|delivery|timezone|process|handover/i.test(text))message('Start with a written scope. Each milestone has an owner, a demo and a recorded decision. The handbook outlines the handover.',false,['View handbook','#studio']);
  else if(/career|hire|jobs|opening/i.test(text))message('There are currently no roles listed on the site. The studio section links to the public project.',false,['Explore studio','#studio']);
  else if(/cost|pric|budget|timeline/i.test(text))message('A quote needs scope, integrations and an acceptance criterion. Capture those in a project brief first.',false,['Prepare brief','#brief']);
  else if(/lab|simulat/i.test(text))message('Pick a workload and adjust its workers. The lab models one minute of demand and reports completed requests and backlog.',false,['Open lab','#lab']);
  else if(/brief|contact|start a project/i.test(text))message('Choose a focus and describe the first release. The brief builder creates a downloadable handoff document.',false,['Open brief builder','#brief']);
  else if(match){el('track').value=match[0]; message(match[0]+' looks like a fit. '+match[2]+' I selected this focus in your brief.',false,['Continue to brief','#brief']);}
  else message('Which workflow is closest: document automation, checkout, a subscription product, or an internal tool? Pick one to get a suggested starting point.');
}
document.querySelectorAll('.chips button').forEach(btn=>btn.onclick=()=>answer(btn.textContent));
el('ask').onsubmit=e=>{e.preventDefault();answer(el('question').value);el('question').value='';el('question').focus();};
el('briefForm').onsubmit=e=>{
  e.preventDefault();const goal=el('goal').value.trim();
  if(!goal){el('goal').focus();return;}
  const body=['NexaQuant | Project brief','', 'Focus: '+el('track').value,'First release: '+goal,'Success measure: '+(el('measure').value.trim()||'To define'),'','Discovery questions','Who will use this first?','What systems or data will it need?','Who approves the first release?'].join('\n');
  const url=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}));
  const a=document.createElement('a');a.href=url;a.download='NexaQuant-project-brief.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),10000);
  el('saved').textContent='Brief prepared for download.';
};

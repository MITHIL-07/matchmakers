import { useState } from "react";

const T = {
  teal:"#00C9A7",blue:"#3B82F6",purple:"#8B5CF6",
  bg:"#080C12",surf:"#0F1520",card:"#141B28",
  border:"rgba(255,255,255,0.07)",text:"#E8EDF5",muted:"#64748B",
  green:"#22C55E",yellow:"#EAB308",red:"#EF4444",orange:"#F97316",
};
const gd=`linear-gradient(135deg,${T.teal},${T.blue})`;

const G=({children})=>(<span style={{background:gd,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>{children}</span>);
const Pill=({children,color=T.teal})=>(<span style={{padding:"2px 10px",borderRadius:99,fontSize:10,fontWeight:700,background:color+"22",color,border:`1px solid ${color}44`,whiteSpace:"nowrap"}}>{children}</span>);

function Btn({children,onClick,full,sm,ghost,outline}){
  const base={cursor:"pointer",border:"none",fontFamily:"inherit",fontWeight:700,borderRadius:10,transition:"opacity .2s",display:"inline-flex",alignItems:"center",gap:6};
  const sz=sm?{padding:"5px 12px",fontSize:12}:{padding:"10px 22px",fontSize:14};
  const lk=ghost?{background:"rgba(255,255,255,0.05)",color:T.text,border:`1px solid ${T.border}`}:outline?{background:T.teal+"12",color:T.teal,border:`1px solid ${T.teal}55`}:{background:gd,color:"#fff"};
  return <button onClick={onClick} style={{...base,...sz,...lk,width:full?"100%":undefined,justifyContent:full?"center":undefined}}>{children}</button>;
}

function Inp({label,...p}){
  return(<div style={{marginBottom:14}}>
    {label&&<div style={{fontSize:10,fontWeight:700,color:T.muted,textTransform:"uppercase",letterSpacing:1.5,marginBottom:6}}>{label}</div>}
    <input {...p} style={{width:"100%",padding:"9px 13px",background:"rgba(255,255,255,0.04)",border:`1px solid ${T.border}`,borderRadius:10,color:T.text,fontSize:13,fontFamily:"inherit",outline:"none",boxSizing:"border-box"}}/>
  </div>);
}

function Bar({label,val}){
  return(<div style={{marginBottom:13}}>
    <div style={{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:5}}>
      <span>{label}</span><span style={{color:T.teal,fontWeight:700}}>{val}%</span>
    </div>
    <div style={{height:5,background:"rgba(255,255,255,0.06)",borderRadius:99,overflow:"hidden"}}>
      <div style={{width:`${val}%`,height:"100%",background:gd,borderRadius:99}}/>
    </div>
  </div>);
}

function Metric({icon,label,value,sub,color}){
  return(<div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:14,padding:"18px 20px"}}>
    <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
      <span style={{fontSize:18}}>{icon}</span>
      <span style={{fontSize:10,color:T.muted,textTransform:"uppercase",letterSpacing:1}}>{label}</span>
    </div>
    <div style={{fontSize:28,fontWeight:800,color:color||T.teal,letterSpacing:-1}}>{value}</div>
    <div style={{fontSize:12,color:T.green,marginTop:4}}>↑ {sub}</div>
  </div>);
}

function Card({title,action,onAction,children,glow}){
  return(<div style={{background:T.card,border:`1px solid ${glow?T.purple+"55":T.border}`,borderRadius:14,padding:22,boxShadow:glow?`0 0 24px ${T.purple}22`:"none"}}>
    {title&&<div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
      <span style={{fontSize:14,fontWeight:800}}>{title}</span>
      {action&&<span style={{fontSize:12,color:T.teal,cursor:"pointer",fontWeight:600}} onClick={onAction}>{action}</span>}
    </div>}
    {children}
  </div>);
}

function TRow({icon,title,meta,status,sc}){
  return(<div style={{display:"flex",alignItems:"center",gap:12,padding:"11px 0",borderBottom:`1px solid ${T.border}`}}>
    <div style={{width:36,height:36,borderRadius:10,background:T.teal+"15",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,flexShrink:0}}>{icon}</div>
    <div style={{flex:1,minWidth:0}}>
      <div style={{fontSize:13,fontWeight:700,marginBottom:2}}>{title}</div>
      <div style={{fontSize:11,color:T.muted}}>{meta}</div>
    </div>
    <Pill color={sc||T.green}>{status}</Pill>
  </div>);
}

function VCard({initials,name,meta,skills,score,sc}){
  return(<div style={{display:"flex",alignItems:"center",gap:12,padding:"12px",background:"rgba(255,255,255,0.02)",border:`1px solid ${T.border}`,borderRadius:12,marginBottom:10}}>
    <div style={{width:40,height:40,borderRadius:"50%",background:(sc||T.teal)+"22",color:sc||T.teal,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:13,flexShrink:0}}>{initials}</div>
    <div style={{flex:1,minWidth:0}}>
      <div style={{fontSize:13,fontWeight:700,marginBottom:3}}>{name}</div>
      {meta&&<div style={{fontSize:11,color:T.muted,marginBottom:4}}>{meta}</div>}
      <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>{skills.map(s=><Pill key={s} color={T.blue}>{s}</Pill>)}</div>
    </div>
    <div style={{textAlign:"center",marginRight:8}}>
      <div style={{fontSize:20,fontWeight:800,color:sc||T.teal}}>{score}%</div>
      <div style={{fontSize:9,color:T.muted}}>match</div>
    </div>
    <div style={{display:"flex",gap:6}}>
      <Btn sm outline>✓</Btn><Btn sm ghost>✕</Btn>
    </div>
  </div>);
}

function AiBadge(){
  return(<span style={{display:"inline-flex",alignItems:"center",gap:6,padding:"5px 12px",borderRadius:99,background:T.purple+"20",border:`1px solid ${T.purple}44`,fontSize:11,fontWeight:700,color:T.purple}}>
    <span style={{width:6,height:6,borderRadius:"50%",background:T.purple}}/>Gemini AI Active
  </span>);
}

function Sidebar({items,active,onChange}){
  return(<aside style={{width:210,flexShrink:0,background:T.surf,borderRight:`1px solid ${T.border}`,padding:"18px 10px",display:"flex",flexDirection:"column"}}>
    {items.map((item,i)=>item.section
      ?<div key={i} style={{fontSize:9,fontWeight:800,letterSpacing:2,textTransform:"uppercase",color:T.muted,padding:"14px 12px 6px"}}>{item.section}</div>
      :<button key={item.id} onClick={()=>onChange(item.id)} style={{display:"flex",alignItems:"center",gap:10,padding:"9px 12px",borderRadius:10,cursor:"pointer",fontSize:13,fontWeight:active===item.id?700:500,color:active===item.id?T.teal:T.muted,background:active===item.id?T.teal+"15":"transparent",border:"none",width:"100%",textAlign:"left",fontFamily:"inherit",marginBottom:2}}>
        <span style={{fontSize:15}}>{item.icon}</span>{item.label}
        {item.badge&&<span style={{marginLeft:"auto",background:T.red,color:"#fff",borderRadius:99,fontSize:9,fontWeight:800,padding:"1px 6px"}}>{item.badge}</span>}
      </button>
    )}
  </aside>);
}

/* ── LANDING ── */
function Landing({go}){
  const features=[["🤖","AI Smart Matching","Gemini API finds perfect volunteers instantly.",T.teal],["🗺️","Live Map View","Google Maps shows tasks & volunteers in real time.",T.blue],["🔔","Push Notifications","Firebase keeps everyone in perfect sync.",T.purple],["📊","Impact Analytics","Hours, completion rates & SDG scores.",T.yellow],["🤝","Two-Sided Platform","Dashboards tailored for each user type.",T.red],["🛡️","Verified Profiles","Skill checks build trust on both sides.",T.green]];
  const steps=[["1","Create Profile","Add skills, location & availability"],["2","Post / Browse","NGOs post tasks, volunteers discover"],["3","AI Matches","Gemini ranks best fit instantly"],["4","Accept & Go","Confirm and get task details"],["5","Track Impact","See real-time analytics"]];
  return(<div style={{paddingTop:58}}>
    {/* Hero */}
    <div style={{minHeight:"calc(100vh - 58px)",display:"flex",alignItems:"center",justifyContent:"center",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",top:"5%",left:"50%",transform:"translateX(-50%)",width:700,height:700,background:`radial-gradient(circle,${T.blue}18 0%,transparent 65%)`,pointerEvents:"none"}}/>
      <div style={{position:"absolute",bottom:0,right:0,width:400,height:400,background:`radial-gradient(circle,${T.teal}10 0%,transparent 65%)`,pointerEvents:"none"}}/>
      <div style={{textAlign:"center",maxWidth:680,padding:"0 24px",position:"relative"}}>
        <div style={{display:"inline-flex",alignItems:"center",gap:8,padding:"5px 16px",borderRadius:99,background:T.teal+"15",border:`1px solid ${T.teal}33`,fontSize:11,fontWeight:700,color:T.teal,letterSpacing:2,textTransform:"uppercase",marginBottom:32}}>
          <span style={{width:6,height:6,borderRadius:"50%",background:T.teal}}/>Google Solution Challenge 2026
        </div>
        <h1 style={{fontSize:60,fontWeight:900,lineHeight:1.05,letterSpacing:-2,marginBottom:22,color:T.text}}>Match Volunteers<br/>to <G>Meaningful</G> Causes</h1>
        <p style={{fontSize:17,color:T.muted,lineHeight:1.75,maxWidth:500,margin:"0 auto 38px"}}>AI-powered platform connecting the right volunteers to NGO tasks — instantly, intelligently, and at scale.</p>
        <div style={{display:"flex",gap:14,justifyContent:"center",flexWrap:"wrap"}}>
          <Btn onClick={()=>go("vol")} style={{fontSize:15,padding:"12px 28px"}}>🌱 I'm a Volunteer →</Btn>
          <Btn onClick={()=>go("org")} ghost style={{fontSize:15,padding:"12px 28px"}}>🏢 I'm an Organization</Btn>
        </div>
      </div>
    </div>
    {/* Stats */}
    <div style={{display:"flex",justifyContent:"center",gap:64,padding:"44px 40px",borderTop:`1px solid ${T.border}`,borderBottom:`1px solid ${T.border}`}}>
      {[["10K+","Volunteers"],["850+","NGOs"],["97%","Match Accuracy"],["50K+","Hours"]].map(([n,l])=>(
        <div key={l} style={{textAlign:"center"}}>
          <div style={{fontSize:34,fontWeight:900,letterSpacing:-1}}><G>{n}</G></div>
          <div style={{fontSize:12,color:T.muted,marginTop:3}}>{l}</div>
        </div>
      ))}
    </div>
    {/* Features */}
    <div style={{padding:"60px 48px",maxWidth:1060,margin:"0 auto"}}>
      <h2 style={{fontSize:28,fontWeight:900,textAlign:"center",marginBottom:8}}>Everything You Need</h2>
      <p style={{textAlign:"center",color:T.muted,marginBottom:40,fontSize:15}}>Powerful features for seamless coordination</p>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16}}>
        {features.map(([icon,title,desc,color])=>(
          <div key={title} style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:14,padding:24}}>
            <div style={{width:42,height:42,borderRadius:12,background:color+"18",display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,marginBottom:14}}>{icon}</div>
            <div style={{fontSize:15,fontWeight:800,marginBottom:7}}>{title}</div>
            <div style={{fontSize:13,color:T.muted,lineHeight:1.65}}>{desc}</div>
          </div>
        ))}
      </div>
    </div>
    {/* Steps */}
    <div style={{padding:"0 48px 60px",maxWidth:1060,margin:"0 auto"}}>
      <h2 style={{fontSize:28,fontWeight:900,textAlign:"center",marginBottom:8}}>How It Works</h2>
      <p style={{textAlign:"center",color:T.muted,marginBottom:44,fontSize:15}}>From signup to impact in 5 simple steps</p>
      <div style={{display:"flex",alignItems:"flex-start",justifyContent:"center"}}>
        {steps.map(([n,t,d],i)=>(
          <div key={n} style={{display:"flex",alignItems:"flex-start"}}>
            <div style={{textAlign:"center",padding:"0 8px",maxWidth:155}}>
              <div style={{width:44,height:44,borderRadius:"50%",background:gd,display:"flex",alignItems:"center",justifyContent:"center",fontSize:17,fontWeight:900,color:"#fff",margin:"0 auto 12px"}}>{n}</div>
              <div style={{fontSize:13,fontWeight:800,marginBottom:5}}>{t}</div>
              <div style={{fontSize:12,color:T.muted,lineHeight:1.5}}>{d}</div>
            </div>
            {i<steps.length-1&&<div style={{fontSize:20,color:T.muted,marginTop:12,flexShrink:0}}>→</div>}
          </div>
        ))}
      </div>
    </div>
    {/* CTA */}
    <div style={{margin:"0 40px 60px",borderRadius:20,padding:"52px 60px",background:`linear-gradient(135deg,${T.blue}18,${T.teal}10)`,border:`1px solid ${T.teal}33`,textAlign:"center"}}>
      <h2 style={{fontSize:28,fontWeight:900,marginBottom:10}}>Ready to Make a Difference?</h2>
      <p style={{color:T.muted,marginBottom:28,fontSize:15}}>Join thousands of volunteers and NGOs on MatchMakers</p>
      <div style={{display:"flex",gap:14,justifyContent:"center"}}>
        <Btn outline onClick={()=>go("vol")} style={{fontSize:15,padding:"12px 26px"}}>🌱 Join as Volunteer</Btn>
        <Btn onClick={()=>go("org")} style={{fontSize:15,padding:"12px 26px"}}>🏢 Register Organization</Btn>
      </div>
    </div>
  </div>);
}

/* ── VOL DASHBOARD ── */
function VolDash(){
  const [v,setV]=useState("overview");
  const nav=[{section:"Dashboard"},{id:"overview",icon:"🏠",label:"Overview"},{id:"find",icon:"🔍",label:"Find Tasks"},{id:"mytasks",icon:"✅",label:"My Tasks"},{id:"aimatches",icon:"🤖",label:"AI Matches"},{id:"profile",icon:"👤",label:"My Profile"},{section:"More"},{id:"map",icon:"🗺️",label:"Map View"},{id:"notifs",icon:"🔔",label:"Notifications",badge:"3"}];
  return(<div style={{display:"flex",minHeight:"calc(100vh - 58px)",paddingTop:58}}>
    <Sidebar items={nav} active={v} onChange={setV}/>
    <main style={{flex:1,padding:"28px 32px",overflowY:"auto",background:T.bg}}>

      {v==="overview"&&<>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:24}}>
          <div><h1 style={{fontSize:22,fontWeight:900,marginBottom:3}}>Welcome back, Arjun 👋</h1><div style={{fontSize:13,color:T.muted}}>Your volunteer activity at a glance</div></div>
          <AiBadge/>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:22}}>
          <Metric icon="✅" label="Tasks Done" value="24" sub="+3 this month" color={T.teal}/>
          <Metric icon="⏱️" label="Hours Given" value="142" sub="+12 this month" color={T.blue}/>
          <Metric icon="🤖" label="AI Match Score" value="94%" sub="Excellent fit" color={T.purple}/>
          <Metric icon="⭐" label="Impact Points" value="1,280" sub="Top 5%" color={T.orange}/>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18,marginBottom:18}}>
          <Card title="Active Tasks" action="View all →" onAction={()=>setV("mytasks")}>
            <TRow icon="🌳" title="Tree Plantation Drive" meta="Green Earth NGO · Tomorrow 8am" status="Confirmed" sc={T.green}/>
            <TRow icon="📚" title="Literacy Program" meta="EduReach · Sat 10am" status="Pending" sc={T.yellow}/>
            <TRow icon="🍱" title="Food Drive" meta="HungerFree · Sun 2pm" status="Upcoming" sc={T.blue}/>
          </Card>
          <Card title="Notifications" action="Mark read">
            {[[T.teal,"New AI match!","Tree Plantation Drive matches 97% of your skills","2 mins ago"],[T.yellow,"Task reminder","Literacy Program is tomorrow at 10am","1 hour ago"],[T.blue,"EduReach NGO","Rated your last session ⭐⭐⭐⭐⭐","Yesterday"]].map(([dot,bold,text,time])=>(
              <div key={bold} style={{display:"flex",gap:10,padding:"10px 0",borderBottom:`1px solid ${T.border}`}}>
                <div style={{width:7,height:7,borderRadius:"50%",background:dot,flexShrink:0,marginTop:5}}/>
                <div><div style={{fontSize:13,lineHeight:1.5}}><strong>{bold}</strong> — {text}</div><div style={{fontSize:11,color:T.muted,marginTop:2}}>{time}</div></div>
              </div>
            ))}
          </Card>
        </div>
        <Card title="Skill Match Breakdown">
          <Bar label="Teaching & Mentoring" val={92}/><Bar label="Environmental Work" val={85}/><Bar label="Community Outreach" val={78}/><Bar label="Logistics & Planning" val={65}/>
        </Card>
      </>}

      {v==="find"&&<>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:24}}>
          <div><h1 style={{fontSize:22,fontWeight:900,marginBottom:3}}>Find Tasks 🔍</h1><div style={{fontSize:13,color:T.muted}}>AI-recommended opportunities for you</div></div>
          <AiBadge/>
        </div>
        {[{icon:"🌳",title:"Tree Plantation Drive",org:"Green Earth NGO · Pune",desc:"Plant 500 trees across urban areas. Volunteers with environmental awareness preferred.",tags:["Environment","Physical Activity","SDG 15"],match:97,date:"Tomorrow · 4hrs",slots:"12/20",sc:T.teal},
          {icon:"📚",title:"Literacy Program Teaching",org:"EduReach Foundation · Mumbai",desc:"Teach reading & writing to underprivileged children aged 8–14. Teaching experience preferred.",tags:["Education","Teaching","SDG 4"],match:92,date:"Sat 10am · 3hrs",slots:"5/10",sc:T.blue},
          {icon:"🍱",title:"Food Drive Distribution",org:"HungerFree India · Nagpur",desc:"Distribute food to 300+ families. Logistics coordination and community interaction involved.",tags:["Food Security","Logistics","SDG 2"],match:88,date:"Sun 2pm · 5hrs",slots:"18/25",sc:T.purple},
        ].map(t=>(
          <div key={t.title} style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:14,padding:20,marginBottom:14}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
              <div><div style={{fontSize:16,fontWeight:800}}>{t.icon} {t.title}</div><div style={{fontSize:13,color:T.muted,marginTop:2}}>{t.org}</div></div>
              <div style={{textAlign:"center"}}><div style={{fontSize:22,fontWeight:900,color:t.sc}}>{t.match}%</div><div style={{fontSize:9,color:T.muted}}>AI match</div></div>
            </div>
            <p style={{fontSize:13,color:T.muted,lineHeight:1.65,marginBottom:10}}>{t.desc}</p>
            <div style={{display:"flex",gap:7,marginBottom:14}}>{t.tags.map(tg=><Pill key={tg} color={t.sc}>{tg}</Pill>)}</div>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",paddingTop:12,borderTop:`1px solid ${T.border}`}}>
              <span style={{fontSize:12,color:T.muted}}>📅 {t.date} · 👥 {t.slots} slots</span>
              <Btn>Apply Now</Btn>
            </div>
          </div>
        ))}
      </>}

      {v==="mytasks"&&<>
        <h1 style={{fontSize:22,fontWeight:900,marginBottom:4}}>My Tasks ✅</h1>
        <div style={{fontSize:13,color:T.muted,marginBottom:22}}>All your assigned and completed tasks</div>
        <Card title="Task History">
          <TRow icon="🌳" title="Tree Plantation Drive" meta="Green Earth NGO · Tomorrow 8am · 4 hrs" status="Confirmed" sc={T.green}/>
          <TRow icon="📚" title="Literacy Program Teaching" meta="EduReach · Sat 10am · 3 hrs" status="Pending" sc={T.yellow}/>
          <TRow icon="🍱" title="Food Drive Distribution" meta="HungerFree · Sun 2pm · 5 hrs" status="Upcoming" sc={T.blue}/>
          <TRow icon="🏥" title="Medical Camp Assistance" meta="HealthForAll · Mar 15 · 6 hrs" status="Completed" sc={T.green}/>
          <TRow icon="🎨" title="Art Therapy Workshop" meta="MindWell NGO · Mar 8 · 2 hrs" status="Completed" sc={T.green}/>
        </Card>
      </>}

      {v==="aimatches"&&<>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:22}}>
          <div><h1 style={{fontSize:22,fontWeight:900,marginBottom:3}}>AI Matches 🤖</h1><div style={{fontSize:13,color:T.muted}}>Gemini-powered recommendations for you</div></div>
          <AiBadge/>
        </div>
        <Card glow style={{marginBottom:18}}>
          <div style={{display:"flex",gap:12,marginBottom:12}}><span style={{fontSize:28}}>🤖</span><div><div style={{fontSize:14,fontWeight:800}}>Gemini AI Analysis</div><div style={{fontSize:12,color:T.muted}}>Based on: Teaching, Environment, Java, React</div></div></div>
          <p style={{fontSize:13,color:T.muted,lineHeight:1.7}}>Your profile is a <strong style={{color:T.teal}}>top 5% match</strong> for education and environmental tasks nearby. Gemini found 3 high-priority opportunities this weekend. Teaching skills show <strong style={{color:T.purple}}>92% compatibility</strong> with EduReach programs.</p>
        </Card>
        {[[97,T.teal,"🌳","Tree Plantation Drive","Green Earth NGO","Perfect match on location, skills & weekend availability."],[92,T.blue,"📚","Literacy Program","EduReach Foundation","Strong match on teaching skills and morning availability."],[88,T.purple,"🍱","Food Drive","HungerFree India","Good match on logistics and Sunday availability."]].map(([score,color,icon,title,org,desc])=>(
          <div key={title} style={{background:T.card,border:`1px solid ${color}33`,borderRadius:14,padding:20,marginBottom:14}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
              <div><div style={{fontSize:15,fontWeight:800}}>{icon} {title}</div><div style={{fontSize:13,color:T.muted}}>{org}</div></div>
              <div style={{fontSize:26,fontWeight:900,color}}>{score}%</div>
            </div>
            <p style={{fontSize:13,color:T.muted,marginBottom:14}}>{desc}</p>
            <div style={{display:"flex",justifyContent:"flex-end"}}><Btn>Accept Match</Btn></div>
          </div>
        ))}
      </>}

      {v==="profile"&&<>
        <h1 style={{fontSize:22,fontWeight:900,marginBottom:20}}>My Profile 👤</h1>
        <div style={{display:"flex",alignItems:"center",gap:20,padding:22,background:T.card,border:`1px solid ${T.border}`,borderRadius:14,marginBottom:20}}>
          <div style={{width:64,height:64,borderRadius:"50%",background:gd,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,fontWeight:900,color:"#fff",flexShrink:0}}>AK</div>
          <div>
            <div style={{fontSize:20,fontWeight:900}}>Arjun Kumar</div>
            <div style={{fontSize:13,color:T.muted,marginTop:2}}>Volunteer · Mumbai · Member since Jan 2024</div>
            <div style={{display:"flex",gap:7,marginTop:10,flexWrap:"wrap"}}>
              <Pill color={T.teal}>⭐ Top Volunteer</Pill><Pill color={T.blue}>✅ Verified</Pill><Pill color={T.yellow}>🏆 Level 5</Pill>
            </div>
          </div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18}}>
          <Card title="My Skills">
            <div style={{display:"flex",flexWrap:"wrap",gap:7,marginBottom:16}}>
              {["Java","React","Teaching","Python","Community Outreach","Environmental Work","Logistics","First Aid"].map(sk=><Pill key={sk} color={T.blue}>{sk}</Pill>)}
            </div>
            <Btn full outline>+ Add Skill</Btn>
          </Card>
          <Card title="Weekly Availability">
            <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:6,textAlign:"center"}}>
              {["M","T","W","T","F","S","S"].map((d,i)=><div key={i} style={{fontSize:10,color:[5,6].includes(i)?T.teal:T.muted,marginBottom:4}}>{d}</div>)}
              {[false,false,true,false,true,true,true].map((a,i)=><div key={i} style={{height:30,borderRadius:8,background:a?T.teal+"28":"rgba(255,255,255,0.04)",border:a?`1px solid ${T.teal}55`:"none"}}/>)}
            </div>
            <p style={{fontSize:11,color:T.muted,marginTop:10}}>✓ Wed eve · Fri eve · Sat & Sun all day</p>
          </Card>
        </div>
      </>}

      {(v==="map"||v==="notifs")&&(
        <div style={{display:"flex",alignItems:"center",justifyContent:"center",height:400,flexDirection:"column",gap:10,color:T.muted}}>
          <span style={{fontSize:52}}>{v==="map"?"🗺️":"🔔"}</span>
          <span style={{fontSize:15}}>{v==="map"?"Google Maps Integration — Coming Soon":"You're all caught up! No new notifications."}</span>
        </div>
      )}
    </main>
  </div>);
}

/* ── ORG DASHBOARD ── */
function OrgDash(){
  const [v,setV]=useState("overview");
  const [form,setForm]=useState({title:"",location:"",skills:"",date:"",duration:"",count:""});
  const nav=[{section:"Dashboard"},{id:"overview",icon:"🏠",label:"Overview"},{id:"posttask",icon:"➕",label:"Post Task"},{id:"matches",icon:"🤖",label:"AI Matches"},{id:"volunteers",icon:"👥",label:"Volunteers"},{id:"analytics",icon:"📊",label:"Analytics"},{section:"Tools"},{id:"map",icon:"🗺️",label:"Map View"},{id:"alerts",icon:"🔔",label:"Alerts"}];
  return(<div style={{display:"flex",minHeight:"calc(100vh - 58px)",paddingTop:58}}>
    <Sidebar items={nav} active={v} onChange={setV}/>
    <main style={{flex:1,padding:"28px 32px",overflowY:"auto",background:T.bg}}>

      {v==="overview"&&<>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:24}}>
          <div><h1 style={{fontSize:22,fontWeight:900,marginBottom:3}}>Green Earth NGO 🌍</h1><div style={{fontSize:13,color:T.muted}}>Organization Dashboard · April 2026</div></div>
          <Btn onClick={()=>setV("posttask")}>+ Post New Task</Btn>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:22}}>
          <Metric icon="📋" label="Active Tasks" value="8" sub="3 new this week" color={T.teal}/>
          <Metric icon="👥" label="Volunteers" value="142" sub="+18 this month" color={T.blue}/>
          <Metric icon="🤖" label="Avg AI Match" value="91%" sub="AI-powered" color={T.purple}/>
          <Metric icon="⏱️" label="Hours Logged" value="3,840" sub="+320 this month" color={T.orange}/>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18,marginBottom:18}}>
          <Card title="Active Tasks" action="+ New" onAction={()=>setV("posttask")}>
            <TRow icon="🌳" title="Tree Plantation Drive" meta="Tomorrow · 12/20 filled" status="Active" sc={T.green}/>
            <TRow icon="🐠" title="Beach Cleanup Campaign" meta="May 5 · 8/15 filled" status="Filling" sc={T.yellow}/>
            <TRow icon="♻️" title="Recycling Awareness" meta="May 10 · 2/10 filled" status="Open" sc={T.blue}/>
          </Card>
          <Card title="AI Match Queue" action="View all →" onAction={()=>setV("matches")}>
            <VCard initials="AK" name="Arjun Kumar" skills={["Teaching","Environment"]} score={97}/>
            <VCard initials="PS" name="Priya Sharma" skills={["Logistics","Outreach"]} score={89} sc={T.blue}/>
            <VCard initials="RV" name="Rohit Verma" skills={["Java","Planning"]} score={83} sc={T.purple}/>
          </Card>
        </div>
        <Card title="Task Fill Rate">
          <Bar label="Tree Plantation Drive (12/20)" val={60}/><Bar label="Beach Cleanup Campaign (8/15)" val={53}/><Bar label="Recycling Awareness (2/10)" val={20}/>
        </Card>
      </>}

      {v==="posttask"&&<>
        <h1 style={{fontSize:22,fontWeight:900,marginBottom:4}}>Post New Task ➕</h1>
        <div style={{fontSize:13,color:T.muted,marginBottom:24}}>Fill in details and let AI find the best volunteers</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20}}>
          <Card title="Task Details">
            <Inp label="Task Title" placeholder="e.g. Tree Plantation Drive" value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/>
            <Inp label="Location" placeholder="City, State" value={form.location} onChange={e=>setForm({...form,location:e.target.value})}/>
            <Inp label="Required Skills" placeholder="e.g. Teaching, Logistics" value={form.skills} onChange={e=>setForm({...form,skills:e.target.value})}/>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
              <Inp label="Date" type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/>
              <Inp label="Duration (hrs)" type="number" placeholder="4" value={form.duration} onChange={e=>setForm({...form,duration:e.target.value})}/>
            </div>
            <Inp label="Volunteers Needed" type="number" placeholder="20" value={form.count} onChange={e=>setForm({...form,count:e.target.value})}/>
            <div style={{marginBottom:14}}>
              <div style={{fontSize:10,fontWeight:700,color:T.muted,textTransform:"uppercase",letterSpacing:1.5,marginBottom:6}}>SDG Category</div>
              <select style={{width:"100%",padding:"9px 13px",background:"rgba(255,255,255,0.04)",border:`1px solid ${T.border}`,borderRadius:10,color:T.text,fontSize:13,fontFamily:"inherit",outline:"none"}}>
                <option>SDG 4 — Quality Education</option><option>SDG 11 — Sustainable Cities</option><option>SDG 15 — Life on Land</option><option>SDG 2 — Zero Hunger</option><option>SDG 3 — Good Health</option>
              </select>
            </div>
            <Btn full>🤖 Post & Find AI Matches</Btn>
          </Card>
          <div>
            <Card glow style={{marginBottom:16}}>
              <div style={{fontWeight:800,fontSize:14,marginBottom:12}}>🤖 AI Matching Preview</div>
              <p style={{fontSize:13,color:T.muted,marginBottom:14}}>Gemini will instantly scan 10,000+ profiles to find your best volunteers.</p>
              <div style={{display:"flex",gap:12,marginBottom:14}}>
                {[["~45","Est. Matches",T.teal],["<2s","Match Time",T.blue]].map(([val,label,color])=>(
                  <div key={label} style={{flex:1,textAlign:"center",padding:14,background:color+"10",borderRadius:10,border:`1px solid ${color}33`}}>
                    <div style={{fontSize:22,fontWeight:900,color}}>{val}</div>
                    <div style={{fontSize:11,color:T.muted}}>{label}</div>
                  </div>
                ))}
              </div>
              <AiBadge/>
            </Card>
            <Card title="Tips for Better Matches">
              {["Be specific about skills for higher accuracy","Include exact location to match nearby volunteers","Post 7+ days early for maximum reach"].map(tip=>(
                <div key={tip} style={{display:"flex",gap:10,padding:"9px 0",borderBottom:`1px solid ${T.border}`}}>
                  <div style={{width:7,height:7,borderRadius:"50%",background:T.teal,flexShrink:0,marginTop:4}}/>
                  <div style={{fontSize:13,color:T.muted}}>{tip}</div>
                </div>
              ))}
            </Card>
          </div>
        </div>
      </>}

      {v==="matches"&&<>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:22}}>
          <div><h1 style={{fontSize:22,fontWeight:900,marginBottom:3}}>AI Matched Volunteers 🤖</h1><div style={{fontSize:13,color:T.muted}}>Gemini-ranked for Tree Plantation Drive</div></div>
          <AiBadge/>
        </div>
        <Card title="Top Ranked Matches">
          <VCard initials="AK" name="Arjun Kumar" meta="Mumbai · 2.3 km · Available tomorrow" skills={["Teaching","Environment","Java"]} score={97}/>
          <VCard initials="PS" name="Priya Sharma" meta="Pune · 1.8 km · Available tomorrow" skills={["Logistics","Outreach"]} score={93} sc={T.blue}/>
          <VCard initials="RV" name="Rohit Verma" meta="Nagpur · 4.1 km · Available weekend" skills={["Java","Planning"]} score={89} sc={T.purple}/>
          <VCard initials="SM" name="Sneha Mehta" meta="Mumbai · 3.0 km · Available both days" skills={["First Aid","Community"]} score={84} sc={T.yellow}/>
        </Card>
      </>}

      {v==="volunteers"&&<>
        <h1 style={{fontSize:22,fontWeight:900,marginBottom:4}}>Volunteers 👥</h1>
        <div style={{fontSize:13,color:T.muted,marginBottom:22}}>142 volunteers with Green Earth NGO</div>
        <Card title="Volunteer Roster">
          {[["AK","Arjun Kumar",["Teaching","Environment","Java"],"24 tasks · 142 hrs","Active",T.green,T.teal],["PS","Priya Sharma",["Logistics","Outreach"],"19 tasks · 118 hrs","Active",T.green,T.blue],["RV","Rohit Verma",["Java","Planning"],"15 tasks · 96 hrs","On Task",T.yellow,T.purple],["SM","Sneha Mehta",["First Aid","Community"],"11 tasks · 70 hrs","New",T.blue,T.orange]].map(([init,name,skills,meta,status,sc,color])=>(
            <div key={name} style={{display:"flex",alignItems:"center",gap:12,padding:"12px 0",borderBottom:`1px solid ${T.border}`}}>
              <div style={{width:40,height:40,borderRadius:"50%",background:color+"22",color,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:13,flexShrink:0}}>{init}</div>
              <div style={{flex:1}}><div style={{fontSize:13,fontWeight:700,marginBottom:4}}>{name}</div><div style={{display:"flex",gap:6}}>{skills.map(s=><Pill key={s} color={T.blue}>{s}</Pill>)}</div></div>
              <div style={{fontSize:12,color:T.muted,textAlign:"right",marginRight:14}}>{meta}</div>
              <Pill color={sc}>{status}</Pill>
            </div>
          ))}
        </Card>
      </>}

      {v==="analytics"&&<>
        <h1 style={{fontSize:22,fontWeight:900,marginBottom:4}}>Impact Analytics 📊</h1>
        <div style={{fontSize:13,color:T.muted,marginBottom:22}}>Data-driven insights for Green Earth NGO</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:22}}>
          <Metric icon="⏱️" label="Impact Hours" value="3,840" sub="+12% MoM" color={T.teal}/>
          <Metric icon="✅" label="Tasks Done" value="64" sub="+8 this month" color={T.blue}/>
          <Metric icon="🔄" label="Retention" value="78%" sub="+5% MoM" color={T.purple}/>
          <Metric icon="🌍" label="SDG Score" value="8.4/10" sub="Excellent" color={T.orange}/>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18}}>
          <Card title="Top Volunteers">
            {[["AK","Arjun Kumar","24 tasks · 142 hrs","#1",T.teal,T.green],["PS","Priya Sharma","19 tasks · 118 hrs","#2",T.blue,T.blue],["RV","Rohit Verma","15 tasks · 96 hrs","#3",T.purple,T.yellow]].map(([init,name,meta,rank,color,sc])=>(
              <div key={name} style={{display:"flex",alignItems:"center",gap:12,padding:"11px 0",borderBottom:`1px solid ${T.border}`}}>
                <div style={{width:38,height:38,borderRadius:"50%",background:color+"22",color,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:13,flexShrink:0}}>{init}</div>
                <div style={{flex:1}}><div style={{fontSize:13,fontWeight:700}}>{name}</div><div style={{fontSize:11,color:T.muted}}>{meta}</div></div>
                <Pill color={sc}>{rank}</Pill>
              </div>
            ))}
          </Card>
          <Card title="SDG Impact Breakdown">
            <Bar label="SDG 15 — Life on Land" val={42}/><Bar label="SDG 11 — Sustainable Cities" val={28}/><Bar label="SDG 4 — Quality Education" val={18}/><Bar label="SDG 2 — Zero Hunger" val={12}/>
          </Card>
        </div>
      </>}

      {(v==="map"||v==="alerts")&&(
        <div style={{display:"flex",alignItems:"center",justifyContent:"center",height:400,flexDirection:"column",gap:10,color:T.muted}}>
          <span style={{fontSize:52}}>{v==="map"?"🗺️":"🔔"}</span>
          <span style={{fontSize:15}}>{v==="map"?"Google Maps Integration — Coming Soon":"No new alerts at this time."}</span>
        </div>
      )}
    </main>
  </div>);
}

/* ── ROOT ── */
export default function App(){
  const [page,setPage]=useState("landing");
  return(<div style={{fontFamily:"'Segoe UI',system-ui,sans-serif",background:T.bg,color:T.text,minHeight:"100vh"}}>
    <nav style={{position:"fixed",top:0,left:0,right:0,zIndex:200,height:58,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 28px",background:"rgba(8,12,18,0.94)",backdropFilter:"blur(14px)",borderBottom:`1px solid ${T.border}`}}>
      <div onClick={()=>setPage("landing")} style={{fontSize:19,fontWeight:900,cursor:"pointer",background:gd,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>MatchMakers</div>
      <div style={{display:"flex",gap:4}}>
        {[["landing","Home"],["vol","Volunteer View"],["org","Org View"]].map(([id,label])=>(
          <button key={id} onClick={()=>setPage(id)} style={{padding:"6px 15px",borderRadius:8,border:"none",fontFamily:"inherit",fontSize:13,fontWeight:600,cursor:"pointer",background:page===id?T.teal+"18":"transparent",color:page===id?T.teal:T.muted}}>{label}</button>
        ))}
      </div>
      <Btn onClick={()=>setPage("vol")} style={{fontSize:13,padding:"7px 18px"}}>Get Started</Btn>
    </nav>
    {page==="landing"&&<Landing go={setPage}/>}
    {page==="vol"&&<VolDash/>}
    {page==="org"&&<OrgDash/>}
  </div>);
}

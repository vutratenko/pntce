const test = require('node:test');
const R = require('../data/pilot-rules.js');
const run=function testRules(R){
 const assert=(test,msg)=>{if(!test)throw Error(msg)};
 const make=p=>R.normalize(p),has=(rows,id)=>rows.some(x=>x.id===id);
 let cases=0;
 for(const version of R.catalog.versions)for(const circuit of ["open","closed"])for(const m of R.catalog.providers)for(const c of R.catalog.providers){
  const p=make({circuit,management:m[0],clients:[c[0]],edition:"ee",version});
  const a=R.requirements(p);
  assert(new Set(a.map(x=>x.id)).size===a.length,"duplicate IDs");
  assert(has(a,"m."+m[0]+".template")===(m[2]!=="ssh"),"management template");
  assert(has(a,"c."+c[0]+".template")===(c[2]!=="ssh"),"client template");
  assert(has(a,"m.closed.mirror")===(circuit==="closed"),"mirror");
  assert(has(a,"c."+c[0]+".vip-pool")===c[4],"VIP pool");
  assert(R.warnings(p).some(x=>x.includes("способ установки КУ")||x.includes("согласовать с инженером схему установки"))===!R.managementAllowed(p,m[0],circuit),"management compatibility");
  assert(R.scenarios(p).some(x=>x.id==="s."+c[0]+".delete")===(c[2]!=="ssh"),"automatic VM deletion scenario");
  cases++;
 }
 const p=make({circuit:"closed",management:"ssh",clients:["zvirt","ssh","zvirt","invalid"],hybrid:["zvirt","ssh","invalid"],integrations:["ldap","csi"],goal:"production",edition:"ce",version:"2.15.0"});
 const a=R.requirements(p);
 assert(p.clients.length===2&&p.hybrid.length===1,"normalize profile");
 assert(has(a,"c.zvirt.hybrid.hosts")&&has(a,"m.prod.ha"),"hybrid and production");
 assert(R.warnings(p).some(x=>x.includes("Закрытая установка"))&&!R.warnings(p).some(x=>x.includes("Базовый чек-лист")),"edition/version warning");
 assert(has(a,"i.ldap.directory")&&has(a,"i.csi.storage"),"integrations");
 const rows=[{id:"required",optional:false},{id:"optional",optional:true},{id:"done",optional:true}];const v=R.progress(rows,{required:"na",optional:"na",done:"done"});assert(v.total===2&&v.done===1&&v.na===1,"N/A must not bypass mandatory checks");
 assert(R.normalize(null).clients.length===0,"invalid input");
 assert(R.catalog.versions.join(",")==="2.15.0,2.14.1,2.14.0,2.13.1,2.13.0,2.12.1,2.12.0,2.11.0","release options");
 assert(R.normalize({version:"2.15.0-custom"}).version==="2.15.0-custom","legacy version retained");
 assert(has(a,"m.common.license-ready")&&has(a,"m.common.installer-runtime")&&has(a,"m.closed.mirror-preflight")&&has(a,"c.common.topology"),"additional readiness checks");
 assert(R.scenarios(p).some(x=>x.id==="s.quickstart.health"),"health scenario");
 assert(R.catalog.sourceVersion==="2.15.0","reference version");
 assert(has(a,"m.v215.sizing")&&has(a,"m.v215.closed.mirror-size")&&has(a,"c.v215.version"),"2.15 requirements");
 assert(a.every(x=>x.doc.startsWith(R.catalog.docs)),"versioned documentation");
 assert(R.managementAllowed(make({version:"2.15.0"}),"yc","open")&&!R.managementAllowed(make({version:"2.14.1"}),"yc","open")&&!R.managementAllowed(p,"yc","closed"),"experimental Yandex Cloud");
 assert(R.clientAllowed(p,"vk")&&R.clientAllowed(p,"yc")&&R.clientAllowed(p,"ssh"),"closed client providers");
 assert(R.versionsForEdition("fstec").join(",")==="2.11.0","certified editions");
 assert(R.versionsForEdition("ml").join(",")==="2.15.0,2.14.1,2.14.0","ML editions");
 assert(!R.editionVersionAllowed("ml","2.13.1")&&!R.editionVersionAllowed("fstec","2.15.0"),"edition limits");
 assert(R.warnings(make({edition:"fstec",version:"2.15.0"})).some(x=>x.includes("только в версии 2.11.0")),"imported incompatible version warning");
 assert(R.managementSelectable(make({}),"yc","open")&&R.managementSelectable(make({}),"yc","closed"),"YC shown before version selection");
 const isolated=make({version:"2.15.0",edition:"ee",circuit:"closed",management:"yc",clients:["yc","openstack"]});
 assert(R.managementSelectable(isolated,"yc","closed")&&!R.managementAllowed(isolated,"yc","closed"),"closed YC selectable with approval");
 assert(has(R.requirements(isolated),"m.yc.isolated.api")&&has(R.requirements(isolated),"c.yc.isolated.api")&&has(R.requirements(isolated),"c.openstack.isolated.api"),"isolated cloud checks");
 const legacy=make({version:"2.14.1",circuit:"open",management:"ssh",clients:["ssh"]});assert(!has(R.requirements(legacy),"m.v215.sizing")&&R.warnings(legacy).some(x=>x.includes("Базовый чек-лист")),"older release scope");
 assert(has(R.requirements(make({...p,integrations:["oidc"]})),"i.oidc.endpoint"),"OIDC");
 for(const version of R.catalog.versions)for(const circuit of ["open","closed"]){
 const cloud=make({version,edition:"ee",circuit,management:"ssh-cloud",clients:["ssh-cloud","yc"],hybrid:["ssh-cloud","yc"]});
 assert(R.managementAllowed(cloud,"ssh-cloud",circuit)&&R.managementSelectable(cloud,"ssh-cloud",circuit)&&R.clientAllowed(cloud,"ssh-cloud"),"manual cloud nodes both circuits");
 const checks=R.requirements(cloud);
 for(const prefix of ["m.ssh-cloud","c.ssh-cloud"]){
 for(const suffix of ["hosts","ssh","cloud-vms","cloud-ssh","cloud-network","cloud-lb","cloud-registry"])assert(has(checks,prefix+"."+suffix),"manual cloud readiness "+prefix+"."+suffix);
 for(const suffix of ["template","api","capacity","isolated.api"])assert(!has(checks,prefix+"."+suffix),"no automatic provisioning "+prefix+"."+suffix);
 }
 assert(cloud.hybrid.length===1&&cloud.hybrid[0]==="yc","ready nodes not a hybrid base");
 assert(R.scenarios(cloud).some(x=>x.id==="s.ssh-cloud.vm-lifecycle")&&!R.scenarios(cloud).some(x=>x.id==="s.ssh-cloud.delete"),"manual lifecycle");
 assert(has(checks,"m.closed.mirror")===(circuit==="closed"),"manual cloud mirror");
 }
 for(const circuit of ["open","closed"])for(const management of R.catalog.providers)for(const client of R.catalog.providers){
 const p=make({version:"2.11.0",edition:"fstec",circuit,management:management[0],clients:[client[0]],integrations:["gitops","csi"]});
 const a=R.requirements(p),s=R.scenarios(p);
 assert(p.circuit==="closed"&&R.managementSelectable(p,management[0],p.circuit)===(management[2]==="ssh")&&!R.managementSelectable(p,management[0],"open"),"certified management / closed circuit");
 assert(R.clientAllowed(p,client[0])===(client[2]==="ssh"),"certified client");
 assert(!R.integrationAllowed(p,"gitops")&&!a.some(x=>x.id.startsWith("i.gitops"))&&!s.some(x=>x.id==="s.gitops"),"no Argo CD");
 assert(has(a,"m.fstec.os")&&a.find(x=>x.id==="m.fstec.os").title.includes("1.7")&&a.find(x=>x.id==="m.fstec.os").title.includes("7.3"),"certified OS");
 assert(has(a,"c.fstec.os")===(client[2]==="ssh"),"client OS");
 assert(!a.some(x=>x.id.startsWith("m.v215")||x.id.startsWith("c.v215")),"no 2.15 checks");
 assert(!has(a,"m."+management[0]+".template")&&!has(a,"c."+client[0]+".template"),"no native provider requirements");
 assert(!s.some(x=>x.id==="s."+client[0]+".delete"),"no automated VM delete");
 cases++;
 }
 const regular=make({edition:"ee",version:"2.15.0",management:"vsphere",clients:["vsphere"],integrations:["gitops"]});
 assert(R.integrationAllowed(regular,"gitops")&&R.scenarios(regular).some(x=>x.id==="s.gitops"),"non-certified GitOps unchanged");
 for(const fstec of ["","yes","no"])for(const ml of ["","yes","no"]){
 const p=R.changeNeeds(make({edition:"unknown"}),{needFstec:fstec,needML:ml});
 assert(p.needFstec===fstec&&p.needML===ml,"persist needs");
 if(fstec==="yes")assert(p.edition==="fstec"&&p.version==="2.11.0"&&p.circuit==="closed","automatic certified");
 else if(ml==="yes")assert(p.edition==="ml","automatic ML");
 else if(fstec==="no"&&ml==="no")assert(p.edition==="ee"&&R.editionsForNeeds(p).includes("ce"),"standard edition");
 cases++;
 }
 const migrated=R.changeNeeds(make({edition:"ee",version:"2.15.0",management:"vsphere",clients:["ssh-cloud","yc"],integrations:["gitops","csi"]}),{needFstec:"yes"});
 assert(migrated.edition==="fstec"&&migrated.version==="2.11.0"&&!migrated.management&&migrated.clients.join(",")==="ssh-cloud"&&migrated.integrations.join(",")==="csi","dependent selections");
 const cert=R.changeNeeds(make({edition:"ee",version:"2.15.0",circuit:"open",management:"ssh",clients:["ssh-cloud"]}),{needFstec:"yes"});
 assert(cert.circuit==="closed"&&cert.management==="ssh"&&cert.clients[0]==="ssh-cloud","switch to certified closed contour");
 assert(has(R.requirements(cert),"m.closed.mirror")&&!has(R.requirements(cert),"m.open.registry"),"closed requirements only");
 const imported=make({edition:"fstec",version:"2.11.0",circuit:"open"});assert(imported.circuit==="closed","migrate existing certified open profile");
 assert(!R.circuitAllowed("fstec","open")&&R.circuitAllowed("fstec","closed")&&R.circuitAllowed("ee","open")&&R.circuitAllowed("ml","closed"),"edition contour matrix");
 assert(!R.requirements({...cert,circuit:"open"}).length&&!R.scenarios({...cert,circuit:"open"}).length,"invalid direct profile blocked");
 for(const order of [["needFstec","needML"],["needML","needFstec"]]){
 let p=make({edition:"ee",version:"2.15.0",circuit:"open",management:"ssh",clients:["ssh-cloud"],integrations:["gitops"]});
 for(const key of order)p=R.changeNeeds(p,{[key]:"yes"});
 assert(R.certifiedML(p)&&R.editionMatchesNeeds(p)&&p.version==="2.11.0"&&p.circuit==="closed","certified ML both answer orders");
 assert(p.management==="ssh"&&p.clients[0]==="ssh-cloud"&&!p.integrations.includes("gitops"),"certified restrictions preserved");
 const a=R.requirements(p);
 for(const id of ["m.fstec.ml.architecture","m.fstec.ml.attestation","c.fstec.ml.gpu","c.fstec.ml.offline"])assert(a.some(x=>x.id===id&&!x.optional),"mandatory "+id);
 assert(R.scenarios(p).some(x=>x.id==="s.fstec.ml"),"ML scenario");
 const noML=R.changeNeeds(p,{needML:"no"});
 assert(noML.edition==="fstec"&&!R.requirements(noML).some(x=>x.id.includes(".fstec.ml.")),"disable ML needs");
 cases++;
 }
 const oldConflict=make({edition:"unknown",needFstec:"yes",needML:"yes",management:"vsphere",clients:["ssh"]});
 assert(oldConflict.edition==="fstec"&&oldConflict.version==="2.11.0"&&oldConflict.circuit==="closed"&&!oldConflict.management,"migrate previous conflicting profile");
 const invalid=make({edition:"ee",version:"2.15.0",needFstec:"yes"});
 assert(!R.editionMatchesNeeds(invalid)&&!R.requirements(invalid).length,"invalid imported recommendation");
 for(const goal of ["intro","functional","production"])for(const circuit of ["open","closed"]){
 const pilot=make({goal,circuit,edition:"ee",version:"2.15.0",management:"ssh",clients:["ssh"]});
 const a=R.requirements(pilot),sizing=a.find(x=>x.id==="m.v215.sizing");
 assert(sizing&&sizing.title.includes("3 Control Plane")&&sizing.title.includes("3 Worker")&&!sizing.title.includes("1 CP"),"pilot management HA sizing");
 assert(a.find(x=>x.id==="c.v215.nodes").title.includes("1 CP"),"client topology unchanged");
 cases++;
 }
 return cases
};
test('provider, circuit, hybrid, integration and progress rules',()=>run(R));

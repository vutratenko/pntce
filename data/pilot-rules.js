/* Public reference requirements: Shturval 2.15 documentation; older releases require separate validation. */
(function(root){
const catalog={
  "sourceVersion": "2.15.0",
  "targetVersion": "2.15.0",
  "versions": [
    "2.15.0",
    "2.14.1",
    "2.14.0",
    "2.13.1",
    "2.13.0",
    "2.12.1",
    "2.12.0",
    "2.11.0"
  ],
  "targetQuickStart": "https://docs.shturval.tech/2.15/ru/platform-admin/quick-start/",
  "docs": "https://docs.shturval.tech/2.15/ru/",
  "providers": [
    [
      "ssh",
      "Shturval v2 — готовые узлы",
      "ssh",
      [
        "open",
        "closed"
      ],
      true
    ],
    [
      "ssh-cloud",
      "Shturval v2 — готовые ВМ в облаке",
      "ssh",
      [
        "open",
        "closed"
      ],
      true
    ],
    [
      "vsphere",
      "VMware vSphere",
      "vsphere",
      [
        "open",
        "closed"
      ],
      true
    ],
    [
      "ovirt",
      "oVirt",
      "ovirt",
      [
        "open",
        "closed"
      ],
      true
    ],
    [
      "zvirt",
      "zVirt",
      "ovirt",
      [
        "open",
        "closed"
      ],
      true
    ],
    [
      "hostvm",
      "HostVM",
      "ovirt",
      [
        "open",
        "closed"
      ],
      true
    ],
    [
      "red",
      "РЕД Виртуализация",
      "ovirt",
      [
        "open",
        "closed"
      ],
      true
    ],
    [
      "rosa",
      "ROSA Virtualization",
      "ovirt",
      [
        "open",
        "closed"
      ],
      true
    ],
    [
      "openstack",
      "OpenStack",
      "openstack",
      [
        "open"
      ],
      false
    ],
    [
      "vk",
      "VK Cloud",
      "openstack",
      [
        "open"
      ],
      false
    ],
    [
      "selectel",
      "Selectel",
      "openstack",
      [
        "open"
      ],
      false
    ],
    [
      "basis",
      "Basis Dynamix",
      "basis",
      [],
      false
    ],
    [
      "vcd",
      "VMware vCloud Director",
      "vcd",
      [],
      false
    ],
    [
      "yc",
      "Yandex Cloud",
      "yc",
      [
        "open"
      ],
      false
    ]
  ],
  "goals": [
    [
      "intro",
      "Знакомство с платформой"
    ],
    [
      "functional",
      "Функциональный пилот"
    ],
    [
      "production",
      "Проверка промышленной архитектуры"
    ]
  ],
  "editions": [
    [
      "unknown",
      "Уточнить с инженером"
    ],
    [
      "ce",
      "Community"
    ],
    [
      "ee",
      "Enterprise"
    ],
    [
      "fstec",
      "Сертифицированная редакция"
    ],
    [
      "ml",
      "ML Edition"
    ]
  ],
  "integrations": [
    [
      "ldap",
      "LDAP / AD"
    ],
    [
      "csi",
      "CSI / хранилища"
    ],
    [
      "s3",
      "Резервное копирование"
    ],
    [
      "lb",
      "Внешний балансировщик"
    ],
    [
      "gitops",
      "GitOps"
    ],
    [
      "gpu",
      "GPU / ML"
    ],
    [
      "oidc",
      "OIDC / Keycloak / Blitz"
    ]
  ],
  "common": [
    [
      "scope",
      "Согласовать версию, редакцию, лицензию, профиль пилота и требования выбранной версии",
      "Координатор",
      "installation/",
      ""
    ],
    [
      "sizing",
      "Согласовать сайзинг КУ и резерв ресурсов с инженером",
      "Инфраструктура",
      "installation/",
      ""
    ],
    [
      "installer",
      "Подготовить машину запуска shtil: поддерживаемая ОС, необходимые утилиты и доступы",
      "Linux",
      "installation/",
      ""
    ],
    [
      "os",
      "Сверить поддерживаемые версии ОС и ядра для узлов",
      "Linux",
      "installation/",
      ""
    ],
    [
      "dns",
      "Согласовать FQDN KubeAPI, Ingress и необходимые DNS/wildcard-записи; проверить разрешение имён",
      "Сеть / DNS",
      "installation/",
      ""
    ],
    [
      "routing",
      "Согласовать маршрутизацию, матрицу портов и сетевую доступность с машины shtil и узлов",
      "Сеть / ИБ",
      "installation/",
      ""
    ],
    [
      "cidr",
      "Согласовать Pod CIDR и Service CIDR, проверить пересечения с действующими сетями",
      "Сеть",
      "installation/",
      ""
    ],
    [
      "ntp",
      "Проверить синхронизацию времени и доступность NTP",
      "Linux / сеть",
      "installation/",
      ""
    ],
    [
      "tls",
      "Согласовать сертификаты, цепочки доверия и требования TLS",
      "ИБ",
      "installation/",
      ""
    ],
    [
      "endpoint",
      "Согласовать схему балансировки и адреса точек входа KubeAPI и Ingress",
      "Сеть",
      "installation/",
      ""
    ],
    [
      "security",
      "Согласовать ограничения ИБ, системные настройки и минимальные полномочия",
      "ИБ",
      "installation/",
      ""
    ]
  ],
  "circuit": {
    "open": [
      [
        "registry",
        "Проверить прямой исходящий HTTPS-доступ (TCP 443) к r.shturval.tech с машины shtil и узлов; согласовать репозитории ОС",
        "Сеть / Linux",
        "installation/open-circuit/requirements/",
        ""
      ]
    ],
    "closed": [
      [
        "mirror",
        "Подготовить хост зеркала и согласовать его ресурсы",
        "Linux",
        "installation/closed-circuit/requirements/",
        ""
      ],
      [
        "bundle",
        "Получить бандл соответствующей версии, подготовить зеркало штатным способом",
        "Linux",
        "installation/closed-circuit/",
        ""
      ],
      [
        "mirror-access",
        "Проверить DNS, HTTPS и доверие к зеркалу с машины shtil и узлов",
        "Сеть / ИБ",
        "installation/closed-circuit/requirements",
        ""
      ]
    ]
  },
  "families": {
    "ssh": {
      "path": "providers/shturvalv2/",
      "rows": [
        [
          "hosts",
          "Подготовить физические или виртуальные хосты согласно сайзингу",
          "Инфраструктура"
        ],
        [
          "host-os",
          "Установить поддерживаемую ОС, согласовать hostname и адреса узлов",
          "Linux"
        ],
        [
          "ssh",
          "Проверить SSH, необходимые ключи и полномочия sudo по документации",
          "Linux / ИБ"
        ],
        [
          "host-network",
          "Проверить доступность подготовленных узлов и необходимые репозитории",
          "Сеть / Linux"
        ]
      ]
    },
    "vsphere": {
      "path": "providers/vsphere/",
      "rows": [
        [
          "context",
          "Согласовать vCenter, Datacenter, Cluster, Resource Pool и Folder",
          "Виртуализация"
        ],
        [
          "storage",
          "Выбрать Datastore, Storage Policy и режим клонирования",
          "Виртуализация"
        ],
        [
          "network",
          "Согласовать сеть / Port Group, сетевой интерфейс шаблона и DHCP",
          "Виртуализация / сеть"
        ],
        [
          "roles",
          "Согласовать сервисную роль на нужных объектах, отдельно права CSI при его использовании",
          "Виртуализация / ИБ"
        ]
      ]
    },
    "ovirt": {
      "path": "providers/ovirt/",
      "rows": [
        [
          "context",
          "Согласовать Engine API, Datacenter и Cluster",
          "Виртуализация"
        ],
        [
          "storage",
          "Выбрать Storage Domain и режим клонирования дисков; отдельно CSI при необходимости",
          "Виртуализация"
        ],
        [
          "network",
          "Согласовать VNIC Profile, сетевой интерфейс шаблона и DHCP",
          "Виртуализация / сеть"
        ],
        [
          "roles",
          "Согласовать сервисную роль и области её назначения по документации конкретного продукта",
          "Виртуализация / ИБ"
        ]
      ]
    },
    "openstack": {
      "path": "providers/openstack/",
      "rows": [
        [
          "project",
          "Согласовать endpoint API, проект, регион и доступные зоны",
          "Облако"
        ],
        [
          "quota",
          "Проверить квоты на ВМ, CPU, RAM, диски и адреса",
          "Облако"
        ],
        [
          "compute",
          "Выбрать flavor, образ и тип томов",
          "Облако"
        ],
        [
          "network",
          "Согласовать сети, подсети, security groups, маршруты и балансировку; внешние IP при необходимости",
          "Облако / сеть"
        ]
      ]
    },
    "basis": {
      "path": "providers/basis-dynamix/",
      "rows": [
        [
          "context",
          "Согласовать Resource Group и полномочия на Network / Resource Group",
          "Виртуализация / ИБ"
        ],
        [
          "compute",
          "Проверить ресурсы, образ и параметры ВМ",
          "Виртуализация"
        ],
        [
          "network",
          "Согласовать VINS или ExtNet, адресацию и связность",
          "Сеть"
        ]
      ]
    },
    "vcd": {
      "path": "providers/vcloud-director/",
      "rows": [
        [
          "context",
          "Согласовать организацию, vDC и сервисную роль",
          "Облако / ИБ"
        ],
        [
          "quota",
          "Проверить квоты, профили хранения, каталог шаблонов",
          "Облако"
        ],
        [
          "network",
          "Согласовать сети, DHCP, маршрутизацию и балансировку через Edge при необходимости",
          "Облако / сеть"
        ]
      ]
    },
    "yc": {
      "path": "providers/yandex-cloud/",
      "rows": [
        [
          "context",
          "Согласовать каталог, сервисную учётную запись и полномочия",
          "Облако / ИБ"
        ],
        [
          "quota",
          "Проверить квоты, зоны доступности, ресурсы и образ ВМ",
          "Облако"
        ],
        [
          "network",
          "Согласовать VPC, подсети, адресацию и схему балансировки",
          "Облако / сеть"
        ]
      ]
    }
  },
  "integrationRows": {
    "ldap": [
      [
        "directory",
        "Согласовать LDAP endpoint, сервисную учётную запись, Base DN, атрибуты, TLS и доверие к CA",
        "Служба каталогов / ИБ"
      ],
      [
        "mapping",
        "Проверить сопоставление пользователей и групп с ролями платформы",
        "Служба каталогов / ИБ"
      ]
    ],
    "csi": [
      [
        "storage",
        "Согласовать драйвер CSI, совместимость, хранилище, класс хранения и необходимые права",
        "Хранилища / ИБ"
      ]
    ],
    "s3": [
      [
        "backup",
        "Согласовать S3 endpoint, bucket, полномочия, TLS и доступность из нужных кластеров",
        "Хранилища / ИБ"
      ]
    ],
    "lb": [
      [
        "external",
        "Согласовать внешние балансировщики, адреса, backend, health checks и правила сети",
        "Сеть"
      ]
    ],
    "gitops": [
      [
        "repo",
        "Подготовить тестовый Git-репозиторий, доступы и приложение",
        "DevOps"
      ]
    ],
    "gpu": [
      [
        "gpu",
        "Проверить наличие GPU, совместимость драйверов и редакции, способ предоставления GPU",
        "ML / инфраструктура"
      ]
    ],
    "oidc": [
      [
        "endpoint",
        "Согласовать OIDC-провайдера, параметры клиента, доступность и доверие TLS для shturval-auth; подготовить тестовые учётные записи",
        "Служба каталогов / ИБ",
        "quick-start/"
      ],
      [
        "mapping",
        "Проверить назначение прав и согласовать резервный доступ",
        "Администратор Штурвала / ИБ",
        "quick-start/"
      ]
    ]
  }
};
const makeRules=function makeRules(C){
 const provider=id=>C.providers.find(p=>p[0]===id);
 const readyNodes=id=>provider(id)?.[2]==="ssh";
 const certifiedOS="ОС Astra Linux Special Edition (версия 1.7) или РЕД ОС (версия 7.3)";
 const editionProviderAllowed=(p,id)=>!!provider(id)&&(p.edition!=="fstec"||readyNodes(id));
 const integrationAllowed=(p,id)=>C.integrations.some(x=>x[0]===id)&&(p.edition!=="fstec"||id!=="gitops");
 const editionVersionAllowed=(edition,version)=>{
 if(!version)return false;
 if(edition==="fstec")return version==="2.11.0";
 if(edition==="ml")return C.versions.slice(0,C.versions.indexOf("2.14.0")+1).includes(version);
 return true;
 };
 const versionsForEdition=edition=>C.versions.filter(v=>editionVersionAllowed(edition,v));
 const circuitAllowed=(edition,circuit)=>["open","closed"].includes(circuit)&&(edition!=="fstec"||circuit==="closed")&&(edition!=="ce"||circuit==="open");
 const needChoices=[["","Пока не определились"],["yes","Да"],["no","Нет"]];
 const certifiedML=p=>p.edition==="fstec"&&p.needML==="yes";
 const editionsForNeeds=p=>{
 if(p.needFstec==="yes")return ["fstec"];
 if(p.needML==="yes")return ["ml"];
 return C.editions.map(x=>x[0]).filter(id=>(p.needFstec!=="no"||id!=="fstec")&&(p.needML!=="no"||id!=="ml"));
 };
 const editionMatchesNeeds=p=>editionsForNeeds(p).includes(p.edition);
 function changeEdition(p,edition){
 const allowed=versionsForEdition(edition);
 const version=allowed.length===1?allowed[0]:editionVersionAllowed(edition,p.version)?p.version:"";
 let next=effectiveProfile({...p,edition,version,circuit:edition==="fstec"?"closed":p.circuit});
 if(next.management&&!(next.circuit?managementSelectable(next,next.management,next.circuit):["open","closed"].some(c=>managementSelectable(next,next.management,c))))next={...next,management:""};
 if(next.edition==="ce"&&next.circuit==="closed")next={...next,circuit:""};
 return next;
 }
 function changeNeeds(p,patch){
 const next=normalize({...p,...patch});
 const allowed=editionsForNeeds(next);
 const edition=allowed.length===1?allowed[0]:next.needFstec==="no"&&next.needML==="no"?(["ee","ce"].includes(next.edition)?next.edition:"ee"):allowed.includes(next.edition)?next.edition:"unknown";
 return edition===next.edition?next:changeEdition(next,edition);
 }
 const cloudProvider=id=>["vk","selectel","yc","openstack","vcd"].includes(id);
 const managementAllowed=(p,id,circuit)=>circuitAllowed(p.edition,circuit)&&editionProviderAllowed(p,id)&&!!provider(id)?.[3].includes(circuit)&&(id!=="yc"||p.version===C.sourceVersion);
 const managementSelectable=(p,id,circuit)=>circuitAllowed(p.edition,circuit)&&editionProviderAllowed(p,id)&&(id!=="yc"||!p.version||p.version===C.sourceVersion)&&(provider(id)[3].includes(circuit)||(circuit==="closed"&&cloudProvider(id)&&provider(id)[3].includes("open")));
 const clientAllowed=(p,id)=>editionProviderAllowed(p,id);
 const effectiveProfile=p=>p.edition!=="fstec"?p:{...p,management:editionProviderAllowed(p,p.management)?p.management:"",clients:p.clients.filter(id=>clientAllowed(p,id)),hybrid:[],integrations:p.integrations.filter(id=>integrationAllowed(p,id))};
 const reqPath=p=>"installation/"+(p.circuit==="closed"?"closed":"open")+"-circuit/requirements";
 const defaultProfile=()=>({goal:"functional",needFstec:"",needML:"",edition:"unknown",version:"",circuit:"",management:"",clients:[],hybrid:[],integrations:[]});
 const uniq=(a,allowed)=>Array.isArray(a)?[...new Set(a.filter(x=>allowed.includes(x)))]:[];
 function normalize(raw={}){if(!raw||typeof raw!=="object")raw={};const p=defaultProfile();for(const [k,allowed] of [["goal",C.goals.map(x=>x[0])],["edition",C.editions.map(x=>x[0])],["circuit",["open","closed"]]])if(allowed.includes(raw[k]))p[k]=raw[k];for(const k of ["needFstec","needML"])if(["yes","no"].includes(raw[k]))p[k]=raw[k];p.version=typeof raw.version==="string"?raw.version.trim().slice(0,40):"";p.management=provider(raw.management)?raw.management:"";p.clients=uniq(raw.clients,C.providers.map(x=>x[0]));p.hybrid=uniq(raw.hybrid,p.clients.filter(x=>!readyNodes(x)));p.integrations=uniq(raw.integrations,C.integrations.map(x=>x[0]));if(p.edition==="fstec")p.circuit="closed";if(p.edition==="unknown"&&p.needFstec==="yes"&&p.needML==="yes")return changeEdition(p,"fstec");return p}
 function warnings(p){const a=[];if(certifiedML(p))a.push("ML в пилоте сертифицированной редакции возможен по согласованной схеме. Отдельно определите совместимые версии ML-компонентов, способ внедрения и границы аттестации; не считайте ML-компоненты автоматически включёнными в сертифицированную поставку.");if(!editionMatchesNeeds(p))a.push("Выбранная редакция не соответствует ответам о ФСТЭК и ML. Уточните редакцию или ответы.");if(!p.version)a.push("Уточните версию поставки.");else if(p.version!==C.sourceVersion)a.push("Базовый чек-лист актуализирован для 2.15.0. Для выбранной версии подтвердите отличия по её документации с инженером.");if(p.edition==="unknown")a.push("Уточните редакцию и лицензию.");if(p.edition==="fstec"){if(p.circuit!=="closed")a.push("Сертифицированная редакция допускает только закрытый контур.");if((p.management&&!editionProviderAllowed(p,p.management))||p.clients.some(id=>!clientAllowed(p,id)))a.push("Сертифицированная редакция: для КУ и КК доступен только Shturval v2. Замените несовместимые провайдеры.");if(p.integrations.includes("gitops"))a.push("В сертифицированной редакции нет Argo CD. Снимите выбор GitOps (Argo CD).");}if(p.version&&!editionVersionAllowed(p.edition,p.version))a.push(p.edition==="fstec"?"Сертифицированная редакция доступна только в версии 2.11.0.":"ML Edition доступна начиная с 2.14.0. Выберите допустимую версию.");if(!p.circuit)a.push("Выберите контур установки.");if(!p.management)a.push("Выберите провайдер кластера управления.");else if(p.circuit&&!managementAllowed(p,p.management,p.circuit))a.push(managementSelectable(p,p.management,p.circuit)?"Для установки КУ в изолированном облаке требуется согласовать с инженером схему установки и доступ к API провайдера.":"Выбранный способ установки КУ не описан для данного контура или версии. Измените конфигурацию или согласуйте её с инженером.");if(p.management==="yc"&&!p.version)a.push("Для КУ в Yandex Cloud выберите 2.15.0: установка экспериментальная.");if(p.management==="yc"&&p.version===C.sourceVersion&&p.circuit==="open")a.push("Установка КУ в Yandex Cloud — экспериментальный режим 2.15.0; согласуйте применение с инженером.");if(p.edition==="ce"&&p.circuit==="closed")a.push("Закрытая установка описана для Enterprise. Согласуйте редакцию.");if(!p.clients.length)a.push("Выберите хотя бы один провайдер клиентских кластеров.");if(p.circuit==="closed"&&(cloudProvider(p.management)||p.clients.some(cloudProvider)))a.push("Облачная инфраструктура может быть изолированной. Для закрытого контура проверьте доступ к API облака без общего выхода в Интернет, зеркало, DNS и межкластерную связность; согласуйте схему с инженером.");if(p.management==="ssh-cloud"||p.clients.includes("ssh-cloud"))a.push("При установке через Shturval v2 облачные ВМ готовятся заранее. Согласуйте SSH-доступ, сетевую схему и балансировку; автоматическое создание ВМ через API облака не требуется.");return a}
 function requirements(p){if(!editionMatchesNeeds(p)||p.edition==="fstec"&&p.circuit!=="closed")return [];p=effectiveProfile(p);const rows=[];
 const resolvePath=path=>path==="installation/"?reqPath(p):path==="cluster-deployment/requirements/"?"cluster-deployment/first-cluster":path==="providers/"?"providers/overview/":path.endsWith("/preparation/")?path.replace("preparation/",""):path;const add=(gate,group,prefix,arr,doc,optional=false)=>arr.forEach(([id,title,owner,path,flag])=>rows.push({id:prefix+"."+id,gate,group,title,owner,doc:C.docs+"platform-admin/"+resolvePath(path||doc||"quick-start/"),optional:optional||flag==="optional"}));const manage="Кластер управления";add("management",manage+" · общие требования","m.common",C.common);
 const req=reqPath(p);
 if(certifiedML(p))add("management",manage+" · согласование ML для сертифицированной редакции","m.fstec.ml",[["architecture","Согласовать с инженером Штурвала и специалистами ИБ архитектуру ML-сценария на сертифицированной платформе 2.11.0, состав и совместимые версии компонентов, способ установки без Argo CD","Архитектор / ML / ИБ","quick-start/"],["attestation","Определить границы аттестации, применимость сертифицированной поставки и порядок включения дополнительных ML-компонентов в проект; зафиксировать согласованное решение","Архитектор / ИБ","quick-start/"]]);
 if(p.edition==="fstec")add("management",manage+" · сертифицированная редакция","m.fstec",[["os","На всех узлах КУ использовать только "+certifiedOS+". Сверить исполнение и требования сертифицированной поставки 2.11.0 с инженером","Linux / ИБ",req],["provider","Для развёртывания КУ использовать только Shturval v2 на заранее подготовленных узлах","Архитектор",req]]);
 if(p.edition!=="fstec"&&(p.version===C.sourceVersion||!p.version)){
 add("management",manage+" · ресурсы и ОС (2.15)","m.v215",[
 ["sizing",p.goal==="production"?"Подготовить отказоустойчивый КУ: 3 CP (на узел 4 vCPU, 16 GiB RAM, 100 GiB диск) и 3 Worker (8 vCPU, 32 GiB RAM, 300 GiB диск); 600 IOPS на узел; нагрузки планировать отдельно":"Выбрать топологию КУ: тестовая 1 CP (6 vCPU, 8 GiB RAM, 80 GiB диск) или рекомендуемая 1 CP + 3 Worker (CP 4/16/100, Worker 8/32/300: vCPU/GiB/GiB); 600 IOPS на узел. При 1 CP без Worker отсутствуют мониторинг, логирование и бэкапы; до 5 клиентских кластеров","Архитектор / инфраструктура",req],
 ["worker-min","Для КУ без пользовательских нагрузок допускаются Worker от 16 GiB RAM и 100 GiB диска; 32/300 — запас под эксплуатационные сервисы. Ресурсы приложений учесть отдельно","Инфраструктура",req,"optional"],
 ["shtil","На Linux-машине shtil зарезервировать 2 vCPU, 3 GiB RAM, 3 GiB диска; "+(p.circuit==="closed"?"Docker из бандла":"Docker или Podman для открытого контура"),"Linux",req],
 ["kernel","На узлах использовать одинаковую версию ядра из поддерживаемой матрицы. Для 2.15.0 исключить Astra Linux SE 1.8.1 и РОСА Хром с ядром 6.6; ОСнова Onyx не подходит для КУ (в клиентских кластерах нет PV)","Linux",req],
 ["packages","Проверить OpenSSH, apt/yum, sudo, iptables, gnupg; согласовать SELinux permissive/disabled, домашний каталог установщика и отключение недоступных репозиториев","Linux / ИБ",req],
 ["local-storage","Если нужен RawFile Provisioner, проверить ext4, btrfs или xfs; ZFS не поддерживается","Хранилища",req,"optional"]
 ]);
 add("management",manage+" · сеть (2.15)","m.v215",[
 ["dns","Подготовить уникальные имена узлов (FQDN до 63 символов), A-записи узлов и api.<кластер>.<домен>, wildcard *.<кластер>.<домен>; проверить резолвинг","Сеть / DNS",req],
 ["vip",p.management==="ssh-cloud"?"Обеспечить постоянные IP узлов и связность Control Plane. Если используется внутренний VIP, подтвердить поддержку требуемой L2/VIP-схемы в облаке; иначе согласовать внешние балансировщики KubeAPI и Ingress":"Обеспечить постоянные IP узлов и единую подсеть/L2 для Control Plane. Для внутренних балансировщиков выделить свободные VIP KubeAPI и Ingress; для внешних отдельные VIP не требуются","Сеть",req],
 ["ports","Сверить направления по матрице выбранной схемы: KubeAPI TCP 6443, etcd TCP 2379–2380, Cilium TCP 4240 / UDP 6081, SSH TCP 22, HTTP(S) TCP 80/443, плюс порты интеграций и другие связи из матрицы","Сеть / ИБ",req]
 ]);
 if(p.circuit==="closed")add("management",manage+" · закрытый контур","m.v215.closed",[
 ["mirror-size","Зеркало: минимум 2 vCPU, 4 GiB RAM, 150 GiB диск; рекомендуемо 4/16/300; 300 IOPS. Использовать Linux и Docker из бандла, проверить свободные порты HTTP/HTTPS","Linux",req],
 ["mirror-cert","При импорте сертификата зеркала проверить PEM-цепочку и SAN с FQDN зеркала; доверие CA в Docker на машине shtil настроить до первого pull","Linux / ИБ",req]
 ]);
 if(p.management==="yc")add("management",manage+" · Yandex Cloud","m.v215.yc",[["experimental","Согласовать экспериментальную установку КУ в открытом контуре, подготовить внешние балансировщики для API и HTTP(S)","Архитектор / облако","providers/yandex-cloud/"]]);
 if(p.management&&["openstack","vk","selectel"].includes(p.management))add("management",manage+" · облачная сеть","m.v215.cloud",[["external-lb","Подготовить внешний балансировщик: внутренний VIP у OpenStack не поддерживается","Облако / сеть",req]]);
 if(readyNodes(p.management))add("management",manage+" · балансировка","m.v215.ssh",[["external-lb","При использовании внешнего LB для KubeAPI настроить его до установки (L4 TCP и привязка по IP источника); для 1 CP и внутренних VIP проверить порядок адресов: CP, API VIP, Ingress VIP","Сеть",req]]);
 }

 add("management",manage+" · общие требования","m.common",[["license-ready","Подготовить лицензию выбранной редакции для установки, не записывая ключ в памятку","Координатор","quick-start/"],["installer-runtime","Сверить ресурсы отдельной машины shtil, поддерживаемую ОС и наличие Docker или Podman","Linux",p.circuit==="closed"?"installation/closed-circuit/preparation/":"installation/open-circuit/preparation/"]]);
 if(p.goal==="production")add("management",manage+" · промышленная архитектура","m.prod",[["ha","Согласовать отказоустойчивую топологию, проверку обновлений и резерв ресурсов","Архитектор"],["load","Согласовать репрезентативную нагрузку, мониторинг и критерии испытаний","Архитектор"]],"installation/");
 if(p.circuit)add("management",manage+" · "+(p.circuit==="closed"?"закрытый контур":"открытый контур"),"m."+p.circuit,C.circuit[p.circuit]);
 if(p.circuit==="closed")add("management",manage+" · закрытый контур","m.closed",[["mirror-preflight","Сверить системные настройки хоста зеркала и доступность нужных портов; проверить доверие к сертификату зеркала на машине shtil","Linux / сеть","installation/closed-circuit/preparation/"]]);
 function infra(gate,role,id){const pr=provider(id);if(!pr)return;const [,name,family,,pool]=pr,f=C.families[family],key=(gate==="management"?"m":"c")+"."+id,group=role+" · "+name;add(gate,group,key,f.rows,f.path);
 if(id==="ssh-cloud")add(gate,group,key,[["cloud-vms","Заранее создать облачные ВМ с согласованным сайзингом, ОС, дисками и постоянными частными IP. Определить ответственных за создание, масштабирование и удаление ВМ вне Штурвала","Облако / Linux",f.path],["cloud-ssh",gate==="management"?"Обеспечить разрешённый SSH-доступ с машины shtil к готовым ВМ КУ и необходимые полномочия sudo":"Обеспечить разрешённый SSH-доступ от компонентов управления Shturval v2 к готовым ВМ КК и необходимые полномочия sudo","Сеть / ИБ",f.path],["cloud-network","Согласовать VPC/подсети, маршруты, security groups и межузловую связность. Проверить DNS, NTP, MTU и связь КУ с КК без обязательного публичного IP","Облако / сеть",reqPath(p)],["cloud-lb","Согласовать внешнюю или внутреннюю балансировку API и Ingress. Проверить поддержку плавающих VIP и L2/ARP в облаке; при отсутствии поддержки подготовить внешние балансировщики и health checks","Облако / сеть",reqPath(p)],[ "cloud-registry",p.circuit==="closed"?"Проверить доступ готовых ВМ и машины shtil к локальному зеркалу, доверие CA и доступность пакетов ОС без общего выхода в Интернет":"Проверить доступ готовых ВМ и машины shtil к registry и репозиториям ОС по согласованным маршрутам","Linux / сеть",reqPath(p)]]);
 if(family!=="ssh")add(gate,group,key,[["api","Проверить сетевой доступ к API и доверие TLS; согласовать сервисную учётную запись и минимальные права","Инфраструктура / ИБ",f.path],["template","Подготовить совместимый образ / шаблон ВМ через stc, проверить DHCP и требования cloud-init","Инфраструктура / Linux","providers/template/"],["capacity","Проверить ресурсный резерв для создания и масштабирования ВМ","Инфраструктура",f.path]]);
 if(p.edition!=="fstec"&&(p.version===C.sourceVersion||!p.version)&&family!=="ssh")add(gate,group,key,[["template-cgroup-215","Подготовить шаблон с cgroup v2 и соответствующей версией Kubernetes; registry должен совпадать с используемым при установке","Linux / инфраструктура","providers/template/"]]);
 if(p.edition!=="fstec"&&(p.version===C.sourceVersion||!p.version)){if(id==="yc")add(gate,group,key,[["cloud-init-215","При подготовке образа через stc сохранить cloud-init (--keep-cloud-init)","Облако / Linux","providers/template/"]]);if(family==="ovirt"||family==="vsphere")add(gate,group,key,[["hypervisor-215",family==="ovirt"?"Проверить версию oVirt / аналогов (от 4.4)":"Проверить версию гипервизора (vSphere от 6.7 Update 3)","Виртуализация",reqPath(p)]]);if(family==="ssh")add(gate,group,key,[["host-ready-215","Проверить готовность хостов Shturval v2 и версию платформы; для готовых узлов — x86, SSH и sudo","Linux / инфраструктура","providers/shturvalv2/"]]);}
 if(gate==="client"){add(gate,group,key,[["enable","Включить сервис выбранного провайдера и проверить его готовность","Администратор Штурвала","providers/overview/"],["instance","Создать экземпляр провайдера и проверить подключение; "+(family==="ssh"?"добавить подготовленные хосты":"сопоставить шаблон с версией Kubernetes"),"Администратор Штурвала","providers/overview/"]]);if(pool)add(gate,group,key,[["vip-pool","Если используются VIP из пула: создать пул, оставить минимум два свободных адреса и привязать пул к экземпляру провайдера","Сеть","providers/overview/","optional"]]);else add(gate,group,key,[["cloud-lb","Согласовать способ выделения адресов KubeAPI / Ingress средствами провайдера или внешней балансировки","Сеть","cluster-deployment/first-cluster"]])}}
 infra("management",manage,p.management);
 if(p.circuit==="closed"&&cloudProvider(p.management))add("management",manage+" · изолированное облако","m."+p.management+".isolated",[["api","Согласовать схему установки КУ в закрытом облачном контуре; проверить доступ к API провайдера по разрешённым маршрутам, зеркало, DNS и балансировщики без общего доступа в Интернет","Архитектор / сеть",reqPath(p)]]);
 if(p.clients.length)add("client","Клиентские кластеры · общие требования","c.common",[["sizing","Согласовать размеры и роли клиентских кластеров и резерв для масштабирования","Инфраструктура"],["network","Согласовать сети, DNS, NTP, CIDR, точки входа, доступ к реестру/зеркалу и связь с КУ","Сеть / Linux"],["version","Сверить поддерживаемые версии Kubernetes, ОС и компонентов","Администратор Штурвала"],["topology","Согласовать количество и роли узлов, сертификаты и состав сервисов клиентского кластера по документации выбранной версии","Архитектор","quick-start/"]],"cluster-deployment/requirements/");
 if(p.edition==="fstec"&&p.clients.length)add("client","Клиентские кластеры · сертифицированная редакция","c.fstec",[["os","На всех узлах КК использовать только "+certifiedOS+". Проверить исполнение и требования сертифицированной поставки 2.11.0","Linux / ИБ",req],["provider","Использовать только Shturval v2: заранее подготовить и зарегистрировать узлы","Администратор Штурвала","providers/shturvalv2/"]]);
 if(p.edition!=="fstec"&&p.clients.length&&(p.version===C.sourceVersion||!p.version))add("client","Клиентские кластеры · требования 2.15","c.v215",[[ "version","Проверить совместимость версий КУ и клиентского кластера; на КУ 2.15.0 создание клиентского 2.14.0 заблокировано","Администратор Штурвала","quick-start/"],["nodes","Для тестового кластера согласовать 1 CP, для отказоустойчивого — 3 CP; обычно минимум 2 Worker для приложений, infra-группа по потребности (для production 0 или 3)","Архитектор","cluster-deployment/first-cluster"],["traffic","Выбрать Gateway API или NGINX Ingress Controller для клиентского кластера; КУ 2.15 использует Gateway API. Согласовать точки входа, DNS, сертификат и системные сервисы","Сеть / администратор","cluster-deployment/first-cluster"],["os","Сверить ОС и ядро с матрицей 2.15 и ограничения Astra, РОСА и ОСнова; проверить готовность хостов или шаблона","Linux",reqPath(p)]]);
 p.clients.forEach(id=>{infra("client","Клиентский кластер",id);if(p.circuit==="closed"&&cloudProvider(id))add("client","Клиентский кластер · "+provider(id)[1],"c."+id+".isolated",[["api","Проверить доступ КУ к API облака, связь КУ и КК, доступ узлов к локальному зеркалу, DNS и балансировщики в изолированной сети; согласовать схему с инженером","Архитектор / сеть",reqPath(p)]]);if(p.hybrid.includes(id)){add("client","Гибрид · "+provider(id)[1],"c."+id+".hybrid",[["hosts","Подготовить отдельные физические или виртуальные Worker-хосты Shturval v2, ОС и доступы","Linux / инфраструктура"],["instance","Настроить экземпляр Shturval v2; согласовать добавление Worker-группы после создания основного кластера","Администратор Штурвала"]],"providers/overview/")}});
 if(certifiedML(p)&&p.clients.length)add("client","Клиентские кластеры · ML в сертифицированной редакции","c.fstec.ml",[["gpu","Согласовать модели GPU, ресурсы узлов, совместимость ОС, драйверов и ML-компонентов с сертифицированной платформой","ML / инфраструктура / ИБ","quick-start/"],["offline","Подготовить согласованные образы и пакеты ML-компонентов для закрытого контура; проверить зеркало, хранилища и разрешённые сетевые связи","ML / Linux / ИБ","quick-start/"]]);
 p.integrations.forEach(id=>add("integration","Интеграции · "+C.integrations.find(x=>x[0]===id)[1],"i."+id,C.integrationRows[id],"",true));
 return rows}
 function scenarios(p){if(!editionMatchesNeeds(p)||p.edition==="fstec"&&p.circuit!=="closed")return [];p=effectiveProfile(p);const r=[];p.clients.forEach(id=>{const name=provider(id)[1],prefix="s."+id;r.push({id:prefix+".create",title:name+": создать тестовый клиентский кластер и проверить состояние узлов",optional:false});if(readyNodes(id)){r.push({id:prefix+".scale",title:name+": добавить подготовленный узел, затем уменьшить тестовую группу",optional:true});if(id==="ssh-cloud")r.push({id:prefix+".vm-lifecycle",title:name+": проверить вывод тестового узла из кластера и освобождение облачных ресурсов вручную по согласованной процедуре",optional:true});}else{r.push({id:prefix+".scale",title:name+": увеличить и уменьшить тестовую группу, сверив создание и удаление ВМ у провайдера",optional:true},{id:prefix+".delete",title:name+": удалить выделенный тестовый кластер и проверить освобождение ресурсов (после согласования)",optional:true});if(p.hybrid.includes(id))r.push({id:prefix+".hybrid",title:name+": подключить дополнительную Worker-группу Shturval v2 и проверить размещение нагрузки",optional:true})}});if(p.clients.length)r.push({id:"s.quickstart.access",title:"Проверить вход тестового пользователя и назначенные права на платформе, кластере и неймспейсе",optional:true},{id:"s.quickstart.health",title:"Проверить состояние кластера, узлов и нагрузок, метрики, события, журналы и оповещения (если сервисы включены)",optional:true});if(p.edition!=="fstec"&&p.version===C.sourceVersion&&p.clients.length){r.push({id:"s.v215.gateway",title:"На клиентском кластере с Gateway API проверить публикацию тестового приложения через HTTPRoute",optional:true},{id:"s.v215.taints",title:"Проверить Taints Worker-группы и размещение тестовой нагрузки",optional:true});if(p.goal==="production")r.push({id:"s.v215.upgrade-plan",title:"Согласовать обновление через Cluster Manager: стратегия, шаблоны, FQDN и ограничения RawFile (для 2.15.0 RollingUpdate с локальными PV не поддерживается)",optional:true});}if(p.goal==="production")r.push({id:"s.prod.ha",title:"На изолированном тестовом окружении проверить согласованные сценарии отказа и восстановления",optional:true},{id:"s.prod.upgrade",title:"Проверить обновление в поддерживаемой конфигурации",optional:true});if(p.integrations.includes("csi"))r.push({id:"s.csi",title:"Создать тестовый PVC и проверить динамическое выделение тома",optional:true});if(p.integrations.includes("oidc"))r.push({id:"s.oidc",title:"Проверить вход через внешний OIDC и права тестового пользователя",optional:true});if(p.integrations.includes("ldap"))r.push({id:"s.ldap",title:"Войти тестовым пользователем каталога и проверить разграничение доступа",optional:true});if(p.integrations.includes("s3"))r.push({id:"s.s3",title:"Проверить резервное копирование и восстановление тестовой нагрузки",optional:true});if(p.integrations.includes("gitops"))r.push({id:"s.gitops",title:"Развернуть тестовое приложение через GitOps",optional:true});if(certifiedML(p)&&p.clients.length)r.push({id:"s.fstec.ml",title:"После согласования схемы внедрения проверить доступность GPU и выполнить согласованный сценарий работы с ML-моделью на тестовом клиентском кластере",optional:true});if(p.integrations.includes("gpu"))r.push({id:"s.gpu",title:"Разместить тестовую GPU-нагрузку и проверить доступность ресурсов",optional:true});if(p.integrations.includes("lb"))r.push({id:"s.lb",title:"Проверить доступность тестового API и приложения через выбранный балансировщик",optional:true});return r}
 function progress(rows,status){const applicable=rows.filter(x=>!(x.optional&&status[x.id]==="na"));return {total:applicable.length,done:applicable.filter(x=>status[x.id]==="done").length,na:rows.length-applicable.length}}
 return {provider,readyNodes,circuitAllowed,needChoices,certifiedML,editionsForNeeds,editionMatchesNeeds,changeNeeds,changeEdition,editionProviderAllowed,integrationAllowed,effectiveProfile,certifiedOS,editionVersionAllowed,versionsForEdition,managementAllowed,managementSelectable,clientAllowed,normalize,defaultProfile,requirements,scenarios,warnings,progress}
};
const api={catalog,...makeRules(catalog)}; if(typeof module==='object'&&module.exports)module.exports=api;else root.PilotRules=api;
})(typeof globalThis!=='undefined'?globalThis:this);

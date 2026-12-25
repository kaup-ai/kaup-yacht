import type { KnowledgeTopic } from '../types/catalog.ts'
export const knowledgeTopics: KnowledgeTopic[] = [
  {
    slug: 'boat-selection-parameters',
    order: 1,
    title: {
      zh: '两份 W420E 报价，为什么不能只看总长？',
      en: 'Two W420E quotes, one length. What changes?',
    },
    description: {
      zh: '同为 12.86 米、16 kW 的海发 W420E，两种推进配置的吃水相差 5 厘米。用一张参数表找出询价前还缺哪些证据。',
      en: 'Both W420E variants list 12.86 m and 16 kW. Compare draft, displacement and waterline length before asking the yard to price the same scope.',
    },
    categorySlug: 'boats',
  },
  {
    order: 2,
    slug: 'hull-material-frp-aluminum',
    categorySlug: 'boats',
    title: {
      en: 'Fiberglass or aluminum for the next boat?',
      zh: '玻璃钢还是铝合金？给两家船厂同一份任务书',
    },
    description: {
      en: 'Compare a fiberglass and an aluminum proposal against the same payload, layout, service team and repair access before specifying a hull.',
      zh: '用同一份载荷、甲板布置、服务条件和维修要求对比两种船体方案，识别哪些差异来自船型、哪些仍需船厂验证。',
    },
  },
  {
    order: 3,
    slug: 'propulsion-outboard-inboard',
    categorySlug: 'boats',
    title: {
      en: 'Outboard, sterndrive or shaft drive?',
      zh: '挂机、舷内外机与底轴推进，报价应核对哪些部件？',
    },
    description: {
      en: 'Use Haifa W420E and W450D examples to trace what is included from engine to propeller and check the space needed for service.',
      zh: '以海发 W420E 和 W450D 为例，从发动机到螺旋桨逐段核对供货范围、检修通道、备件和试航条件。',
    },
  },
  {
    slug: 'equipment-compatibility',
    order: 4,
    title: {
      zh: '换装船用显示器，先向供应商索取哪三份资料？',
      en: 'Replacing a marine display without hidden extras',
    },
    description: {
      zh: '同为七英寸的显示器也可能需要重新开孔。用安装图、接口清单和交付清单核对换装范围。',
      en: 'Compare a mounting drawing, an interface list and a packing list before ordering a replacement display.',
    },
    categorySlug: 'equipment',
  },
  {
    slug: 'coatings-afs-voc-compliance',
    order: 5,
    title: {
      zh: '采购船用涂料，如何核对产品与运输文件？',
      en: 'Marine coatings and shipping documents',
    },
    description: {
      zh: '从产品编码、组分和包装规格入手，逐项追踪安全数据表、AFS 声明、VOC 资料与承运方回复。',
      en: 'Match component codes, packaging, safety data sheets, AFS declarations and VOC information to the exact offer.',
    },
    categorySlug: 'coatings',
  },
  {
    order: 6,
    slug: 'rfq-export-delivery-checklist',
    categorySlug: 'services',
    title: {
      en: 'Comparing two boat quotes on equal delivery terms',
      zh: '两份船艇报价，怎样核对到港与交船范围？',
    },
    description: {
      en: 'Use a handover matrix to compare cradles, transport, unloading and commissioning. Identify when a quoted delivery period actually begins.',
      zh: '把托架、运输、卸船和调试逐行拆开，再按图纸确认、完工、发运、到港和交接五个节点追问交期。',
    },
  },
  {
    order: 7,
    slug: 'brochure-missing-specs',
    categorySlug: 'boats',
    title: {
      en: 'A missing specification can change a shortlist',
      zh: '画册少一个参数，怎样追问才有用？',
    },
    description: {
      en: 'An Oceanwalker 53 speed field, a QW620 range figure and two W420E drawings show how to follow up on missing or conflicting boat data.',
      zh: '用 Oceanwalker 53 的航速、QW620 的航程和 W420E 的两套图纸，说明缺失、条件不明与版本冲突该分别追问什么。',
    },
  },
  {
    order: 8,
    slug: 's60-s90-berth-planning',
    categorySlug: 'boats',
    title: {
      en: 'S60 or S90? Start with the berth',
      zh: 'S60 还是 S90？先拿泊位图算一笔账',
    },
    description: {
      en: 'Compare the Oceanwalker S60 and S90 by beam, draft and cabin layout. A worked berth example shows which drawing to request before choosing options.',
      zh: '用一张泊位图核对 Oceanwalker S60 与 S90 的船宽、吃水和舱室布局，看看 3.22 米的宽度差会怎样改变采购顺序。',
    },
  },
  {
    order: 9,
    slug: 'pilot-boat-radius-and-range',
    categorySlug: 'boats',
    title: {
      en: 'A 400 nmi cruising radius on a pilot boat',
      zh: '引航艇写着 400 海里航行半径，能跑几个班次？',
    },
    description: {
      en: 'Read the Grandsea HD-190A’s 400 nmi at 18 kn alongside an example pilot duty cycle. Separate transit time, standby fuel and maximum speed.',
      zh: '用 HD-190A 的 400 海里、18 节和 29 节三个数据演算一次接送任务，分开记录航行、等待、靠船和备用油量。',
    },
  },
  {
    order: 10,
    slug: 'landing-craft-deck-load',
    categorySlug: 'boats',
    title: {
      en: 'What does a 21 t landing craft actually carry?',
      zh: '标注载货 21 吨，设备就能上船吗？',
    },
    description: {
      en: 'Compare the AL-1800W cargo figure with AL-1500W displacement. Use a sample load sheet to check ramp access, deck space and handling weights.',
      zh: '从 AL-1800W 的 21 吨载货量和 AL-1500W 的 16.21 吨排水量出发，拆解跳板、甲板净空与单件设备重量的核对方法。',
    },
  },
  {
    order: 11,
    slug: 'sportfishing-fuel-and-range',
    categorySlug: 'boats',
    title: {
      en: 'How far offshore can a sportfishing boat work?',
      zh: '游钓艇能跑多远？先把油箱、航程和钓时分开',
    },
    description: {
      en: 'The HD-F40B lists 1,400 L, the HD-F57 gives 200 nmi and the HD-F77 gives twin 545 hp. Ask each builder for the same day-trip calculation.',
      zh: 'HD-F40B 写油箱容量，HD-F57 写航程，HD-F77 列出双机马力。用同一份海钓行程单，向船厂索取可以比较的油耗数据。',
    },
  },
  {
    order: 12,
    slug: 'passenger-boat-seats-and-crew',
    categorySlug: 'boats',
    title: {
      en: 'What do 40 to 100 seats mean on a 24 m boat?',
      zh: '同一艘 24 米客船，为什么能写 40 到 100 座？',
    },
    description: {
      en: 'Build a seat plan request for the Grandsea HD-2400. Distinguish passenger seats, crew, layout revisions and a real turnaround at the pontoon.',
      zh: '以丽海 HD-2400 为例，把座椅数、船员名额、布局版本和码头周转时间分开核对，避免把区间上限当成可售客位。',
    },
  },
  {
    order: 13,
    slug: 'qw320-conversion-or-qw620-jet-car',
    categorySlug: 'boats',
    title: {
      en: 'QW320 or QW620? Define what you are buying',
      zh: 'QW320 与 QW620，先分清改装、整艇和运营配置',
    },
    description: {
      en: 'Compare a Qingwei PWC conversion, a complete QW320 and the five-position QW620 jet car. Ask for the correct base craft, load and test conditions.',
      zh: '把擎威 QW320 改装、全新整艇和 QW620 汽车艇拆成三种采购项目，分别核实基础艇、载员、选装和实测条件。',
    },
  },
  {
    order: 14,
    slug: 'xigang-115-overnight-guest-plan',
    categorySlug: 'boats',
    title: {
      en: 'How many guests can stay overnight on the Xigang 115?',
      zh: '西港 115 英尺游艇写了 12 人，能住几位客人？',
    },
    description: {
      en: 'Turn the Xigang 115 brochure into a cabin and berth request. Separate crew, daytime guests and overnight accommodation before accepting a layout.',
      zh: '西港 115 英尺游艇手册列出 12 人。如何把白天接待、过夜床位与船员住舱分开核对？附一份可直接使用的舱室需求表。',
    },
  },
  {
    order: 15,
    slug: 'dz1600-engine-configurations',
    categorySlug: 'boats',
    title: {
      en: 'Why the DZ1600 needs two specification sheets',
      zh: '海发 DZ1600 的 45 kW 和 405 kW，采购单如何区分？',
    },
    description: {
      en: 'Two 16 m DZ1600 fishing vessels have different drafts, displacements and capacities. Use the differences to prevent a mixed-version quote.',
      zh: '同为 16 米长、4 米宽，两款海发 DZ1600 的吃水、排水量与定员均不同。把参数、图纸与备件按版本对应，避免收到拼接报价。',
    },
  },
  {
    order: 16,
    slug: 'fish-hold-volume-and-catch-weight',
    categorySlug: 'boats',
    title: {
      en: 'Comparing a 45 t fish hold with a 75 m³ hold',
      zh: '鱼舱写 45 吨或 75 立方米，怎样比较实际装鱼量？',
    },
    description: {
      en: 'Compare the Grandsea HD-P2230 and HD-P2600 using packed catch, storage layout and preservation method. Test a sample box count before quoting.',
      zh: '从丽海 HD-P2230 和 HD-P2600 的鱼舱标注出发，用装箱算例区分渔获净重、包装占用、净舱容和装载限制。',
    },
  },
  {
    order: 17,
    slug: 'boat-show-quote-checklist',
    categorySlug: 'boats',
    title: {
      en: 'From a boat show visit to a comparable quote',
      zh: '逛船展，怎样把展艇配置带进报价单？',
    },
    description: {
      en: 'Use a 15-minute visit to record the exact boat, distinguish displayed options from the base offer and request a dated equipment list. Includes a QW620 example.',
      zh: '以擎威 QW620 为例，利用展台上的 15 分钟，把看到的配置、基础报价和待确认项分开记录，带走一份能用来比价的清单。',
    },
  },
  {
    order: 18,
    slug: 'port-workboat-selection',
    categorySlug: 'boats',
    title: {
      en: 'Choosing a workboat for a port service route',
      zh: '港口工作船怎么选？从一次靠泊任务开始',
    },
    description: {
      en: 'Compare the HD-190A pilot boat, AL-1500W utility catamaran and AL-1800W landing craft by boarding access, working deck and unloading method.',
      zh: '用同一趟港区任务，比较 HD-190A 引航艇、AL-1500W 双体工作船和 AL-1800W 登陆工作船。先核对登乘、设备布置和卸货方式，再向对方索取对应图纸。',
    },
  },
]

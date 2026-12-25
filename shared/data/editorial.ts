import type { ApplicationScenario, Briefing } from '../types/catalog.ts'

const t = (zh: string, en: string) => ({ zh, en })

// The date is the original announcement date for a briefing, and the
// local opening day for a show. These are independent buyer notes.
export const issueDate = '2026-12-24'

export const news: Briefing[] = [
  {
    slug: 'workboat-2026-hopper-capacity',
    title: t(
      '年度工作船揭晓，泥舱容积能说明什么？',
      'WorkBoat’s 2026 winner and the limits of hopper volume',
    ),
    topic: t('工作船', 'Workboats'),
    date: '2026-12-02',
    sourceName: 'WorkBoat',
    source: 'https://www.workboat.com/manson-dredge-frederick-paup-named-boat-of-the-year-for-2026',
    image: '/images/editorial/cargo-volume.svg',
    summary: t(
      '耙吸式挖泥船 Frederick Paup 获选。读懂获奖船的一个数字，就能避开工作船比选时很常见的误区。',
      'The dredger Frederick Paup won the award. Its headline capacity illustrates why two working vessels need more than a single number for comparison.',
    ),
    report: t(
      'WorkBoat 在新奥尔良国际工作船展公布了年度船舶。获奖的 Frederick Paup 是一艘自航耙吸式挖泥船。报道给出的泥舱容积超过 15,000 立方码，描述的是舱里能容纳的体积。',
      'WorkBoat announced its selection in New Orleans at the International WorkBoat Show. The magazine describes Frederick Paup as a self-propelled trailing suction hopper dredger and reports a hopper volume of more than 15,000 cubic yards.',
    ),
    heading: t('同一舱容，两种作业条件', 'Compare two loads in the same space'),
    analysis: t(
      '同一艘船装入等体积、含水率不同的物料，重量可能相差很大。假如一份报价列舱容，另一份列可用载重，把数字直接排在一起没有意义。采购渔船或甲板工作船时也是如此。让对方在同一份装载图上标出空间、载荷和对应吃水，再比较一趟实际能完成的工作量。',
      'The same volume of two materials can have different weights. One proposal may state the space available while another states the permitted mass. For a fishing vessel or deck cargo boat, put both on a single loading plan. Then compare what each boat can carry on a trip with the fuel and equipment you actually take.',
    ),
    questions: [
      t(
        '给出的容积是几何总容积，还是扣除了结构与设备后的可用容积？',
        'Is this gross volume or clear space after structure and equipment?',
      ),
      t(
        '该载荷对应什么吃水、燃油和淡水余量？',
        'What draft and remaining fuel and water correspond to this load?',
      ),
      t(
        '能否在同一张图上标明货物位置和设备占用的空间？',
        'Can one drawing locate the cargo and fixed equipment together?',
      ),
    ],
    category: 'boats',
    guide: 'fish-hold-volume-and-catch-weight',
    show: 'international-workboat-show-2027',
    request: t(
      '请按同一个装载工况，分别列出可用装载空间、允许载荷和对应吃水，并附装载布置图。',
      'Please show usable cargo space, permitted payload and draft for the same loading case, with a loading plan.',
    ),
  },
  {
    slug: 'dame-2026-three-designs',
    title: t(
      '2026 DAME 三项设计并列获奖，改装前先查哪些接口？',
      'Three DAME winners put equipment fit in focus',
    ),
    topic: t('船用设备', 'Marine equipment'),
    date: '2026-11-17',
    sourceName: 'METSTRADE',
    source:
      'https://www.metstrade.com/press-releases/en/dame-design-awards-celebrates-35th-anniversary-with-unprecedented-triple-win',
    image: '/images/categories/equipment-detail.webp',
    summary: t(
      '一套甚高频海事通信设备、一盏航行灯和一套可调螺距螺旋桨分享年度大奖。三种改装需要三组不同的安装资料。',
      'A VHF radio system, a navigation light and a controllable-pitch propeller shared the 2026 award. Each starts a different conversation about installation.',
    ),
    report: t(
      'METSTRADE 公布的 DAME 设计奖总奖由三款产品分享，分别是 Garmin Signal VHF 与遥控系统、Scanstrut 无线供电航行灯以及 Teignbridge 的 T-CPP 可调螺距螺旋桨。评审结果适合用来发现新方案，具体适配还要回到船上的现有设备。',
      'METSTRADE announced three overall winners at its opening. They were the Garmin Signal VHF and remote system, a wireless-powered navigation pole light from Scanstrut and the T-CPP controllable-pitch propeller from Teignbridge. The award identifies designs to investigate. Fit on an existing vessel is a separate decision.',
    ),
    heading: t('先给现有设备拍三张照片', 'Photograph the installation before ordering'),
    analysis: t(
      '先拍设备在整船上的位置，再拍铭牌，最后拍接口与周边净空。在照片旁注明尺寸与机型。控制台看似有空间，背后却可能没有插头的余量。将设备、转接件、布线、安装和调试拆成独立项目，报价差异就容易解释了。',
      'Send a wide view, a readable nameplate and a close-up of connections with a scale. A display can fit the opening and still leave no room for the connectors behind it. Ask for equipment, adapters, cabling, installation and commissioning as separate lines so that a missing item is easy to spot.',
    ),
    questions: [
      t(
        '通信设备需要保留哪些天线、线缆和控制端？',
        'Which existing antennas, cables and control stations would be retained for the radio?',
      ),
      t(
        '航行灯的底座需要多大开孔和安装净空？',
        'What mounting footprint and clearance does the light require?',
      ),
      t(
        '推进设备报价包含哪些控制件、轴系核对和调试工作？',
        'Which controls, shaft checks and commissioning tasks are included for the propulsion package?',
      ),
    ],
    category: 'equipment',
    guide: 'equipment-compatibility',
    show: 'metstrade-2027',
    request: t(
      '请根据现有设备的型号和安装环境核对适配性，附安装尺寸图，并分列设备、转接件、布线和调试范围。',
      'Please check compatibility with my existing installation, include a dimensioned drawing and separate the equipment, adapters, cables and commissioning scope.',
    ),
  },
  {
    slug: 'icomia-electric-motor-data-2026',
    title: t('ICOMIA 首次纳入欧洲电动船机投放数据', 'ICOMIA adds European electric motor data'),
    topic: t('动力与市场', 'Propulsion'),
    date: '2026-11-13',
    sourceName: 'ICOMIA',
    source: 'https://www.icomia.org/news/icomia-recreational-boating-industry-stats-26/',
    image: '/images/categories/equipment.webp',
    summary: t(
      '行业年报增加了电动船机的统计口径。评估电动或混合动力船艇时，买方还需要一份能对应实际航线的能耗说明。',
      'New European market data is available for electric marine motors. A buyer still needs route-specific energy figures to compare power options.',
    ),
    report: t(
      '国际船艇工业协会理事会（ICOMIA）在 2026 年休闲船艇行业统计报告发布说明中表示，其船机委员会首次统计投放欧洲市场的电动船机。该口径以船机为对象，不能直接推算某个船型的电动续航或投入运营的船艇数量。',
      'ICOMIA says its Marine Engine Committee has included electric engines placed on the European market for the first time in the 2026 recreational boating statistics report. The announcement concerns engines. It does not establish the number of operating boats or the range of any individual model.',
    ),
    heading: t('把一天的运营拆成三个阶段', 'Break a typical day into three phases'),
    analysis: t(
      '以短途接驳为例，分别写下离靠泊、航线巡航和等候的时长。等候时即使不推进，空调等设备仍可能耗电。要求报价方分列各阶段的能量来源、用电量和补能时间。混动船的总航程不能直接写成纯电航程。',
      'For a shuttle, record the time spent manoeuvring, cruising and waiting. Hotel loads such as air conditioning can continue while the vessel is stationary. Ask for energy use and the power source in each phase, then mark the charging window. A hybrid vessel’s total range cannot be treated as its electric-only range.',
    ),
    questions: [
      t(
        '在指定载荷与航速下，分别有哪些动力模式的数据？',
        'Which propulsion modes have figures at the requested load and speed?',
      ),
      t(
        '电池容量列的是标称值还是可用值？测试计入了哪些生活用电？',
        'Is battery capacity nominal or usable, and which hotel loads were included?',
      ),
      t(
        '靠泊期间可用的电源与停靠时间能否完成计划中的补能？',
        'What recharge is possible with the available shore supply and turnaround time?',
      ),
    ],
    category: 'boats',
    guide: 'propulsion-outboard-inboard',
    show: 'metstrade-2027',
    request: t(
      '请提供适合我方航线的动力方案，注明各模式对应的航速、载荷、能耗和补能时间，并分开说明纯电与混合动力续航。',
      'Please compare propulsion options for my route. State speed, load, energy use and recharge time by mode, distinguishing electric-only from combined range.',
    ),
  },
  {
    slug: 'boot-2027-motorboat-walk',
    title: t(
      '杜塞尔多夫船展调整展馆，动力艇参观路线从 17 号馆开始',
      'The 2027 boot motorboat route starts in Hall 17',
    ),
    topic: t('展会动态', 'Show planning'),
    date: '2026-10-12',
    sourceName: 'Messe Düsseldorf',
    source:
      'https://www.boot.com/en/Media_News/Press/Press_Material/Press_Releases/boot_2027_brings_the_maritime_world_to_D%C3%BCsseldorf',
    image: '/images/categories/boats-detail.webp',
    summary: t(
      '小艇、接驳艇与大型游艇的参观顺序有变化。计划采购主艇和配套接驳艇时，先准备好两套尺寸。',
      'The Düsseldorf show is changing its hall layout. Buyers comparing a yacht and a tender can plan both stops around the same set of measurements.',
    ),
    report: t(
      '主办方介绍，部分原在 9 号馆的硬底充气艇与接驳艇将移至 17 号馆。2027 年动力艇参观路线从这里出发，经过 1 号馆，再到 3、4 号馆。参观大型游艇可继续前往 6 号馆。请在出发前复核最新展位图。',
      'Messe Düsseldorf says RIBs and tenders from Hall 9 will move to Hall 17. The 2027 route then runs through Hall 1 to Halls 3 and 4. Visitors comparing larger yachts can continue to Hall 6. Check the final floor plan before travelling.',
    ),
    heading: t('让接驳艇与母船共用一张尺寸表', 'Use one measurement sheet for both boats'),
    analysis: t(
      '母船的有效平台尺寸和吊放条件决定接驳艇的候选范围。接驳艇的艇长则要说明是否包含发动机和突出部件。同一张表分别记录收纳、吊放、使用三种状态，才能及时发现“平台放得下但无法吊放”的问题。',
      'Start with the clear platform footprint and lifting limits on the parent vessel. Ask whether the tender length includes the motor and projections. Record stowed, lifting and operating dimensions separately. A tender that fits on the platform may still need more space to launch.',
    ),
    questions: [
      t(
        '发动机抬起后，收纳总长和总高是多少？',
        'What is the stowed length and height with the motor raised?',
      ),
      t(
        '吊放重量包含哪些燃油、附件与随艇设备？',
        'Which fuel, accessories and loose equipment are included in the lifting mass?',
      ),
      t(
        '能否提供标明固定点与活动范围的布置图？',
        'Is there an arrangement drawing with securing points and the clearance envelope?',
      ),
    ],
    category: 'boats',
    guide: 's60-s90-berth-planning',
    show: 'boot-duesseldorf-2027',
    request: t(
      '请提供艇体含附件的外廓尺寸、吊放重量和对应布置图，标明测量端点与固定位置。',
      'Please provide overall dimensions including projections, lifting mass and an arrangement drawing with measurement endpoints and securing positions.',
    ),
  },
]

export { exhibitions } from './shows.ts'

export const applications: ApplicationScenario[] = [
  {
    slug: 'motor-yachts',
    name: t('游艇与巡航', 'Yachts & cruising'),
    description: t(
      '关注舱室布局、动力配置、航速与舒适性。',
      'Focus on cabin layout, propulsion, speed and comfort.',
    ),
    icon: 'i-lucide-ship',
    image: '/images/yachts/ow-s60-01.webp',
  },
  {
    slug: 'coastal-fishing',
    name: t('近海渔船', 'Coastal fishing boats'),
    description: t(
      '关注船体材质、作业半径、承载能力与维护便利性。',
      'Focus on hull material, operating range, capacity and serviceability.',
    ),
    icon: 'i-lucide-fish',
    image: '/images/yachts/haifa-w230-01.webp',
  },
  {
    slug: 'patrol-utility',
    name: t('公务与巡逻艇', 'Patrol & utility craft'),
    description: t(
      '按任务设备、航速、舱室与续航要求逐项确认配置。',
      'Confirm equipment, speed, accommodation and endurance against mission requirements.',
    ),
    icon: 'i-lucide-shield-check',
    image: '/images/categories/boats.webp',
  },
  {
    slug: 'passenger-tourism',
    name: t('客运与旅游', 'Passenger & tourism'),
    description: t(
      '关注载员、甲板通道、安全配置与运营维护成本。',
      'Focus on passenger capacity, deck access, safety arrangements and operating cost.',
    ),
    icon: 'i-lucide-users',
    image: '/images/yachts/grandsea-hd-2400-01.webp',
  },
  {
    slug: 'sportfishing',
    name: t('钓鱼与游钓', 'Fishing & sportfishing'),
    description: t(
      '关注甲板作业空间、推进配置、稳定性与储物能力。',
      'Focus on working deck space, propulsion, stability and storage.',
    ),
    icon: 'i-lucide-compass',
    image: '/images/yachts/grandsea-hd-f40b-01.webp',
  },
  {
    slug: 'marina-care',
    name: t('码头养护', 'Marina care & maintenance'),
    description: t(
      '围绕防污、防腐、甲板养护、检查与备件支持安排采购。',
      'Plan purchases around antifouling, corrosion protection, deck care, inspection and spare parts.',
    ),
    icon: 'i-lucide-wrench',
    image: '/images/categories/services.webp',
  },
]

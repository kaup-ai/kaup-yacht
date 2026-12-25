import type { Show } from '../types/catalog.ts'
const t = (zh: string, en: string) => ({ zh, en })
export const exhibitions: Show[] = [
  {
    slug: 'boot-duesseldorf-2027',
    title: t('2027 杜塞尔多夫国际船艇展', 'boot Düsseldorf 2027'),
    date: '2027-01-23',
    end: '2027-01-31',
    timeZone: 'Europe/Berlin',
    region: 'europe',
    location: t('杜塞尔多夫展览中心', 'Messe Düsseldorf'),
    city: t('德国杜塞尔多夫', 'Düsseldorf, Germany'),
    address: 'Düsseldorf',
    country: 'DE',
    source: 'https://www.boot.com/en/Exhibit/Information/Data_Facts',
    sourceName: 'boot Düsseldorf',
    image: '/images/yachts/ow-s90-01.webp',
    category: 'boats',
    guide: 's60-s90-berth-planning',
    focus: t('游艇与休闲船艇', 'Yachts & leisure craft'),
    summary: t(
      '想比较游艇布局、接驳艇和泊位适配，可以先把码头限制整理成一张尺寸表，带到展馆逐项记录。',
      'A useful stop for comparing yachts, tenders and deck layouts. Bring the marina limits and record each boat against the same berth dimensions.',
    ),
    plan: t(
      '先量好泊位最窄处的净宽、可用长度和最低水位下的水深。到展台后让对方在总布置图上标明最宽处与船尾突出物。若要加装液压平台，单独记录收起与放下时所需的空间。',
      'Record the narrowest clear berth width, usable length and depth at low water. At the stand, mark the widest point and stern projections on the arrangement drawing. If a hydraulic platform is proposed, record both its stowed and deployed footprint.',
    ),
    questions: [
      t(
        '平台、护舷与锚架是否都计入总长和总宽？',
        'Do length and beam include the platform, fenders and anchor fitting?',
      ),
      t(
        '展示艇和报价配置的甲板设备有什么差异？',
        'How does the deck equipment differ between the display boat and the quoted version?',
      ),
      t(
        '哪份图纸列出了指定载荷下的吃水和水面以上高度？',
        'Which drawing gives draft and air draft at the requested load?',
      ),
    ],
    request: t(
      '我想按泊位限制选择游艇。请附带突出部件的外廓尺寸图，说明不同载荷下的吃水，并列出甲板选装件。',
      'I am comparing yachts against berth limits. Please include an overall drawing with projections, draft by load and available deck options.',
    ),
  },
  {
    slug: 'cibs-shanghai-2027',
    title: t('2027 上海国际船艇及其技术设备展', 'China (Shanghai) International Boat Show 2027'),
    date: '2027-03-28',
    end: '2027-03-30',
    timeZone: 'Asia/Shanghai',
    region: 'asia',
    location: t('上海世博展览馆', 'Shanghai World Expo Exhibition & Convention Center'),
    city: t('中国上海', 'Shanghai, China'),
    address: 'Shanghai',
    country: 'CN',
    source: 'https://www.boatshowchina.com/',
    sourceName: 'CIBS',
    image: '/images/yachts/grandsea-hd-2400-01.webp',
    category: 'boats',
    guide: 'passenger-boat-seats-and-crew',
    focus: t('整船、配套与公务艇', 'Boats, equipment & public service craft'),
    summary: t(
      '第 30 届 CIBS 覆盖整船、设备及配件。采购观光或接驳船时，建议带上航线和上下客条件，分别记录船体与配套方案。',
      'The 30th CIBS covers boats, equipment and accessories. For passenger service, bring a route and boarding brief to compare the hull and equipment proposals.',
    ),
    plan: t(
      '把典型航次写成一页，分开列乘客、船员、行李与靠泊时间。先确认适用航区和座位布置，再沿上下客路径查看通道、门宽和行李位置。最后向设备展商确认拟选配置的安装空间与维护要求。',
      'Write down one typical trip with passengers, crew, baggage and turnaround time on separate lines. Review the operating area and seating plan first. Trace the boarding route and check door clearances and stowage. Then review installation space and maintenance access with equipment specialists.',
    ),
    questions: [
      t(
        '载员数字中是否包含驾驶员和其他船员？',
        'Does the persons-on-board figure include the operator and crew?',
      ),
      t(
        '高低水位时，登船口离码头分别多高？',
        'How high is the boarding point relative to the dock at each water level?',
      ),
      t(
        '随艇设备清单是否对应同一版座位布置图？',
        'Does the equipment list match the same seating-plan revision?',
      ),
    ],
    request: t(
      '请按我方客运任务推荐合适船型，分列乘客和船员，附座位、登离船通道及设备清单，并注明适用条件。',
      'Please propose a passenger vessel for my route. Separate passengers and crew and include a seating and boarding plan, equipment list and operating assumptions.',
    ),
  },
  {
    slug: 'metstrade-2027',
    title: t('2027 阿姆斯特丹国际游艇设备展', 'METSTRADE Amsterdam 2027'),
    date: '2027-11-16',
    end: '2027-11-18',
    timeZone: 'Europe/Amsterdam',
    region: 'europe',
    location: t('阿姆斯特丹 RAI 展览中心', 'RAI Amsterdam'),
    city: t('荷兰阿姆斯特丹', 'Amsterdam, Netherlands'),
    address: 'Amsterdam',
    country: 'NL',
    source: 'https://www.metstrade.com/',
    sourceName: 'METSTRADE',
    image: '/images/categories/equipment-detail.webp',
    category: 'equipment',
    guide: 'equipment-compatibility',
    focus: t('休闲船艇设备与改装', 'Marine equipment & refits'),
    summary: t(
      '面向休闲船艇行业专业人士的设备展。改装项目可携带现有设备的型号、接口和安装尺寸进行核对。',
      'A trade event for leisure marine equipment. Bring the existing part number, connector layout and installation envelope to discuss a refit.',
    ),
    plan: t(
      '记录原机铭牌和软件版本，再拍下设备背面及线缆走向。尺寸图要同时覆盖开孔、固定螺钉和背部净空。对替换件以外的转换器、数据线、授权和调试工作单独记录，避免重复或漏项。',
      'Take the nameplate, software revision and a photograph of the rear connectors. Measure the cut-out, fasteners and depth behind the panel. Record converters, data cables, licences and commissioning separately from the replacement unit.',
    ),
    questions: [
      t(
        '能否在现有开孔和背部空间内安装？',
        'Will the unit fit the existing cut-out and rear clearance?',
      ),
      t('现有传感器和线缆哪些可以复用？', 'Which sensors and cables can be retained?'),
      t(
        '验证系统联动需要哪些设置和现场测试？',
        'What configuration and onboard checks are needed for integration?',
      ),
    ],
    request: t(
      '我在为现有船艇寻找配套设备，请确认替换方案、开孔和接口要求，分列转接件、线缆和调试范围。',
      'Please check replacement equipment options, cut-out dimensions and connections for an existing boat. List required adapters, cables and commissioning separately.',
    ),
  },
  {
    slug: 'international-workboat-show-2027',
    title: t('2027 新奥尔良国际工作船展', 'International WorkBoat Show 2027'),
    date: '2027-12-01',
    end: '2027-12-03',
    timeZone: 'America/Chicago',
    region: 'americas',
    location: t('新奥尔良莫里尔会议中心', 'Morial Convention Center'),
    city: t('美国新奥尔良', 'New Orleans, USA'),
    address: 'New Orleans',
    country: 'US',
    source: 'https://www.workboatshow.com/',
    sourceName: 'International WorkBoat Show',
    image: '/images/yachts/grandsea-hd-190a-01.webp',
    category: 'boats',
    guide: 'pilot-boat-radius-and-range',
    focus: t('商用船与海上作业', 'Commercial vessels & operations'),
    summary: t(
      '针对工作船、引航艇与商用船舶采购，提前准备一个完整作业班次，方便对比载荷、航速与油耗。',
      'For commercial vessel and pilot boat projects, map out a complete duty cycle to compare payload, service speed and fuel use on the same terms.',
    ),
    plan: t(
      '按出港、去程、作业等待、返航和靠泊拆分一个班次。分别记录航距、航速、人员与设备。要求对方说明哪些数据来自同工况测试，哪些是估算。若开阔水域航速和靠泊作业表现都重要，分别列项。',
      'Split a shift into departure, outbound transit, standby, return and berthing. Record distance, speed, people and equipment for each leg. Mark which figures came from comparable trials and which are estimates. Keep open-water speed and close-quarters work as separate requirements.',
    ),
    questions: [
      t('工作航速对应哪一种载荷和海况？', 'Which load and sea conditions apply to service speed?'),
      t(
        '续航数据是否包含返程、待机和燃油储备？',
        'Does the stated range account for return, standby and fuel reserve?',
      ),
      t(
        '甲板设备装妥后还剩多少可用载荷？',
        'How much payload remains after deck equipment is fitted?',
      ),
    ],
    request: t(
      '我想按实际作业班次比较工作船，请提供服务航速、试航载荷、分阶段油耗及安装设备后的剩余载荷。',
      'Please compare workboats for a duty cycle. Include service speed, trial load, fuel use by phase and payload remaining after equipment installation.',
    ),
  },
]

import type { LocalizedText } from '../types/catalog.ts'
type Reader = {
  cover: string
  ids: string[]
  section: string
  minutes: Record<'en' | 'zh', number>
  template: LocalizedText
}
export const reading: Record<string, Reader> = {
  'boat-selection-parameters': {
    cover: '/images/yachts/haifa-w420e-io-01.webp',
    ids: ['haifa-w420e-io', 'haifa-w420e-ob'],
    section: 'comparison',
    minutes: {
      en: 3,
      zh: 4,
    },
    template: {
      en: 'Please quote the W420E diesel sterndrive and diesel outboard separately. Identify the overall length endpoints and the loading conditions used for draft and displacement. Attach the arrangement drawing, engine model and included installation hardware for each. For comparable trials, provide load, rpm and measured speed. Give a reply date for each open item.',
      zh: '请分列 W420E 柴油舷内外机版和柴油挂机版报价。请注明各版总长的测量端点、吃水与排水量的装载条件，并附对应总布置图、发动机型号及报价包含的安装件清单。如有同工况试航资料，请列出载荷、转速与实测航速。尚未确认的字段请写明预计回复日期。',
    },
  },
  'hull-material-frp-aluminum': {
    cover: '/images/yachts/grandsea-al-1500w-01.webp',
    ids: ['grandsea-hd-f40b', 'grandsea-al-1500w'],
    section: 'comparison',
    minutes: {
      en: 3,
      zh: 3,
    },
    template: {
      en: 'Please compare fiberglass and aluminum hulls for the same duty and equipment. State the hull form, loaded displacement and usable payload of each. Include a mounting detail and describe the inspection and repair options. What operating information do you need to recommend one hull?',
      zh: '请按相同用途与设备比较玻璃钢和铝合金船体，分别标明船型、满载排水量和可用载荷，附设备安装细节、检验范围与维修方案。请告知选定船体前需要我方提供哪些使用条件。',
    },
  },
  'propulsion-outboard-inboard': {
    cover: '/images/yachts/haifa-w420e-ob-01.webp',
    ids: ['haifa-w420e-ob', 'haifa-w420e-io', 'haifa-w450d'],
    section: 'comparison',
    minutes: {
      en: 2,
      zh: 3,
    },
    template: {
      en: 'Please itemize the engine, transmission or drive, propeller, mounting hardware, steering, controls, instrumentation, installation and commissioning. State the engine count and rating per unit. Include a service-access drawing, spare parts list and the proposed acceptance run conditions.',
      zh: '请逐项列出主机、传动或驱动装置、螺旋桨、安装件、转向、操控、仪表、安装和调试。注明主机台数与单机功率，附检修空间图、备件表和拟用的验收试航条件。',
    },
  },
  'equipment-compatibility': {
    cover: '/images/categories/equipment.webp',
    ids: [],
    section: 'systems',
    minutes: {
      en: 2,
      zh: 3,
    },
    template: {
      en: 'Which measurements, photos and part numbers do you need to check compatibility? Identify the parts we could reuse and list the new components by part number, quantity and availability. Please flag any interface that still needs testing.',
      zh: '核对兼容性需要哪些尺寸、照片和零件号？请列出可以沿用的部件，逐一注明拟新增件的零件号、数量和到货时间。尚需测试的接口请单独标注。',
    },
  },
  'coatings-afs-voc-compliance': {
    cover: '/images/categories/coatings.webp',
    ids: [],
    section: 'systems',
    minutes: {
      en: 2,
      zh: 3,
    },
    template: {
      en: 'Please list the product codes, pack sizes and current technical and safety data sheets for every component, including any separate thinner. What route, shipment quantities and transport details are needed to confirm acceptance and the required documents?',
      zh: '请按组分分别提供产品编码、包装规格、现行技术说明书和安全数据表，另配的稀释剂也请列入。为确认可否承运和所需文件，还须提供哪些发运路线、货量和运输方式信息？',
    },
  },
  'rfq-export-delivery-checklist': {
    cover: '/images/categories/services.webp',
    ids: [],
    section: 'delivery',
    minutes: {
      en: 3,
      zh: 3,
    },
    template: {
      en: 'Please identify the configuration and drawing revision quoted. Mark the cradle, packing, freight, insurance, unloading, yard transfer, commissioning and spares as included, extra or excluded. State the named place, trade term and edition, responsible party and start point for each lead time.',
      zh: '请注明报价对应的配置和图纸版本。托架、包装、运费、保险、卸船、转运至船厂、调试和备件分别注明已含、另计或无法提供。请列出责任方、指定地点、贸易术语及版本，并为每个节点标注起算条件和目标日期。',
    },
  },
  'brochure-missing-specs': {
    cover: '/images/yachts/ow-53-02.webp',
    ids: ['ow-53', 'haifa-qw620', 'haifa-w420e-ob'],
    section: 'delivery',
    minutes: {
      en: 2,
      zh: 3,
    },
    template: {
      en: 'Please send the current specification sheet and dated drawings for the proposed configuration. State the units, load and test method for performance figures. List the fields that remain unverified and how you plan to confirm them.',
      zh: '请提供所推荐配置的现行参数表和带日期的图纸，说明各性能指标的单位、载况及测试方法。仍未核实的数据请列出对应字段和后续核实方式。',
    },
  },
  's60-s90-berth-planning': {
    cover: '/images/yachts/ow-s90-01.webp',
    ids: ['ow-s60', 'ow-s90'],
    section: 'comparison',
    minutes: {
      en: 3,
      zh: 4,
    },
    template: {
      en: 'Please compare the S60 and S90 on dated drawings. Mark maximum occupied length and width, fender positions, loaded draft and shore connections. Separate guest berths from crew accommodation. Which measurements do you need from the marina?',
      zh: '请将 S60 与 S90 的最大占用长宽、护舷位置、满载吃水和岸电接口标在带日期的图纸上，分列客用床位与船员住舱。需要码头提供哪些测量数据才能核对泊位？',
    },
  },
  'pilot-boat-radius-and-range': {
    cover: '/images/yachts/grandsea-hd-190a-01.webp',
    ids: ['grandsea-hd-190a'],
    section: 'operations',
    minutes: {
      en: 3,
      zh: 4,
    },
    template: {
      en: 'Please explain how the HD-190A’s stated 400 nmi operating radius was measured. List speed, load, usable fuel, auxiliary loads and reserves. Provide trial consumption separately for transit, maneuvering and standby so we can check a pilot transfer schedule.',
      zh: '请说明 HD-190A 资料中 400 海里航行半径的测算方法，列明航速、载况、可用燃油量、辅助负载与储备，并分别提供航行、操纵及等候时的试航油耗，以便核对引航接送班次。',
    },
  },
  'landing-craft-deck-load': {
    cover: '/images/yachts/grandsea-al-1800w-01.webp',
    ids: ['grandsea-al-1800w', 'grandsea-al-1500w'],
    section: 'operations',
    minutes: {
      en: 3,
      zh: 4,
    },
    template: {
      en: 'Please send the AL-1800W deck and ramp drawings with clear widths and loading limits. Which machine dimensions, support points and load data are needed to verify the loading method, operating draft and restrictions for a specific shipment?',
      zh: '请提供 AL-1800W 甲板及跳板图，标明可用净宽与载荷限制。核实具体批次的装载方式、作业吃水和使用限制时，需要哪些设备尺寸、支撑点和载荷资料？',
    },
  },
  'sportfishing-fuel-and-range': {
    cover: '/images/yachts/grandsea-hd-f40b-01.webp',
    ids: ['grandsea-hd-f40b', 'grandsea-hd-f57', 'grandsea-hd-f77'],
    section: 'operations',
    minutes: {
      en: 3,
      zh: 4,
    },
    template: {
      en: 'Please prepare comparable fuel worksheets for the proposed sportfishing boats. Show engine package, trial load, usable tank volume, transit and trolling consumption, generator use and reserve assumptions. Which trip details do you need to estimate the total?',
      zh: '请为备选游钓艇提供同口径油耗表，列明拟选主机、试航载荷、油舱可用容积、行驶和拖钓油耗、发电机消耗及储备假设。核算全程用油需要我方提供哪些行程信息？',
    },
  },
  'passenger-boat-seats-and-crew': {
    cover: '/images/yachts/grandsea-hd-2400-02.webp',
    ids: ['grandsea-hd-2400'],
    section: 'operations',
    minutes: {
      en: 3,
      zh: 3,
    },
    template: {
      en: 'Please send the HD-2400 seating plans for the proposed layouts. Number passenger seats, mark crew positions and show the boarding route. Where a service counter is fitted, explain the change in seat count, loading, draft and supporting documents.',
      zh: '请提供 HD-2400 备选布局的编号座位图，分列乘客座位和船员位置，标明登船路线。如增设服务台，请说明客位数、载荷、吃水及所需核载文件如何变化。',
    },
  },
  'qw320-conversion-or-qw620-jet-car': {
    cover: '/images/yachts/haifa-qw620-01.webp',
    ids: ['haifa-qw320', 'haifa-qw620'],
    section: 'comparison',
    minutes: {
      en: 3,
      zh: 4,
    },
    template: {
      en: 'Please identify whether you are quoting a conversion, a complete QW320 or a QW620. Attach the exact model and engine combination, included equipment and warranty coverage. For passenger use, provide the seating layout and range at the proposed operating load.',
      zh: '请注明本次提供的是改装套件、全新 QW320 还是 QW620，附具体型号、动力组合、随附设备及质保范围。用于载客时，请提供座位图和计划运营载荷下的航程。',
    },
  },
  'xigang-115-overnight-guest-plan': {
    cover: '/images/yachts/xigang-115-03.webp',
    ids: ['xigang-115'],
    section: 'comparison',
    minutes: {
      en: 3,
      zh: 3,
    },
    template: {
      en: 'Please provide the current arrangement drawing for the Xigang 115 ft yacht, a numbered cabin list with bed types and bathrooms, and the crew allocation. Explain who is included in the 12-person figure and how many guests can stay overnight in each layout.',
      zh: '请提供西港 115 英尺游艇现行总布置图、舱室编号清单、各舱床型与卫浴配置和船员安排。请说明资料中的 12 人包含哪些人员，并分别确认各布局可供多少客人过夜。',
    },
  },
  'dz1600-engine-configurations': {
    cover: '/images/yachts/haifa-dz1600-405-01.webp',
    ids: ['haifa-dz1600-45', 'haifa-dz1600-405'],
    section: 'comparison',
    minutes: {
      en: 3,
      zh: 3,
    },
    template: {
      en: 'Quote the DZ1600 45 kW and 405 kW configurations on separate sheets. Match the hull drawing, engine quantity and rating, person count, working deck and load condition to each. Mark any custom change and identify the document it replaces.',
      zh: '请将 DZ1600 的 45 kW 和 405 kW 配置分表回复。每版分别对应船体图、主机数量与功率、人数、作业甲板和装载状态。若为定制变更，请标明调整项及替代的原文件。',
    },
  },
  'fish-hold-volume-and-catch-weight': {
    cover: '/images/yachts/grandsea-hd-p2230-01.webp',
    ids: ['grandsea-hd-p2230', 'grandsea-hd-p2600'],
    section: 'operations',
    minutes: {
      en: 3,
      zh: 3,
    },
    template: {
      en: 'Please supply the clear hold and hatch dimensions, usable volume after insulation and preservation method for each boat. State the permitted cargo mass and the loading conditions. What box dimensions and packed weights do you need to prepare a stowage plan?',
      zh: '请分别提供各船型的鱼舱和舱口净尺寸、扣除保温层后的净容积及保鲜方案。请注明允许的载货重量与装载条件。制作摆箱图还需哪些箱体尺寸和包装重量？',
    },
  },
  'boat-show-quote-checklist': {
    cover: '/images/yachts/haifa-qw620-05.webp',
    ids: ['haifa-qw620'],
    section: 'delivery',
    minutes: { en: 3, zh: 3 },
    template: {
      en: 'Please identify the boat and engine used for the display and send a dated equipment list for the version you propose. Mark each item as included, optional, display only or pending confirmation. For each change, give the drawing revision, effect on lead time and the load used for the performance figures.',
      zh: '请标明展示艇的具体版本与动力，并提供拟报价版本带日期的设备清单。每项请注明标配、选配、仅供展示或待确认。若有变化，请列明对应图纸版本、对交期的影响和性能数据采用的装载条件。',
    },
  },
  'port-workboat-selection': {
    cover: '/images/yachts/grandsea-hd-190a-01.webp',
    ids: ['grandsea-hd-190a', 'grandsea-al-1500w', 'grandsea-al-1800w'],
    section: 'operations',
    minutes: { en: 3, zh: 3 },
    template: {
      en: 'Please recommend a vessel for the port service itinerary below. For each stop, mark the boarding side, clear working area and loading path on the relevant arrangement drawing. Give drafts for departure and return, the loading condition for each figure, and any operation that still needs an engineering review.',
      zh: '请按我的港区作业行程推荐船型。在相应布置图上逐站标出登乘侧、净作业区和装卸路径，分列离港与返港吃水及各自装载条件，并注明仍需工程复核的作业环节。',
    },
  },
}

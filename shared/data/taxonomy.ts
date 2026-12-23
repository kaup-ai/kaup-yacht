import type { Category } from '../types/catalog.ts'

export const categories: Category[] = [
  {
    id: 'boats',
    slug: 'boats',
    number: '01',
    name: {
      zh: '整船',
      en: 'Boats',
    },
    description: {
      zh: '摩托艇、游艇、渔船、游钓艇、客船、工作船与巡逻艇',
      en: 'Motorboats, yachts, fishing vessels, sportfishing boats, passenger boats, workboats and patrol boats',
    },
    subcategories: [
      {
        id: 'motorboat',
        name: {
          zh: '摩托艇',
          en: 'Motorboats',
        },
      },
      {
        id: 'yacht',
        name: {
          zh: '动力游艇',
          en: 'Motor yachts',
        },
      },
      {
        id: 'fishing',
        name: {
          zh: '渔船与钓鱼艇',
          en: 'Fishing & angling boats',
        },
      },
      {
        id: 'sportfishing',
        name: {
          zh: '游钓艇',
          en: 'Sportfishing boats',
        },
      },
      {
        id: 'passenger',
        name: {
          zh: '客船',
          en: 'Passenger boats',
        },
      },
      {
        id: 'workboat',
        name: {
          zh: '工作船与引航艇',
          en: 'Workboats & pilot boats',
        },
      },
      {
        id: 'patrol',
        name: {
          zh: '巡逻艇',
          en: 'Patrol boats',
        },
      },
    ],
    fields: [
      {
        key: 'boat_type',
        label: {
          zh: '艇型',
          en: 'Boat type',
        },
        type: 'enum',
        options: [
          {
            value: 'motorboat',
            label: {
              zh: '摩托艇',
              en: 'Motorboat',
            },
          },
          {
            value: 'yacht',
            label: {
              zh: '游艇',
              en: 'Yacht',
            },
          },
          {
            value: 'fishing',
            label: {
              zh: '渔船与钓鱼艇',
              en: 'Fishing & angling boat',
            },
          },
          {
            value: 'sportfishing',
            label: {
              zh: '游钓艇',
              en: 'Sportfishing boat',
            },
          },
          {
            value: 'passenger',
            label: {
              zh: '客船',
              en: 'Passenger boats',
            },
          },
          {
            value: 'workboat',
            label: {
              zh: '工作船与引航艇',
              en: 'Workboats & pilot boats',
            },
          },
          {
            value: 'patrol',
            label: {
              zh: '巡逻艇',
              en: 'Patrol boats',
            },
          },
        ],
        required: true,
      },
      {
        key: 'material',
        label: {
          zh: '船体材质',
          en: 'Hull material',
        },
        type: 'enum',
        options: [
          {
            value: 'FRP',
            label: {
              zh: '玻璃钢',
              en: 'FRP',
            },
          },
          {
            value: 'Aluminum',
            label: {
              zh: '铝合金',
              en: 'Aluminum',
            },
          },
          {
            value: 'Steel',
            label: {
              zh: '钢',
              en: 'Steel',
            },
          },
        ],
        required: true,
      },
      {
        key: 'length',
        label: {
          zh: '总长（m）',
          en: 'Length (m)',
        },
        type: 'number',
        options: [],
        required: true,
      },
      {
        key: 'power',
        label: {
          zh: '动力类型',
          en: 'Propulsion',
        },
        type: 'enum',
        options: [
          {
            value: 'diesel',
            label: {
              zh: '柴油',
              en: 'Diesel',
            },
          },
          {
            value: 'gasoline',
            label: {
              zh: '汽油',
              en: 'Gasoline',
            },
          },
          {
            value: 'electric',
            label: {
              zh: '电动',
              en: 'Electric',
            },
          },
          {
            value: 'hybrid',
            label: {
              zh: '混合动力',
              en: 'Hybrid',
            },
          },
        ],
        required: true,
      },
      {
        key: 'speed',
        label: {
          zh: '航速（kn）',
          en: 'Speed (kn)',
        },
        type: 'number',
        options: [],
        required: true,
      },
    ],
    summary: {
      zh: '摩托艇、游艇、渔船、游钓艇、客船、工作船与巡逻艇',
      en: 'Motorboats, yachts, fishing vessels, sportfishing boats, passenger boats, workboats and patrol boats',
    },
    introduction: {
      zh: '整船类目覆盖设计、动力与配置各异的船型。当前画册条目保持询价型展示，参数与商务条件以厂家确认和正式报价为准。',
      en: 'The boats category spans multiple hull, propulsion and configuration types. Brochure entries remain quote-only; specifications and commercial terms require manufacturer confirmation and a formal quotation.',
    },
    selectionNotes: [
      {
        zh: '先确认船长、船宽、吃水、船体材质、动力类型与目标航速，再比较舱室与甲板配置。',
        en: 'Confirm length, beam, draft, hull material, propulsion type and target speed before comparing cabin and deck layouts.',
      },
      {
        zh: '画册未提供的动力类型、航速或尺寸保持“未提供”，不以演示值补齐。',
        en: "Fields not stated in the brochure remain 'not provided' and are never filled with demo values.",
      },
      {
        zh: '整船不公开价格、MOQ、交期或贸易条款，请通过 RFQ 向厂家确认。',
        en: 'No public price, MOQ, lead time or trade terms are listed for boats; confirm them through an RFQ.',
      },
    ],
    applications: [
      {
        zh: '近海与休闲航行',
        en: 'Coastal and leisure cruising',
      },
      {
        zh: '渔业与游钓',
        en: 'Fishing and sportfishing',
      },
      {
        zh: '客运、公务与巡逻',
        en: 'Passenger, utility and patrol duties',
      },
      {
        zh: '旅游与接待',
        en: 'Tourism and hospitality',
      },
    ],
    faq: [
      {
        question: {
          zh: '为什么整船不显示价格和交期？',
          en: 'Why do boats not show prices or lead times?',
        },
        answer: {
          zh: '当前整船数据来自产品画册，未提供可用于报价的商务条款，因此保持询价型展示。',
          en: 'Boat entries are transcribed from product brochures that do not provide quotable commercial terms, so they remain quote-only.',
        },
      },
      {
        question: {
          zh: '缺失的参数如何处理？',
          en: 'How are missing specifications handled?',
        },
        answer: {
          zh: '保持为空并在页面显示未提供，需在询价时向厂家逐项确认。',
          en: 'They remain empty and display as not provided; confirm each item with the manufacturer during an RFQ.',
        },
      },
      {
        question: {
          zh: '可以从其他类目采购配件或涂装吗？',
          en: 'Can I source parts or coatings from other categories?',
        },
        answer: {
          zh: '可以。配件与设备、涂装与养护、售前与售后服务类目提供演示商品与询盘入口。',
          en: 'Yes. Parts & equipment, coatings & care, and services provide demo listings and RFQ entry points.',
        },
      },
    ],
    image: '/images/categories/boats.webp',
    detailImage: '/images/categories/boats-detail.webp',
  },
  {
    id: 'equipment',
    slug: 'equipment',
    number: '02',
    name: {
      zh: '配件与设备',
      en: 'Parts & equipment',
    },
    description: {
      zh: '航行、动力与甲板系统',
      en: 'Navigation, propulsion and deck systems',
    },
    subcategories: [
      {
        id: 'navigation',
        name: {
          zh: '航行设备',
          en: 'Navigation',
        },
      },
      {
        id: 'engine',
        name: {
          zh: '动力系统',
          en: 'Propulsion',
        },
      },
      {
        id: 'deck',
        name: {
          zh: '甲板设备',
          en: 'Deck equipment',
        },
      },
    ],
    fields: [
      {
        key: 'compatible',
        label: {
          zh: '适配船型',
          en: 'Compatible boat type',
        },
        type: 'enum',
        options: [
          {
            value: 'yacht',
            label: {
              zh: '游艇',
              en: 'Yacht',
            },
          },
          {
            value: 'commercial',
            label: {
              zh: '商船',
              en: 'Commercial craft',
            },
          },
          {
            value: 'all',
            label: {
              zh: '全船型',
              en: 'All boats',
            },
          },
        ],
        required: true,
      },
      {
        key: 'brand',
        label: {
          zh: '品牌',
          en: 'Brand',
        },
        type: 'text',
        options: [],
        required: true,
      },
      {
        key: 'model',
        label: {
          zh: '型号',
          en: 'Model',
        },
        type: 'text',
        options: [],
        required: true,
      },
    ],
    summary: {
      zh: '航行、动力与甲板系统',
      en: 'Navigation, propulsion and deck systems',
    },
    introduction: {
      zh: '配件与设备类目覆盖航行设备、动力系统与甲板设备，用于按适配船型、品牌、型号和规格进行核对。',
      en: 'The parts and equipment category covers navigation, propulsion and deck systems, helping buyers check compatibility by boat type, brand, model and specification.',
    },
    selectionNotes: [
      {
        zh: '先核对适配船型、品牌与型号，再确认接口、尺寸和安装条件。',
        en: 'Confirm compatible boat type, brand and model before checking interfaces, dimensions and installation conditions.',
      },
      {
        zh: '演示价格、MOQ 与交期仅用于展示筛选和询盘流程，不代表真实供货承诺。',
        en: 'Demo prices, MOQ and lead times only support the prototype filtering and RFQ flow; they are not real supply commitments.',
      },
      {
        zh: '特殊规格、认证或定制要求请在 RFQ 中明确说明。',
        en: 'State special specifications, certifications or customization requirements clearly in the RFQ.',
      },
    ],
    applications: [
      {
        zh: '驾驶台与导航系统',
        en: 'Helm and navigation systems',
      },
      {
        zh: '主机与推进配置',
        en: 'Engines and propulsion',
      },
      {
        zh: '甲板与锚泊设备',
        en: 'Deck and anchoring equipment',
      },
      {
        zh: '改装与维护',
        en: 'Refit and maintenance',
      },
    ],
    faq: [
      {
        question: {
          zh: '如何确认配件是否适配我的船？',
          en: 'How do I confirm equipment compatibility?',
        },
        answer: {
          zh: '先按类目页的参数筛选，再在产品详情核对其适配船型、品牌、型号与规格，并在 RFQ 中补充安装条件。',
          en: 'Filter by the category parameters, verify compatible boat type, brand, model and specifications on the product page, and add installation details in the RFQ.',
        },
      },
      {
        question: {
          zh: '展示价格能直接下单吗？',
          en: 'Can I order at the displayed price?',
        },
        answer: {
          zh: '不能。当前为演示数据，价格、MOQ 与交期均需供应商确认。',
          en: 'No. All commercial values are demo data and require supplier confirmation.',
        },
      },
      {
        question: {
          zh: '可以同时询价多个配件吗？',
          en: 'Can I request several parts at once?',
        },
        answer: {
          zh: '可以提交通用 RFQ 并列出型号、数量和目标交付条件。',
          en: 'Submit a general RFQ listing the models, quantities and delivery requirements.',
        },
      },
    ],
    image: '/images/categories/equipment.webp',
    detailImage: '/images/categories/equipment-detail.webp',
  },
  {
    id: 'coatings',
    slug: 'coatings',
    number: '03',
    name: {
      zh: '涂装与养护',
      en: 'Coatings & care',
    },
    description: {
      zh: '船体防污、防腐与日常养护',
      en: 'Antifouling, corrosion protection and boat care',
    },
    subcategories: [
      {
        id: 'antifouling',
        name: {
          zh: '防污涂料',
          en: 'Antifouling',
        },
      },
      {
        id: 'primer',
        name: {
          zh: '防腐底漆',
          en: 'Primers',
        },
      },
      {
        id: 'care',
        name: {
          zh: '养护用品',
          en: 'Care products',
        },
      },
    ],
    fields: [
      {
        key: 'afs',
        label: {
          zh: 'AFS 合规',
          en: 'AFS compliance',
        },
        type: 'enum',
        options: [
          {
            value: 'compliant',
            label: {
              zh: '符合',
              en: 'Compliant',
            },
          },
          {
            value: 'pending',
            label: {
              zh: '待确认',
              en: 'Pending',
            },
          },
        ],
        required: true,
      },
      {
        key: 'voc',
        label: {
          zh: 'VOC 标准',
          en: 'VOC standard',
        },
        type: 'enum',
        options: [
          {
            value: 'low',
            label: {
              zh: '低 VOC',
              en: 'Low VOC',
            },
          },
          {
            value: 'standard',
            label: {
              zh: '标准 VOC',
              en: 'Standard VOC',
            },
          },
        ],
        required: true,
      },
      {
        key: 'msds',
        label: {
          zh: 'MSDS 链接',
          en: 'MSDS URL',
        },
        type: 'url',
        options: [],
        required: true,
      },
      {
        key: 'un_number',
        label: {
          zh: 'UN 编号',
          en: 'UN number',
        },
        type: 'text',
        options: [],
        required: true,
      },
      {
        key: 'hazard_class',
        label: {
          zh: '危险等级',
          en: 'Hazard class',
        },
        type: 'text',
        options: [],
        required: true,
      },
      {
        key: 'transport',
        label: {
          zh: '运输限制',
          en: 'Transport restrictions',
        },
        type: 'text',
        options: [],
        required: true,
      },
    ],
    summary: {
      zh: '船体防污、防腐与日常养护',
      en: 'Antifouling, corrosion protection and boat care',
    },
    introduction: {
      zh: '涂装与养护类目覆盖防污涂料、防腐底漆与养护用品，并把 AFS、VOC、MSDS、UN 编号、危险等级与运输限制作为合规核对重点。',
      en: 'The coatings and care category covers antifouling, primers and care products, with AFS, VOC, MSDS, UN number, hazard class and transport restrictions treated as key compliance checks.',
    },
    selectionNotes: [
      {
        zh: '先确认涂料体系与船体材质、使用水域和目标市场要求是否匹配。',
        en: 'Confirm the coating system fits the hull material, operating waters and destination-market requirements.',
      },
      {
        zh: '提交涂装商品前必须补齐 AFS、VOC、MSDS、UN 编号、危险等级与运输限制；演示样例 p12 故意缺项以展示拦截。',
        en: 'AFS, VOC, MSDS, UN number, hazard class and transport restrictions are required before submitting a coating listing; demo sample p12 intentionally omits documents to demonstrate validation.',
      },
      {
        zh: 'MSDS 与运输信息缺失时不得视为可发运或已完成合规确认。',
        en: 'Missing MSDS or transport data must not be treated as shipping-ready or compliance-confirmed.',
      },
    ],
    applications: [
      {
        zh: '船体防污与防腐',
        en: 'Hull antifouling and corrosion protection',
      },
      {
        zh: '底漆与配套体系',
        en: 'Primer systems',
      },
      {
        zh: '甲板与日常养护',
        en: 'Deck care and routine maintenance',
      },
      {
        zh: '出口前合规资料核对',
        en: 'Pre-export compliance document checks',
      },
    ],
    faq: [
      {
        question: {
          zh: '为什么有些涂装商品显示缺项警告？',
          en: 'Why do some coatings show a missing-data warning?',
        },
        answer: {
          zh: '涂装合规字段必须完整。缺项样例用于演示页面警示和发布拦截，不代表资料齐全。',
          en: 'Coating compliance fields must be complete. Incomplete samples demonstrate warnings and submission blocking, not readiness.',
        },
      },
      {
        question: {
          zh: 'MSDS 样例是真实文件吗？',
          en: 'Is the MSDS sample a real document?',
        },
        answer: {
          zh: '不是。它是演示占位文件，不能替代正式安全数据表。',
          en: 'No. It is a demo placeholder and cannot replace a formal safety data sheet.',
        },
      },
      {
        question: {
          zh: '涂层选择需要确认哪些参数？',
          en: 'Which parameters should I confirm for a coating?',
        },
        answer: {
          zh: '确认基材、防污体系、VOC 等级、施工条件、目标市场法规与运输方式。',
          en: 'Confirm substrate, antifouling system, VOC class, application conditions, destination regulations and transport method.',
        },
      },
    ],
    image: '/images/categories/coatings.webp',
    detailImage: '/images/categories/coatings-detail.webp',
  },
  {
    id: 'services',
    slug: 'services',
    number: '04',
    name: {
      zh: '售前与售后',
      en: 'Pre-sale & after-sales',
    },
    description: {
      zh: '选型咨询、交付支持与售后保障',
      en: 'Specification advice, delivery support and after-sales care',
    },
    subcategories: [
      {
        id: 'consultation',
        name: {
          zh: '选型与配置咨询',
          en: 'Specification & configuration',
        },
      },
      {
        id: 'delivery',
        name: {
          zh: '出口交付支持',
          en: 'Export delivery',
        },
      },
      {
        id: 'afterSales',
        name: {
          zh: '售后与备件',
          en: 'After-sales & parts',
        },
      },
    ],
    fields: [
      {
        key: 'service_type',
        label: {
          zh: '服务类型',
          en: 'Service type',
        },
        type: 'enum',
        options: [
          {
            value: 'consultation',
            label: {
              zh: '选型与配置咨询',
              en: 'Specification & configuration',
            },
          },
          {
            value: 'delivery',
            label: {
              zh: '出口交付支持',
              en: 'Export delivery',
            },
          },
          {
            value: 'afterSales',
            label: {
              zh: '售后与备件',
              en: 'After-sales & parts',
            },
          },
        ],
        required: true,
      },
      {
        key: 'region',
        label: {
          zh: '服务地区',
          en: 'Service region',
        },
        type: 'enum',
        options: [
          {
            value: 'asia',
            label: {
              zh: '亚洲',
              en: 'Asia',
            },
          },
          {
            value: 'global',
            label: {
              zh: '全球',
              en: 'Global',
            },
          },
          {
            value: 'europe',
            label: {
              zh: '欧洲',
              en: 'Europe',
            },
          },
        ],
        required: true,
      },
      {
        key: 'content',
        label: {
          zh: '服务内容',
          en: 'Service scope',
        },
        type: 'textarea',
        options: [],
        required: true,
      },
    ],
    summary: {
      zh: '售前选型、出口交付与售后支持',
      en: 'Pre-sales sourcing, export delivery and after-sales support',
    },
    introduction: {
      zh: '售前与售后服务类目覆盖船艇选型与配置咨询、出口运输与清关、交付前检查及海外售后配件支持，帮助买家把需求整理成可执行的采购条件。',
      en: 'The services category covers specification and configuration advisory, export shipping and customs, pre-delivery checks and overseas after-sales support so buyers can turn requirements into actionable procurement terms.',
    },
    selectionNotes: [
      {
        zh: '明确服务范围、覆盖地区、交付物和验收节点后再确认费用与周期。',
        en: 'Clarify service scope, covered regions, deliverables and acceptance milestones before confirming cost and timing.',
      },
      {
        zh: '当前服务条目为演示数据，实际能力、报价与交期需通过 RFQ 确认。',
        en: 'Current service entries are demo data; actual capability, quotation and lead time must be confirmed through an RFQ.',
      },
      {
        zh: '跨境交付时请同时确认贸易术语、目的港、清关责任与售后备件安排。',
        en: 'For cross-border delivery, confirm Incoterms, destination port, customs responsibilities and after-sales parts arrangements.',
      },
    ],
    applications: [
      {
        zh: '购前选型与配置核对',
        en: 'Pre-purchase specification advisory',
      },
      {
        zh: '出口运输与清关',
        en: 'Export shipping and customs',
      },
      {
        zh: '交付前检查与海试',
        en: 'Pre-delivery inspection and sea trial',
      },
      {
        zh: '海外售后与备件',
        en: 'Overseas after-sales and parts',
      },
    ],
    faq: [
      {
        question: {
          zh: '服务范围可以按项目定制吗？',
          en: 'Can service scope be tailored per project?',
        },
        answer: {
          zh: '可以先把目标船型、目的地和服务节点写入 RFQ，由服务商确认可行范围。',
          en: 'Describe the boat type, destination and service milestones in an RFQ so the provider can confirm the feasible scope.',
        },
      },
      {
        question: {
          zh: '服务报价包含哪些内容？',
          en: 'What does a service quote include?',
        },
        answer: {
          zh: '需明确人工、差旅、第三方费用、清关与备件是否包含，当前页面不构成正式报价。',
          en: 'Confirm whether labour, travel, third-party fees, customs and parts are included; this page is not a formal quotation.',
        },
      },
      {
        question: {
          zh: '交付时间如何确定？',
          en: 'How is lead time determined?',
        },
        answer: {
          zh: '由服务商根据船型、港口、文件和现场条件确认，演示交期仅供参考。',
          en: 'The provider confirms timing based on vessel, port, documents and site conditions; demo lead times are indicative only.',
        },
      },
    ],
    image: '/images/categories/services.webp',
    detailImage: '/images/categories/services-detail.webp',
  },
]

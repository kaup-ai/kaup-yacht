import type { KnowledgeTopic } from '../types/catalog.ts'

export const knowledgeTopics: KnowledgeTopic[] = [
  {
    slug: 'boat-selection-parameters',
    order: 1,
    title: {
      zh: '整船选型参数怎么读',
      en: 'How to read boat selection parameters',
    },
    description: {
      zh: '理解船长、船宽、吃水、船体材质、动力类型与航速之间的关系，以及画册参数缺失时应如何核实。',
      en: 'Understand how length, beam, draft, hull material, propulsion and speed relate, and how to verify missing brochure values.',
    },
    categorySlug: 'boats',
  },
  {
    slug: 'hull-material-frp-aluminum',
    order: 2,
    title: {
      zh: '玻璃钢与铝合金船体怎么选',
      en: 'FRP versus aluminum hulls',
    },
    description: {
      zh: '从使用水域、维护方式、载重与目标船型出发，梳理玻璃钢和铝合金船体的核对重点。',
      en: 'Compare FRP and aluminum hulls by operating waters, maintenance, payload and target vessel type.',
    },
    categorySlug: 'boats',
  },
  {
    slug: 'propulsion-outboard-inboard',
    order: 3,
    title: {
      zh: '舷外机、舷内外机与挂机配置核对',
      en: 'Checking outboard, inboard and sterndrive configurations',
    },
    description: {
      zh: '在 RFQ 中明确推进形式、单台/双台配置、功率范围、燃油类型与维护条件，避免仅凭型号名称做假设。',
      en: 'Specify propulsion type, single or twin installation, power range, fuel type and service conditions in an RFQ instead of guessing from a model name.',
    },
    categorySlug: 'boats',
  },
  {
    slug: 'equipment-compatibility',
    order: 4,
    title: {
      zh: '配件与设备适配核对',
      en: 'Checking marine equipment compatibility',
    },
    description: {
      zh: '按适配船型、品牌、型号、接口、尺寸与安装条件核对配件，减少错误采购和返工。',
      en: 'Verify compatible boat type, brand, model, interfaces, dimensions and installation conditions to reduce mis-purchases and rework.',
    },
    categorySlug: 'equipment',
  },
  {
    slug: 'coatings-afs-voc-compliance',
    order: 5,
    title: {
      zh: '船用涂料合规：AFS、VOC、MSDS 与运输限制',
      en: 'Marine coating compliance: AFS, VOC, MSDS and transport limits',
    },
    description: {
      zh: '梳理 AFS、VOC、MSDS、UN 编号、危险等级与运输限制，以及为什么缺项不能按“已合规”处理。',
      en: 'Review AFS, VOC, MSDS, UN number, hazard class and transport restrictions, and why missing fields must not be treated as compliant.',
    },
    categorySlug: 'coatings',
  },
  {
    slug: 'rfq-export-delivery-checklist',
    order: 6,
    title: {
      zh: '跨境船艇采购 RFQ、贸易术语与交期清单',
      en: 'Cross-border boat RFQ, Incoterms and delivery checklist',
    },
    description: {
      zh: '在询盘中一次性写清船型/产品、数量、目的港、贸易术语、交期、验收节点与服务范围。',
      en: 'Capture vessel or product scope, quantity, destination port, Incoterms, delivery target, acceptance milestones and service scope in one RFQ.',
    },
    categorySlug: 'services',
  },
  {
    slug: 'brochure-missing-specs',
    order: 7,
    title: {
      zh: '画册缺失参数为何保持空值',
      en: 'Why missing brochure specifications stay empty',
    },
    description: {
      zh: '解释本项目对画册缺失值、参数冲突和待核实信息的处理方式，以及采购前如何逐项向厂家确认。',
      en: 'Explains how this project handles missing brochure values, conflicting specifications and facts pending confirmation, and how to verify them before procurement.',
    },
    categorySlug: 'boats',
  },
]

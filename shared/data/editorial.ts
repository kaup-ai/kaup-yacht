import type { ApplicationScenario, EditorialEntry } from '../types/catalog.ts'

const t = (zh: string, en: string) => ({ zh, en })

export const news: EditorialEntry[] = [
  {
    slug: 'demo-boat-specification-checklist',
    title: t('演示资讯：整船参数表怎么核对', 'Demo note: reading a boat specification sheet'),
    summary: t(
      '从船长、船宽、吃水、材质与动力开始，区分已知参数、缺失参数和需要厂家确认的配置。',
      'Start with length, beam, draft, material and propulsion to separate confirmed values, missing fields and items requiring manufacturer confirmation.',
    ),
    date: '2026-12-10',
    image: '/images/categories/boats.webp',
    demo: true,
  },
  {
    slug: 'demo-equipment-fit-check',
    title: t('演示资讯：询价前先核对配件适配', 'Demo note: checking equipment fit before an RFQ'),
    summary: t(
      '记录适配船型、品牌、型号与接口条件，能让配件询盘更快得到可执行的答复。',
      'Recording compatible boat type, brand, model and interface details helps a parts RFQ receive an actionable response.',
    ),
    date: '2026-12-04',
    image: '/images/categories/equipment.webp',
    demo: true,
  },
  {
    slug: 'demo-coating-documents',
    title: t(
      '演示资讯：为什么涂装文件缺项会被拦截',
      'Demo note: why missing coating documents block a listing',
    ),
    summary: t(
      'AFS、VOC、MSDS、UN 编号、危险等级和运输限制缺一不可；演示样例 p12 用于展示缺项拦截。',
      'AFS, VOC, MSDS, UN number, hazard class and transport restrictions are all required; demo sample p12 demonstrates missing-document blocking.',
    ),
    date: '2026-11-26',
    image: '/images/categories/coatings.webp',
    demo: true,
  },
  {
    slug: 'demo-export-delivery-handoff',
    title: t(
      '演示资讯：出口交付交接要确认什么',
      'Demo note: what to confirm in an export delivery handoff',
    ),
    summary: t(
      '贸易术语、目的港、清关责任、交付前检查与售后备件范围，应在询盘阶段写入同一份需求。',
      'Incoterms, destination port, customs responsibility, pre-delivery checks and spare-parts scope belong in the same inquiry brief.',
    ),
    date: '2026-11-18',
    image: '/images/categories/services.webp',
    demo: true,
  },
]

export const exhibitions: EditorialEntry[] = [
  {
    slug: 'demo-coastal-boat-sourcing-week',
    title: t('演示活动：近海船艇采购周', 'Demo event: Coastal Boat Sourcing Week'),
    summary: t(
      '演示展会，用于展示船型对比、画册参数核对与询盘准备流程，不代表真实活动。',
      'A demo exhibition entry for comparing boat types, checking brochure specifications and preparing inquiries; not a real event.',
    ),
    date: '2027-04-12',
    location: t('中国大连', 'Dalian, China'),
    image: '/images/categories/boats.webp',
    demo: true,
  },
  {
    slug: 'demo-marine-equipment-fit-expo',
    title: t('演示活动：船用设备适配展', 'Demo event: Marine Equipment Fit Expo'),
    summary: t(
      '演示展会，聚焦驾驶台设备、动力系统与甲板设备的适配核对，不代表真实排期。',
      'A demo exhibition focused on helm, propulsion and deck equipment compatibility checks; not a real schedule.',
    ),
    date: '2027-06-08',
    location: t('中国上海', 'Shanghai, China'),
    image: '/images/categories/equipment.webp',
    demo: true,
  },
  {
    slug: 'demo-coating-compliance-forum',
    title: t('演示活动：船用涂料合规论坛', 'Demo event: Marine Coating Compliance Forum'),
    summary: t(
      '演示论坛，讨论 AFS、VOC、MSDS、UN 运输信息与出口文件准备，不代表真实活动。',
      'A demo forum on AFS, VOC, MSDS, UN transport information and export documentation; not a real event.',
    ),
    date: '2027-09-15',
    location: t('新加坡', 'Singapore'),
    image: '/images/categories/coatings.webp',
    demo: true,
  },
  {
    slug: 'demo-export-support-roundtable',
    title: t('演示活动：船艇出口服务圆桌', 'Demo event: Boat Export Support Roundtable'),
    summary: t(
      '演示圆桌，讨论出口交付、目的港清关、交付前检查与备件支持范围，不代表真实活动。',
      'A demo roundtable on export delivery, destination customs, pre-delivery checks and spare-parts support; not a real event.',
    ),
    date: '2027-11-03',
    location: t('中国青岛', 'Qingdao, China'),
    image: '/images/categories/services.webp',
    demo: true,
  },
]

export const applications: ApplicationScenario[] = [
  {
    slug: 'motor-yachts',
    name: t('游艇与摩托艇', 'Motor yachts & cruisers'),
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
    image: '/images/yachts/ow-x62-01.webp',
  },
  {
    slug: 'sportfishing',
    name: t('钓鱼与游钓', 'Fishing & sportfishing'),
    description: t(
      '关注甲板作业空间、推进配置、稳定性与储物能力。',
      'Focus on working deck space, propulsion, stability and storage.',
    ),
    icon: 'i-lucide-compass',
    image: '/images/categories/equipment.webp',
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

import type { Product } from '../types/catalog.ts'

export const products: Product[] = [
  {
    id: 'xigang-115',
    slug: 'xigang-115',
    category_id: 'boats',
    subcategory_id: 'yacht',
    i18n: {
      zh: {
        title: '西港 115 英尺豪华游艇',
        description:
          '西港 115 英尺游艇总长 35.37 米，型宽 8 米。画册展示了驾驶室、沙龙、用餐区、客舱、卫浴间和露天休息区，可对照照片评估接待与住宿空间。\n\n该艇定员 12 人，设计航速 22 节。计划用于沿海接待时，请提供常用泊位的宽度、靠泊水深和过夜人数，以便核对舱室布置、床位数及满载吃水。',
      },
      en: {
        title: 'Xigang 115 ft Luxury Motor Yacht',
        description:
          'The 35.37 m Xigang has an 8 m beam. The gallery shows the helm, saloon, dining area, cabin, bathroom and open deck, giving buyers a view of both the guest spaces and the accommodations.\n\nThe coastal configuration lists 12 people on board and a design speed of 22 knots. For an overnight itinerary, share the berth width, water depth and number of overnight guests to confirm the cabin plan, berth count and loaded draft.',
      },
    },
    media: [
      '/images/yachts/xigang-115-01.webp',
      '/images/yachts/xigang-115-02.webp',
      '/images/yachts/xigang-115-03.webp',
      '/images/yachts/xigang-115-04.webp',
      '/images/yachts/xigang-115-05.webp',
      '/images/yachts/xigang-115-06.webp',
      '/images/yachts/xigang-115-07.webp',
    ],
    parameters: {
      boat_type: 'yacht',
      material: null,
      length: 35.37,
      power: null,
      speed: 22,
      specs: [
        {
          key: {
            zh: '型宽',
            en: 'Beam',
          },
          value: '8.00 m',
        },
        {
          key: {
            zh: '型深',
            en: 'Depth',
          },
          value: '3.80 m',
        },
        {
          key: {
            zh: '吃水',
            en: 'Draft',
          },
          value: '1.80 m',
        },
        {
          key: {
            zh: '排水量',
            en: 'Displacement',
          },
          value: '172 t',
        },
        {
          key: {
            zh: '定员',
            en: 'Persons on board',
          },
          value: '12',
        },
        {
          key: {
            zh: '主机功率',
            en: 'Engine power',
          },
          value: '2 × 1925 hp',
        },
        {
          key: {
            zh: '设计航速',
            en: 'Design speed',
          },
          value: '22 kn',
        },
        {
          key: {
            zh: '航区',
            en: 'Operating area',
          },
          value: {
            zh: '沿海航区',
            en: 'Coastal waters',
          },
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'xigang',
      supplierSlug: 'xigang',
      name: {
        zh: '威海西港游艇有限公司',
        en: 'Weihai Xigang Yacht',
      },
      country: 'China',
      verified: null,
      products_count: 1,
    },
    updated_at: '2026-12-23T07:30:00Z',
    status: 'published',
  },
  {
    id: 'grandsea-hd-f40b',
    slug: 'grandsea-hd-f40b',
    category_id: 'boats',
    subcategory_id: 'sportfishing',
    i18n: {
      zh: {
        title: '丽海 HD-F40B 12 米玻璃钢舱式游钓艇',
        description:
          'HD-F40B 是一款宽 3.2 米的玻璃钢舱式游钓艇，推荐配置为两台 300 马力舷外机。资料列出 10 人和 1,400 升燃油容量。\n\n安排单日海钓行程时，可以提供单程距离、钓手人数和随船装备重量，请厂家核算相应载荷下的巡航油耗和可用甲板空间。',
      },
      en: {
        title: 'Grandsea HD-F40B 12 m Cabin Sportfishing Boat',
        description:
          'The HD-F40B combines a 3.2 m beam with a sheltered helm and twin 300 hp outboards in the recommended configuration. The specification lists 10 people and a 1,400 L fuel tank.\n\nFor a day fishing trip, give the builder the distance to the fishing grounds, party size and gear weight. Ask for cruise fuel burn at that load and a deck plan showing the available fishing positions.',
      },
    },
    media: ['/images/yachts/grandsea-hd-f40b-01.webp', '/images/yachts/grandsea-hd-f40b-02.webp'],
    parameters: {
      boat_type: 'sportfishing',
      material: 'FRP',
      length: 12.0,
      power: null,
      speed: 36,
      specs: [
        {
          key: {
            zh: '船宽',
            en: 'Beam',
          },
          value: '3.2 m',
        },
        {
          key: {
            zh: '型深',
            en: 'Depth',
          },
          value: '1.87 m',
        },
        {
          key: {
            zh: '载客人数',
            en: 'Passengers',
          },
          value: '10',
        },
        {
          key: {
            zh: '推荐动力',
            en: 'Recommended power',
          },
          value: '2 × 300 hp',
        },
        {
          key: {
            zh: '吃水',
            en: 'Draft',
          },
          value: '0.62 m',
        },
        {
          key: {
            zh: '燃油舱容量',
            en: 'Fuel capacity',
          },
          value: '1,400 L',
        },
        {
          key: {
            zh: '重量',
            en: 'Weight',
          },
          value: '3,500 kg',
        },
        {
          key: {
            zh: '推进形式',
            en: 'Drive arrangement',
          },
          value: {
            zh: '舷外机',
            en: 'Outboards',
          },
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'grandsea',
      supplierSlug: 'grandsea',
      name: {
        zh: '青岛丽海船艇有限公司',
        en: 'Qingdao Grandsea Boat Co., Ltd.',
      },
      country: 'China',
      verified: null,
      products_count: 13,
    },
    updated_at: '2026-12-23T07:30:00Z',
    status: 'published',
  },
  {
    id: 'grandsea-hd-2400',
    slug: 'grandsea-hd-2400',
    category_id: 'boats',
    subcategory_id: 'passenger',
    i18n: {
      zh: {
        title: '丽海 HD-2400 24 米钢铝结构观光客船',
        description:
          'HD-2400 采用钢质船体和铝合金上层建筑，船宽 5.5 米。厂家列出 40 至 100 个座位的布置范围，画册展示了双侧座席和中间通道。\n\n观光和餐饮航线对座位间距及通道的要求不同。询价时请注明计划座位数、是否设置餐桌和码头条件，索取对应布置图及满载营运航速。20 节为最高航速。',
      },
      en: {
        title: 'Grandsea HD-2400 24 m Sightseeing Passenger Boat',
        description:
          'The HD-2400 pairs a steel hull with an aluminum superstructure. Its 5.5 m beam accommodates a range of layouts listed at 40 to 100 seats. The brochure shows rows on either side of a central aisle.\n\nFor sightseeing or dining trips, specify the seat count, table layout and landing facilities. Request the matching seating plan and loaded service speed. The listed 20 knots is the maximum speed.',
      },
    },
    media: ['/images/yachts/grandsea-hd-2400-01.webp', '/images/yachts/grandsea-hd-2400-02.webp'],
    parameters: {
      boat_type: 'passenger',
      material: 'Steel',
      length: 24.0,
      power: null,
      speed: 20,
      specs: [
        {
          key: {
            zh: '船宽',
            en: 'Beam',
          },
          value: '5.5 m',
        },
        {
          key: {
            zh: '座位数',
            en: 'Seats',
          },
          value: '40–100',
        },
        {
          key: {
            zh: '推荐动力',
            en: 'Recommended power',
          },
          value: '2 × 550 hp',
        },
        {
          key: {
            zh: '上层建筑',
            en: 'Superstructure',
          },
          value: {
            zh: '铝合金',
            en: 'Aluminum',
          },
        },
        {
          key: {
            zh: '平均吃水',
            en: 'Average draft',
          },
          value: '0.95 m',
        },
        {
          key: {
            zh: '水线长',
            en: 'Waterline length',
          },
          value: '22.5 m',
        },
        {
          key: {
            zh: '型深',
            en: 'Depth',
          },
          value: '1.43 m',
        },
        {
          key: {
            zh: '排水量',
            en: 'Displacement',
          },
          value: '40 t',
        },
        {
          key: {
            zh: '最高航速',
            en: 'Maximum speed',
          },
          value: '20 kn',
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'grandsea',
      supplierSlug: 'grandsea',
      name: {
        zh: '青岛丽海船艇有限公司',
        en: 'Qingdao Grandsea Boat Co., Ltd.',
      },
      country: 'China',
      verified: null,
      products_count: 13,
    },
    updated_at: '2026-12-23T07:30:00Z',
    status: 'published',
  },
  {
    id: 'grandsea-hd-190a',
    slug: 'grandsea-hd-190a',
    category_id: 'boats',
    subcategory_id: 'workboat',
    i18n: {
      zh: {
        title: '丽海 HD-190A 19 米铝合金引航艇',
        description:
          'HD-190A 采用 5083 铝合金船体，配双轴螺旋桨推进，参考动力为两台 736 千瓦主机。厂家在 18 节航速下列出的航行半径为 400 海里，最高航速为 29 节。\n\n安排引航员接送时，请注明登乘侧、目标船舶的干舷范围和海况，以便确认护舷、扶手和登乘区布置。',
      },
      en: {
        title: 'Grandsea HD-190A 19 m Aluminum Pilot Boat',
        description:
          'The HD-190A is a 5083 aluminum pilot boat with twin shafts and two 736 kW engines in the reference configuration. The builder specifies a cruising radius of 400 nautical miles at 18 knots and a maximum speed of 29 knots.\n\nFor pilot transfers, include the preferred boarding side, freeboard range of the vessels served and local sea conditions. These details help the yard specify fenders, handrails and access to the boarding station.',
      },
    },
    media: ['/images/yachts/grandsea-hd-190a-01.webp', '/images/yachts/grandsea-hd-190a-02.webp'],
    parameters: {
      boat_type: 'workboat',
      material: 'Aluminum',
      length: 19.0,
      power: null,
      speed: 29,
      specs: [
        {
          key: {
            zh: '船宽',
            en: 'Beam',
          },
          value: '5.5 m',
        },
        {
          key: {
            zh: '人员配置',
            en: 'Complement',
          },
          value: '4+2',
        },
        {
          key: {
            zh: '推荐动力',
            en: 'Recommended power',
          },
          value: '2 × 736 kW',
        },
        {
          key: {
            zh: '铝合金牌号',
            en: 'Aluminum grade',
          },
          value: '5083',
        },
        {
          key: {
            zh: '吃水',
            en: 'Draft',
          },
          value: '1.2 m',
        },
        {
          key: {
            zh: '水线长',
            en: 'Waterline length',
          },
          value: '18.07 m',
        },
        {
          key: {
            zh: '燃油舱容量',
            en: 'Fuel capacity',
          },
          value: '4,000 L',
        },
        {
          key: {
            zh: '航行半径',
            en: 'Cruising radius',
          },
          value: {
            zh: '18 节时 400 海里',
            en: '400 nmi at 18 kn',
          },
        },
        {
          key: {
            zh: '最高航速',
            en: 'Maximum speed',
          },
          value: '29 kn',
        },
        {
          key: {
            zh: '参考主机',
            en: 'Reference engine',
          },
          value: 'Scania DI16 076M',
        },
        {
          key: {
            zh: '推进形式',
            en: 'Drive arrangement',
          },
          value: {
            zh: '双轴螺旋桨',
            en: 'Twin shafts with propellers',
          },
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'grandsea',
      supplierSlug: 'grandsea',
      name: {
        zh: '青岛丽海船艇有限公司',
        en: 'Qingdao Grandsea Boat Co., Ltd.',
      },
      country: 'China',
      verified: null,
      products_count: 13,
    },
    updated_at: '2026-12-23T07:30:00Z',
    status: 'published',
  },
  {
    id: 'grandsea-al-1500w',
    slug: 'grandsea-al-1500w',
    category_id: 'boats',
    subcategory_id: 'workboat',
    i18n: {
      zh: {
        title: '丽海 AL-1500W 15.2 米铝合金双体工作船',
        description:
          'AL-1500W 是一款船宽 6.2 米的双体工作船。厂家列出的平均吃水为 0.63 米，排水量为 16.21 吨，参考人员配置为 4 人。\n\n如需搭载作业设备，请给出设备重量、占地尺寸及安装位置，索取可用甲板尺寸、允许载荷和装载后的吃水数据。',
      },
      en: {
        title: 'Grandsea AL-1500W 15.2 m Aluminum Utility Catamaran',
        description:
          'The AL-1500W is a twin-hull utility boat with a 6.2 m beam and a listed complement of four. Its average draft is 0.63 m and displacement is 16.21 tonnes.\n\nFor deck-mounted equipment, provide the weight, footprint and proposed mounting position. Ask the yard to confirm usable deck dimensions, allowable payload and draft with that equipment installed.',
      },
    },
    media: ['/images/yachts/grandsea-al-1500w-01.webp', '/images/yachts/grandsea-al-1500w-02.webp'],
    parameters: {
      boat_type: 'workboat',
      material: 'Aluminum',
      length: 15.2,
      power: null,
      speed: 14,
      specs: [
        {
          key: {
            zh: '船宽',
            en: 'Beam',
          },
          value: '6.2 m',
        },
        {
          key: {
            zh: '人员配置',
            en: 'Complement',
          },
          value: '4',
        },
        {
          key: {
            zh: '推荐动力',
            en: 'Recommended power',
          },
          value: '2 × 278 hp',
        },
        {
          key: {
            zh: '船体形式',
            en: 'Hull form',
          },
          value: {
            zh: '双体',
            en: 'Catamaran',
          },
        },
        {
          key: {
            zh: '平均吃水',
            en: 'Average draft',
          },
          value: '0.63 m',
        },
        {
          key: {
            zh: '水线长',
            en: 'Waterline length',
          },
          value: '14.1 m',
        },
        {
          key: {
            zh: '型深',
            en: 'Depth',
          },
          value: '1.58 m',
        },
        {
          key: {
            zh: '排水量',
            en: 'Displacement',
          },
          value: '16.21 t',
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'grandsea',
      supplierSlug: 'grandsea',
      name: {
        zh: '青岛丽海船艇有限公司',
        en: 'Qingdao Grandsea Boat Co., Ltd.',
      },
      country: 'China',
      verified: null,
      products_count: 13,
    },
    updated_at: '2026-12-23T07:30:00Z',
    status: 'published',
  },
  {
    id: 'grandsea-hd-p2230',
    slug: 'grandsea-hd-p2230',
    category_id: 'boats',
    subcategory_id: 'fishing',
    i18n: {
      zh: {
        title: '丽海 HD-P2230 22.3 米钢质商用渔船',
        description:
          'HD-P2230 的钢质船体宽 6.7 米，船中吃水 3.2 米。厂家列出的储鱼量为 45 吨，燃油容量为 35,000 升，人员配置为 23 人。\n\n评估航次周转时，请说明目标渔获、保鲜方式和预计海上作业天数。可向厂家索取鱼舱分隔、制冷负荷和不同装载状态下的油耗表。',
      },
      en: {
        title: 'Grandsea HD-P2230 22.3 m Steel Commercial Fishing Vessel',
        description:
          'The HD-P2230 is a steel fishing vessel with a 6.7 m beam and a 3.2 m midship draft. The builder lists storage for 45 tonnes of catch, 35,000 L of fuel and a complement of 23.\n\nTo assess trip duration, specify the target catch, preservation method and days at sea. Request the hold arrangement, refrigeration requirements and fuel consumption at the expected departure and return loads.',
      },
    },
    media: ['/images/yachts/grandsea-hd-p2230-01.webp', '/images/yachts/grandsea-hd-p2230-02.webp'],
    parameters: {
      boat_type: 'fishing',
      material: 'Steel',
      length: 22.3,
      power: null,
      speed: 10,
      specs: [
        {
          key: {
            zh: '船宽',
            en: 'Beam',
          },
          value: '6.70 m',
        },
        {
          key: {
            zh: '人员配置',
            en: 'Complement',
          },
          value: '23',
        },
        {
          key: {
            zh: '推荐动力',
            en: 'Recommended power',
          },
          value: '500 hp',
        },
        {
          key: {
            zh: '型深',
            en: 'Depth',
          },
          value: '4.50 m',
        },
        {
          key: {
            zh: '船中吃水',
            en: 'Midship draft',
          },
          value: '3.2 m',
        },
        {
          key: {
            zh: '燃油舱容量',
            en: 'Fuel capacity',
          },
          value: '35,000 L',
        },
        {
          key: {
            zh: '储鱼量',
            en: 'Fish storage',
          },
          value: '45 t',
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'grandsea',
      supplierSlug: 'grandsea',
      name: {
        zh: '青岛丽海船艇有限公司',
        en: 'Qingdao Grandsea Boat Co., Ltd.',
      },
      country: 'China',
      verified: null,
      products_count: 13,
    },
    updated_at: '2026-12-23T07:30:00Z',
    status: 'published',
  },
  {
    id: 'grandsea-al-1800w',
    slug: 'grandsea-al-1800w',
    category_id: 'boats',
    subcategory_id: 'workboat',
    i18n: {
      zh: {
        title: '丽海 AL-1800W 18 米铝合金登陆工作船',
        description:
          'AL-1800W 的船宽为 7 米，采用 5083 铝合金，底板厚度为 6 毫米。厂家效果图展示了艏部跳板、开放式货运甲板与驾驶室位置。\n\n额定载货量列为 21 吨，人员配置为 2 至 12 人。请提供单件货物的尺寸、重量及装卸方式，分别确认跳板承载能力和人货组合限制。',
      },
      en: {
        title: 'Grandsea AL-1800W 18 m Aluminum Landing Craft',
        description:
          'The AL-1800W has a 7 m beam and 6 mm bottom plating in 5083 aluminum. The builder’s renderings show the bow ramp, open cargo deck and wheelhouse position.\n\nThe specification lists a 21 tonne cargo capacity and a complement of 2 to 12. Share the size and weight of the heaviest item and the loading method to verify ramp capacity and the permitted combination of personnel and cargo.',
      },
    },
    media: ['/images/yachts/grandsea-al-1800w-01.webp', '/images/yachts/grandsea-al-1800w-02.webp'],
    parameters: {
      boat_type: 'workboat',
      material: 'Aluminum',
      length: 18.0,
      power: null,
      speed: 12,
      specs: [
        {
          key: {
            zh: '船宽',
            en: 'Beam',
          },
          value: '7 m',
        },
        {
          key: {
            zh: '人员配置',
            en: 'Complement',
          },
          value: '2–12',
        },
        {
          key: {
            zh: '推荐动力',
            en: 'Recommended power',
          },
          value: '2 × 200 hp',
        },
        {
          key: {
            zh: '载货量',
            en: 'Cargo capacity',
          },
          value: '21 t',
        },
        {
          key: {
            zh: '铝合金牌号',
            en: 'Aluminum grade',
          },
          value: '5083',
        },
        {
          key: {
            zh: '底板厚度',
            en: 'Bottom plating',
          },
          value: '6 mm',
        },
        {
          key: {
            zh: '型深',
            en: 'Depth',
          },
          value: '1.4 m',
        },
        {
          key: {
            zh: '重量',
            en: 'Weight',
          },
          value: '12 t',
        },
        {
          key: {
            zh: '图片说明',
            en: 'Illustrations',
          },
          value: {
            zh: '厂家提供的效果图',
            en: 'Builder’s renderings',
          },
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'grandsea',
      supplierSlug: 'grandsea',
      name: {
        zh: '青岛丽海船艇有限公司',
        en: 'Qingdao Grandsea Boat Co., Ltd.',
      },
      country: 'China',
      verified: null,
      products_count: 13,
    },
    updated_at: '2026-12-23T07:30:00Z',
    status: 'published',
  },
  {
    id: 'grandsea-hd-p1600',
    slug: 'grandsea-hd-p1600',
    category_id: 'boats',
    subcategory_id: 'fishing',
    i18n: {
      zh: {
        title: '丽海 HD-P1600 16.5 米钢质尾拖网渔船',
        description:
          'HD-P1600 是一款 16.5 米钢质尾拖网渔船，平均吃水 1.2 米。参考配置包括一台 220 马力康明斯主机、轴系螺旋桨和液压操舵系统。\n\n请根据网具尺寸、目标拖速和渔获保鲜方式，向厂家核实绞机配置、尾甲板布置及鱼舱容量。资料所列 11 节为船舶航速，拖网工况需另行确认。',
      },
      en: {
        title: 'Grandsea HD-P1600 16.5 m Steel Stern Trawler',
        description:
          'The HD-P1600 is a steel stern trawler with a 1.2 m average draft. The reference package includes a single 220 hp Cummins engine, shaft drive and hydraulic steering.\n\nSpecify the net dimensions, target towing speed and catch preservation method to confirm the winch package, aft deck layout and hold capacity. Ask for towing performance separately from the listed vessel speed of 11 knots.',
      },
    },
    media: ['/images/yachts/grandsea-hd-p1600-01.webp', '/images/yachts/grandsea-hd-p1600-02.webp'],
    parameters: {
      boat_type: 'fishing',
      material: 'Steel',
      length: 16.5,
      power: null,
      speed: 11,
      specs: [
        {
          key: {
            zh: '船宽',
            en: 'Beam',
          },
          value: '4.80 m',
        },
        {
          key: {
            zh: '人员配置',
            en: 'Complement',
          },
          value: '6',
        },
        {
          key: {
            zh: '推荐动力',
            en: 'Recommended power',
          },
          value: '220 hp',
        },
        {
          key: {
            zh: '平均吃水',
            en: 'Average draft',
          },
          value: '1.2 m',
        },
        {
          key: {
            zh: '型深',
            en: 'Depth',
          },
          value: '1.8 m',
        },
        {
          key: {
            zh: '水线长',
            en: 'Waterline length',
          },
          value: '14.65 m',
        },
        {
          key: {
            zh: '排水量',
            en: 'Displacement',
          },
          value: '39 t',
        },
        {
          key: {
            zh: '参考主机',
            en: 'Reference engine',
          },
          value: 'Cummins 6CTA8.3-M220',
        },
        {
          key: {
            zh: '推进形式',
            en: 'Drive arrangement',
          },
          value: {
            zh: '轴系螺旋桨',
            en: 'Shaft and propeller',
          },
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'grandsea',
      supplierSlug: 'grandsea',
      name: {
        zh: '青岛丽海船艇有限公司',
        en: 'Qingdao Grandsea Boat Co., Ltd.',
      },
      country: 'China',
      verified: null,
      products_count: 13,
    },
    updated_at: '2026-12-23T07:30:00Z',
    status: 'published',
  },
  {
    id: 'grandsea-hd-p2600',
    slug: 'grandsea-hd-p2600',
    category_id: 'boats',
    subcategory_id: 'fishing',
    i18n: {
      zh: {
        title: '丽海 HD-P2600 25.5 米玻璃钢延绳钓渔船',
        description:
          'HD-P2600 采用玻璃钢船体，型深 3.5 米，设计吃水 2 米。鱼舱容积为 75 立方米，燃油容量为 16,000 升。画册中的两张效果图展示了侧面和俯视布局。\n\n请说明计划使用的延绳长度、收放设备和渔获冷藏方式，以便确认作业区布局、设备用电量和鱼舱可用容积。',
      },
      en: {
        title: 'Grandsea HD-P2600 25.5 m FRP Longliner',
        description:
          'The HD-P2600 is a fiberglass longliner with a 3.5 m depth and 2 m design draft. The specification lists a 75 m³ fish hold and 16,000 L of fuel. Two renderings show the vessel from the side and above.\n\nSpecify the line length, hauling equipment and chilling method so the builder can confirm the working deck layout, electrical demand and usable hold volume.',
      },
    },
    media: ['/images/yachts/grandsea-hd-p2600-01.webp', '/images/yachts/grandsea-hd-p2600-02.webp'],
    parameters: {
      boat_type: 'fishing',
      material: 'FRP',
      length: 25.5,
      power: null,
      speed: 12,
      specs: [
        {
          key: {
            zh: '船宽',
            en: 'Beam',
          },
          value: '6.50 m',
        },
        {
          key: {
            zh: '人员配置',
            en: 'Complement',
          },
          value: '14',
        },
        {
          key: {
            zh: '推荐动力',
            en: 'Recommended power',
          },
          value: '650 hp',
        },
        {
          key: {
            zh: '型深',
            en: 'Depth',
          },
          value: '3.50 m',
        },
        {
          key: {
            zh: '设计吃水',
            en: 'Design draft',
          },
          value: '2.0 m',
        },
        {
          key: {
            zh: '鱼舱容积',
            en: 'Fish hold volume',
          },
          value: '75 m³',
        },
        {
          key: {
            zh: '燃油舱容量',
            en: 'Fuel capacity',
          },
          value: '16,000 L',
        },
        {
          key: {
            zh: '图片说明',
            en: 'Illustrations',
          },
          value: {
            zh: '厂家提供的效果图',
            en: 'Builder’s renderings',
          },
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'grandsea',
      supplierSlug: 'grandsea',
      name: {
        zh: '青岛丽海船艇有限公司',
        en: 'Qingdao Grandsea Boat Co., Ltd.',
      },
      country: 'China',
      verified: null,
      products_count: 13,
    },
    updated_at: '2026-12-23T07:30:00Z',
    status: 'published',
  },
  {
    id: 'grandsea-hd-f57',
    slug: 'grandsea-hd-f57',
    category_id: 'boats',
    subcategory_id: 'sportfishing',
    i18n: {
      zh: {
        title: '丽海 HD-F57 16 米玻璃钢舷内机游钓艇',
        description:
          'HD-F57 采用单台 550 马力舷内机，参考配置列有 Volvo D8-550 主机、ZF 286A 齿轮箱及 8 千瓦发电机。艇宽 3.8 米，平均吃水 0.63 米。\n\n资料分别列出 30 节航速和 200 海里航程。规划出海时，请按载客人数和钓具重量确认航程对应的巡航速度及燃油余量。',
      },
      en: {
        title: 'Grandsea HD-F57 16 m Inboard Sportfishing Boat',
        description:
          'The HD-F57 uses a single 550 hp inboard. The reference package lists a Volvo D8-550, a ZF 286A gearbox and an 8 kW generator. Beam is 3.8 m and average draft is 0.63 m.\n\nThe builder lists 30 knots and a range of 200 nautical miles separately. For a planned trip, confirm the cruising speed and fuel reserve behind the range figure at the intended passenger and gear load.',
      },
    },
    media: ['/images/yachts/grandsea-hd-f57-01.webp', '/images/yachts/grandsea-hd-f57-02.webp'],
    parameters: {
      boat_type: 'sportfishing',
      material: 'FRP',
      length: 16.0,
      power: null,
      speed: 30,
      specs: [
        {
          key: {
            zh: '船宽',
            en: 'Beam',
          },
          value: '3.8 m',
        },
        {
          key: {
            zh: '型深',
            en: 'Depth',
          },
          value: '1.65 m',
        },
        {
          key: {
            zh: '载客人数',
            en: 'Passengers',
          },
          value: '12',
        },
        {
          key: {
            zh: '推荐动力',
            en: 'Recommended power',
          },
          value: '1 × 550 hp',
        },
        {
          key: {
            zh: '平均吃水',
            en: 'Average draft',
          },
          value: '0.63 m',
        },
        {
          key: {
            zh: '水线长',
            en: 'Waterline length',
          },
          value: '14.12 m',
        },
        {
          key: {
            zh: '排水量',
            en: 'Displacement',
          },
          value: '11.8 t',
        },
        {
          key: {
            zh: '航程',
            en: 'Range',
          },
          value: {
            zh: '200 海里',
            en: '200 nmi',
          },
        },
        {
          key: {
            zh: '参考主机',
            en: 'Reference engine',
          },
          value: 'Volvo D8-550',
        },
        {
          key: {
            zh: '参考齿轮箱',
            en: 'Reference gearbox',
          },
          value: 'ZF 286A',
        },
        {
          key: {
            zh: '发电机组',
            en: 'Generator',
          },
          value: '8 kW',
        },
        {
          key: {
            zh: '推进形式',
            en: 'Drive arrangement',
          },
          value: {
            zh: '舷内机',
            en: 'Inboard',
          },
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'grandsea',
      supplierSlug: 'grandsea',
      name: {
        zh: '青岛丽海船艇有限公司',
        en: 'Qingdao Grandsea Boat Co., Ltd.',
      },
      country: 'China',
      verified: null,
      products_count: 13,
    },
    updated_at: '2026-12-23T07:30:00Z',
    status: 'published',
  },
  {
    id: 'grandsea-hd-f77',
    slug: 'grandsea-hd-f77',
    category_id: 'boats',
    subcategory_id: 'sportfishing',
    i18n: {
      zh: {
        title: '丽海 HD-F77 23.5 米玻璃钢海钓艇',
        description:
          'HD-F77 总长 23.5 米，船宽 5.2 米，推荐双机配置为每台 545 马力。厂家将该型号用于金枪鱼、马林鱼等大型鱼类的海钓场景。\n\n如用于包船海钓，请说明同时作钓人数、目标钓区距离和是否过夜，索取钓位间距、鱼获存放设施、床位及巡航油耗资料。',
      },
      en: {
        title: 'Grandsea HD-F77 23.5 m Fiberglass Sportfishing Boat',
        description:
          'The HD-F77 is a 23.5 m fiberglass sportfishing boat with a 5.2 m beam and a recommended pair of 545 hp engines. The builder describes it for offshore fishing trips targeting tuna and marlin.\n\nFor a charter layout, specify how many anglers will fish at once, the distance to the grounds and any overnight stays. Ask for the spacing between fishing stations, catch storage, berths and cruise fuel burn.',
      },
    },
    media: ['/images/yachts/grandsea-hd-f77-01.webp', '/images/yachts/grandsea-hd-f77-02.webp'],
    parameters: {
      boat_type: 'sportfishing',
      material: 'FRP',
      length: 23.5,
      power: null,
      speed: 25,
      specs: [
        {
          key: {
            zh: '船宽',
            en: 'Beam',
          },
          value: '5.2 m',
        },
        {
          key: {
            zh: '型深',
            en: 'Depth',
          },
          value: '2.35 m',
        },
        {
          key: {
            zh: '载客人数',
            en: 'Passengers',
          },
          value: '12',
        },
        {
          key: {
            zh: '推荐动力',
            en: 'Recommended power',
          },
          value: '2 × 545 hp',
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'grandsea',
      supplierSlug: 'grandsea',
      name: {
        zh: '青岛丽海船艇有限公司',
        en: 'Qingdao Grandsea Boat Co., Ltd.',
      },
      country: 'China',
      verified: null,
      products_count: 13,
    },
    updated_at: '2026-12-23T07:30:00Z',
    status: 'published',
  },
  {
    id: 'grandsea-al-127p',
    slug: 'grandsea-al-127p',
    category_id: 'boats',
    subcategory_id: 'patrol',
    i18n: {
      zh: {
        title: '丽海 AL-127P 12.667 米铝合金巡逻艇',
        description:
          'AL-127P 的水线长为 11.22 米，船宽 3.258 米。厂家参考配置列出两台 Suzuki DF350APX 舷外机，人员配置标为 14+2。\n\n选型时请确认人员分工及座位图。厂家列出的 200 海里为航行半径，询价时可要求说明测试载荷及对应航速。',
      },
      en: {
        title: 'Grandsea AL-127P 12.667 m Aluminum Patrol Boat',
        description:
          'The AL-127P has an 11.22 m waterline and a 3.258 m beam. The reference configuration pairs two Suzuki DF350APX outboards with a listed complement of 14+2.\n\nRequest the seating plan to confirm how the two groups are accommodated. The builder quotes a cruising radius of 200 nautical miles. Ask for the load and speed used to calculate that figure.',
      },
    },
    media: ['/images/yachts/grandsea-al-127p-01.webp', '/images/yachts/grandsea-al-127p-02.webp'],
    parameters: {
      boat_type: 'patrol',
      material: 'Aluminum',
      length: 12.667,
      power: null,
      speed: 45,
      specs: [
        {
          key: {
            zh: '船宽',
            en: 'Beam',
          },
          value: '3.258 m',
        },
        {
          key: {
            zh: '人员配置',
            en: 'Complement',
          },
          value: '14+2',
        },
        {
          key: {
            zh: '推荐动力',
            en: 'Recommended power',
          },
          value: '2 × 350 hp',
        },
        {
          key: {
            zh: '吃水',
            en: 'Draft',
          },
          value: '0.624 m',
        },
        {
          key: {
            zh: '水线长',
            en: 'Waterline length',
          },
          value: '11.22 m',
        },
        {
          key: {
            zh: '型深',
            en: 'Depth',
          },
          value: '1.671 m',
        },
        {
          key: {
            zh: '参考主机',
            en: 'Reference engine',
          },
          value: 'Suzuki DF350APX',
        },
        {
          key: {
            zh: '航行半径',
            en: 'Cruising radius',
          },
          value: {
            zh: '200 海里',
            en: '200 nmi',
          },
        },
        {
          key: {
            zh: '推进形式',
            en: 'Drive arrangement',
          },
          value: {
            zh: '舷外机',
            en: 'Outboards',
          },
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'grandsea',
      supplierSlug: 'grandsea',
      name: {
        zh: '青岛丽海船艇有限公司',
        en: 'Qingdao Grandsea Boat Co., Ltd.',
      },
      country: 'China',
      verified: null,
      products_count: 13,
    },
    updated_at: '2026-12-23T07:30:00Z',
    status: 'published',
  },
  {
    id: 'grandsea-al-210p',
    slug: 'grandsea-al-210p',
    category_id: 'boats',
    subcategory_id: 'patrol',
    i18n: {
      zh: {
        title: '丽海 AL-210P 20.46 米铝合金双断级巡逻艇',
        description:
          'AL-210P 采用深 V 双断级铝合金船体，参考配置为两台 Volvo D13-900 舷内柴油机，搭配表面驱动系统。船宽 5.19 米，吃水 0.87 米。\n\n人员配置范围为 11 至 15 人。请根据常用人数和靠泊条件，索取对应的座席、舱室布置以及试航载荷说明。',
      },
      en: {
        title: 'Grandsea AL-210P 20.46 m Stepped-Hull Patrol Boat',
        description:
          'The AL-210P uses a double-stepped deep-V aluminum hull. The reference installation pairs twin Volvo D13-900 inboard diesels with surface drives. Beam is 5.19 m and draft is 0.87 m.\n\nThe listed complement ranges from 11 to 15 people. Share the normal number on board and berthing constraints to request a matching seating plan, cabin arrangement and trial load details.',
      },
    },
    media: ['/images/yachts/grandsea-al-210p-01.webp', '/images/yachts/grandsea-al-210p-02.webp'],
    parameters: {
      boat_type: 'patrol',
      material: 'Aluminum',
      length: 20.46,
      power: 'diesel',
      speed: 46.6,
      specs: [
        {
          key: {
            zh: '船宽',
            en: 'Beam',
          },
          value: '5.19 m',
        },
        {
          key: {
            zh: '人员配置',
            en: 'Complement',
          },
          value: '11–15',
        },
        {
          key: {
            zh: '推荐动力',
            en: 'Recommended power',
          },
          value: '2 × 900 hp',
        },
        {
          key: {
            zh: '船体形式',
            en: 'Hull form',
          },
          value: {
            zh: '深 V 双断级',
            en: 'Double-stepped deep-V',
          },
        },
        {
          key: {
            zh: '型深',
            en: 'Depth',
          },
          value: '2.59 m',
        },
        {
          key: {
            zh: '吃水',
            en: 'Draft',
          },
          value: '0.87 m',
        },
        {
          key: {
            zh: '航程',
            en: 'Range',
          },
          value: {
            zh: '216 海里',
            en: '216 nmi',
          },
        },
        {
          key: {
            zh: '参考主机',
            en: 'Reference engine',
          },
          value: 'Volvo D13-900',
        },
        {
          key: {
            zh: '推进形式',
            en: 'Drive arrangement',
          },
          value: {
            zh: '表面驱动',
            en: 'Surface drives',
          },
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'grandsea',
      supplierSlug: 'grandsea',
      name: {
        zh: '青岛丽海船艇有限公司',
        en: 'Qingdao Grandsea Boat Co., Ltd.',
      },
      country: 'China',
      verified: null,
      products_count: 13,
    },
    updated_at: '2026-12-23T07:30:00Z',
    status: 'published',
  },
  {
    id: 'grandsea-hd-280p',
    slug: 'grandsea-hd-280p',
    category_id: 'boats',
    subcategory_id: 'patrol',
    i18n: {
      zh: {
        title: '丽海 HD-280P 28 米铝合金单体巡逻艇',
        description:
          'HD-280P 采用深 V 形铝合金单体船体，宽 6.17 米，型深 3.43 米。厂家推荐两台 2,185 马力主机，标列航程为 550 海里。\n\n资料中的人员配置从 9 人到 19 人。请按实际轮班人数和在船时间，确认值班座位、休息舱及储物区布局，并核实所选版本的满载吃水。',
      },
      en: {
        title: 'Grandsea HD-280P 28 m Aluminum Monohull Patrol Boat',
        description:
          'The HD-280P is a deep-V aluminum monohull with a 6.17 m beam and 3.43 m depth. The builder recommends two 2,185 hp engines and lists a range of 550 nautical miles.\n\nThe stated complement varies from 9 to 19. Specify the watch rotation and time aboard to confirm seating, rest areas and storage. Request the fully loaded draft for the selected layout.',
      },
    },
    media: ['/images/yachts/grandsea-hd-280p-01.webp', '/images/yachts/grandsea-hd-280p-02.webp'],
    parameters: {
      boat_type: 'patrol',
      material: 'Aluminum',
      length: 28.0,
      power: null,
      speed: 29,
      specs: [
        {
          key: {
            zh: '船宽',
            en: 'Beam',
          },
          value: '6.17 m',
        },
        {
          key: {
            zh: '人员配置',
            en: 'Complement',
          },
          value: '9–19',
        },
        {
          key: {
            zh: '推荐动力',
            en: 'Recommended power',
          },
          value: '2 × 2185 hp',
        },
        {
          key: {
            zh: '船体形式',
            en: 'Hull form',
          },
          value: {
            zh: '深 V 单体',
            en: 'Deep-V monohull',
          },
        },
        {
          key: {
            zh: '吃水',
            en: 'Draft',
          },
          value: '1.2 m',
        },
        {
          key: {
            zh: '型深',
            en: 'Depth',
          },
          value: '3.43 m',
        },
        {
          key: {
            zh: '航程',
            en: 'Range',
          },
          value: {
            zh: '550 海里',
            en: '550 nmi',
          },
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'grandsea',
      supplierSlug: 'grandsea',
      name: {
        zh: '青岛丽海船艇有限公司',
        en: 'Qingdao Grandsea Boat Co., Ltd.',
      },
      country: 'China',
      verified: null,
      products_count: 13,
    },
    updated_at: '2026-12-23T07:30:00Z',
    status: 'published',
  },
  {
    id: 'ow-s60',
    slug: 'ow-s60',
    category_id: 'boats',
    subcategory_id: 'yacht',
    i18n: {
      zh: {
        title: 'Oceanwalker S60 动力双体游艇',
        description:
          'Oceanwalker S60 动力双体游艇堪称游艇界创新与优雅的典范，邀您开启一段奢雅与探索并行的海上旅程。整艇以精益求精的工艺打造，重新定义海上奢华生活，并以出色的航行表现带来超越期待的驾驭体验。\n\nS60 标配两台 Volvo D6-440 发动机，动力响应从容，最高航速可达 16 节。艇体设计与前沿工程相辅相成，兼顾出色的航行稳定性与操控表现，让每一次破浪前行都成为难忘旅程。\n\nOceanwalker S60 可从容应对多元海上场景。无论是私密小聚还是热闹庆典，都能轻松容纳多达 40 位宾客。宽敞的空间布局搭配设施齐全的厨房与丰富的娱乐设施，让每位登艇宾客尽享难忘时光。\n\n步入舱内，宽敞的客舱与匠心雕琢的内饰将您温柔环抱，呈现无与伦比的舒适与精致格调。四间精心布置的客舱，搭配四间全卫与一间半卫，让每一次出海都升至更高层次的奢华享受。\n\n下层甲板特别版设有沙龙区、带步入式衣帽间的左舷主卧舱、主卫及主卧走廊，并配置右舷 VIP 客舱与卫浴、右舷客舱与客卫。主卧空间尽显精致与奢华，VIP 客舱营造松弛舒适的格调，而客舱则以清新雅致见长，于明净简洁之中诠释海上生活美学。',
      },
      en: {
        title: 'Oceanwalker S60 Power Catamaran',
        description:
          "Embark on a journey of opulence and adventure with the Oceanwalker S60 Power Catamaran, a beacon of innovation and elegance in the world of yachting. Crafted to perfection, this exceptional vessel redefines luxury at sea while delivering remarkable performance that will leave you awe-inspired.\n\nDriven by the dynamic twin Volvo D6-440 engines as standard, the Oceanwalker S60 effortlessly glides through the waters, achieving a top speed of 16 knots. The hull design and cutting-edge engineering guarantee stability, maneuverability and offer you an unforgettable journey on the waves.\n\nThe Oceanwalker S60 is designed to meet a range of needs. Whether you're hosting an intimate gathering or a lively celebration, it accommodates up to 40 passengers with ease. Its spacious layout, complemented by a well-equipped galley and entertainment options, ensures an unforgettable experience for every guest on board.\n\nStep aboard and immerse yourself in the embrace of spacious cabins and exquisitely designed interiors that offer unrivaled comfort and sophistication. With four beautifully appointed cabins and four and a half heads, your yachting experience is elevated to the highest level of luxury.\n\nThe special-edition lower deck brings together a salon, a master cabin to port with walk-in closet, master bathroom and corridor, a VIP cabin to starboard with bathroom, and a guest cabin to starboard with bathroom. The master cabin is presented as an exquisite and luxurious bedroom space; the VIP cabin offers a relaxed and comfortable atmosphere and style; and the guest cabin is fresh and elegant, where the art of living is revealed in its clean lines.",
      },
    },
    media: [
      '/images/yachts/ow-s60-01.webp',
      '/images/yachts/ow-s60-02.webp',
      '/images/yachts/ow-s60-03.webp',
      '/images/yachts/ow-s60-04.webp',
      '/images/yachts/ow-s60-05.webp',
      '/images/yachts/ow-s60-06.webp',
      '/images/yachts/ow-s60-07.webp',
      '/images/yachts/ow-s60-08.webp',
      '/images/yachts/ow-s60-09.webp',
      '/images/yachts/ow-s60-10.webp',
      '/images/yachts/ow-s60-11.webp',
      '/images/yachts/ow-s60-12.webp',
      '/images/yachts/ow-s60-13.webp',
      '/images/yachts/ow-s60-14.webp',
      '/images/yachts/ow-s60-15.webp',
      '/images/yachts/ow-s60-16.webp',
      '/images/yachts/ow-s60-17.webp',
      '/images/yachts/ow-s60-18.webp',
      '/images/yachts/ow-s60-19.webp',
      '/images/yachts/ow-s60-20.webp',
      '/images/yachts/ow-s60-21.webp',
      '/images/yachts/ow-s60-22.webp',
      '/images/yachts/ow-s60-23.webp',
      '/images/yachts/ow-s60-24.webp',
      '/images/yachts/ow-s60-25.webp',
      '/images/yachts/ow-s60-26.webp',
      '/images/yachts/ow-s60-27.webp',
      '/images/yachts/ow-s60-28.webp',
      '/images/yachts/ow-s60-29.webp',
      '/images/yachts/ow-s60-30.webp',
      '/images/yachts/ow-s60-31.webp',
      '/images/yachts/ow-s60-32.webp',
      '/images/yachts/ow-s60-33.webp',
      '/images/yachts/ow-s60-34.webp',
      '/images/yachts/ow-s60-35.webp',
      '/images/yachts/ow-s60-36.webp',
      '/images/yachts/ow-s60-37.webp',
      '/images/yachts/ow-s60-38.webp',
      '/images/yachts/ow-s60-39.webp',
      '/images/yachts/ow-s60-40.webp',
      '/images/yachts/ow-s60-41.webp',
      '/images/yachts/ow-s60-42.webp',
      '/images/yachts/ow-s60-43.webp',
      '/images/yachts/ow-s60-44.webp',
      '/images/yachts/ow-s60-45.webp',
      '/images/yachts/ow-s60-46.webp',
      '/images/yachts/ow-s60-47.webp',
      '/images/yachts/ow-s60-48.webp',
      '/images/yachts/ow-s60-49.webp',
      '/images/yachts/ow-s60-50.webp',
      '/images/yachts/ow-s60-51.webp',
      '/images/yachts/ow-s60-52.webp',
      '/images/yachts/ow-s60-53.webp',
      '/images/yachts/ow-s60-54.webp',
    ],
    parameters: {
      boat_type: 'yacht',
      material: 'FRP',
      length: 18.29,
      power: 'diesel',
      speed: 20,
      specs: [
        {
          key: {
            zh: '水线长',
            en: 'Waterline length',
          },
          value: '17.62 m',
        },
        {
          key: {
            zh: '船宽',
            en: 'Beam',
          },
          value: '8.38 m',
        },
        {
          key: {
            zh: '吃水',
            en: 'Draft',
          },
          value: '0.85 m',
        },
        {
          key: {
            zh: '排水量',
            en: 'Displacement',
          },
          value: {
            zh: '42,000 kg（标准配置）',
            en: '42,000 kg (standard)',
          },
        },
        {
          key: {
            zh: '燃油容量',
            en: 'Fuel capacity',
          },
          value: {
            zh: '3,240 L（标准配置）；5,000 / 8,000 L（选配）',
            en: '3,240 L (standard); 5,000 / 8,000 L (optional)',
          },
        },
        {
          key: {
            zh: '淡水容量',
            en: 'Fresh water capacity',
          },
          value: '800 L',
        },
        {
          key: {
            zh: '发电机',
            en: 'Generator',
          },
          value: {
            zh: 'Kohler 20.5 kW（标准配置）/ 32 kW（升级配置）',
            en: 'Kohler 20.5 kW (standard) / 32 kW (upgrade)',
          },
        },
        {
          key: {
            zh: '客舱与船员舱',
            en: 'Cabins and crew accommodation',
          },
          value: {
            zh: '4 间客舱加 2 名船员舱 / 3 间客舱加 2 名船员舱',
            en: '4 guest cabins + 2 crew / 3 guest cabins + 2 crew',
          },
        },
        {
          key: {
            zh: '卫生间',
            en: 'Heads',
          },
          value: '5',
        },
        {
          key: {
            zh: '设计类别',
            en: 'Design category',
          },
          value: 'CE A / CE B',
        },
        {
          key: {
            zh: '载员上限',
            en: 'Passenger capacity',
          },
          value: {
            zh: '最多 16 人（CE A）/ 最多 40 人（CE B）',
            en: 'Up to 16 persons (CE A) / up to 40 persons (CE B)',
          },
        },
        {
          key: {
            zh: '发动机与推进',
            en: 'Engines and propulsion',
          },
          value: {
            zh: '双 Volvo Penta D6 440 hp / 双 Yanmar 440 hp（标准配置）；双 Cummins QSM 715 hp / 双 Volvo Penta D11 725 hp（升级配置）',
            en: 'Volvo Penta D6 twin 440 hp / Yanmar twin 440 hp (standard); Cummins QSM twin 715 hp / Volvo Penta D11 twin 725 hp (upgrade)',
          },
        },
        {
          key: {
            zh: '最高航速',
            en: 'Max speed',
          },
          value: {
            zh: '16 kn（标准发动机）/ 20 kn（升级发动机）',
            en: '16 kn (standard engines) / 20 kn (upgrade engines)',
          },
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'oceanwalker',
      name: {
        zh: 'Oceanwalker',
        en: 'Oceanwalker',
      },
      country: '',
      verified: null,
      products_count: 4,
      supplierSlug: 'oceanwalker',
    },
    updated_at: '2026-12-18T00:00:00Z',
    status: 'published',
  },
  {
    id: 'ow-s90',
    slug: 'ow-s90',
    category_id: 'boats',
    subcategory_id: 'yacht',
    i18n: {
      zh: {
        title: 'Oceanwalker S90 混合动力双体游艇',
        description:
          'Oceanwalker S90 是一艘总长 28 米、船宽 11.6 米的玻璃钢双体游艇，吃水 1.24 米。画册列出的 MAN 混合动力配置最高航速为 20 节。\n\n主卧舱内的楼梯直通艇艏私人休闲区，那里设有座席和日光浴垫。全艇设有 1 间主卧舱、4 间 VIP 客舱和 3 间船员舱。主沙龙设有会客区和用餐区，艇艉另设户外座席。\n\n图集包含外观效果图、厨房、驾驶室和各舱室内景，以及飞桥、主甲板和下层甲板布置图。',
      },
      en: {
        title: 'Oceanwalker S90 Hybrid Power Catamaran',
        description:
          'The Oceanwalker S90 is a 28 m fiberglass power catamaran with an 11.6 m beam and a draft of 1.24 m. The brochure lists a maximum speed of 20 knots with MAN hybrid propulsion.\n\nA private stairway leads from the master cabin to a forward cockpit with seating and sunpads. The layout includes one master cabin, four VIP cabins and three crew cabins. The main salon combines lounge and dining areas, with additional outdoor seating aft.\n\nThe gallery includes exterior renderings, views of the galley, wheelhouse and cabins, and plans for the flybridge, main deck and lower deck.',
      },
    },
    media: [
      '/images/yachts/ow-s90-01.webp',
      '/images/yachts/ow-s90-02.webp',
      '/images/yachts/ow-s90-03.webp',
      '/images/yachts/ow-s90-04.webp',
      '/images/yachts/ow-s90-05.webp',
      '/images/yachts/ow-s90-06.webp',
      '/images/yachts/ow-s90-07.webp',
      '/images/yachts/ow-s90-08.webp',
      '/images/yachts/ow-s90-09.webp',
      '/images/yachts/ow-s90-10.webp',
      '/images/yachts/ow-s90-11.webp',
      '/images/yachts/ow-s90-12.webp',
      '/images/yachts/ow-s90-13.webp',
      '/images/yachts/ow-s90-14.webp',
      '/images/yachts/ow-s90-15.webp',
      '/images/yachts/ow-s90-16.webp',
      '/images/yachts/ow-s90-17.webp',
      '/images/yachts/ow-s90-18.webp',
      '/images/yachts/ow-s90-19.webp',
      '/images/yachts/ow-s90-20.webp',
      '/images/yachts/ow-s90-21.webp',
      '/images/yachts/ow-s90-22.webp',
      '/images/yachts/ow-s90-23.webp',
      '/images/yachts/ow-s90-24.webp',
      '/images/yachts/ow-s90-25.webp',
      '/images/yachts/ow-s90-26.webp',
      '/images/yachts/ow-s90-27.webp',
      '/images/yachts/ow-s90-28.webp',
      '/images/yachts/ow-s90-29.webp',
      '/images/yachts/ow-s90-30.webp',
      '/images/yachts/ow-s90-31.webp',
      '/images/yachts/ow-s90-32.webp',
      '/images/yachts/ow-s90-33.webp',
      '/images/yachts/ow-s90-34.webp',
      '/images/yachts/ow-s90-35.webp',
    ],
    parameters: {
      boat_type: 'yacht',
      material: 'FRP',
      length: 28,
      power: 'hybrid',
      speed: 20,
      specs: [
        { key: { zh: '船宽', en: 'Beam' }, value: '11.6 m' },
        { key: { zh: '吃水', en: 'Draft' }, value: '1.24 m' },
        { key: { zh: '燃油舱容量', en: 'Fuel tank' }, value: '10,780 L' },
        { key: { zh: '淡水舱容量', en: 'Fresh water tank' }, value: '5,600 L' },
        { key: { zh: '黑水舱容量', en: 'Black water tank' }, value: '2,500 L' },
        { key: { zh: '灰水舱容量', en: 'Grey water tank' }, value: '2,500 L' },
        {
          key: { zh: '发电机', en: 'Generator' },
          value: 'Kohler 28EFKOZD · 28 kW · 230 V / 50 Hz',
        },
        {
          key: { zh: '舱室布局', en: 'Cabins' },
          value: {
            zh: '1 间主卧舱、4 间 VIP 客舱、3 间船员舱',
            en: '1 master cabin, 4 VIP cabins and 3 crew cabins',
          },
        },
        { key: { zh: '设计类别', en: 'Design category' }, value: 'CE A' },
        {
          key: { zh: '发动机与推进', en: 'Engines and propulsion' },
          value: { zh: '德国 MAN 12-1550hp 混合动力', en: 'Germany MAN 12-1550hp Hybrid' },
        },
        { key: { zh: '最高航速', en: 'Maximum speed' }, value: { zh: '20 节', en: '20 knots' } },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'oceanwalker',
      name: { zh: 'Oceanwalker', en: 'Oceanwalker' },
      country: '',
      verified: null,
      products_count: 4,
      supplierSlug: 'oceanwalker',
    },
    updated_at: '2026-12-23T00:00:00Z',
    status: 'published',
  },
  {
    id: 'ow-x62',
    slug: 'ow-x62',
    category_id: 'boats',
    subcategory_id: 'yacht',
    i18n: {
      zh: {
        title: 'Oceanwalker X62 动力游艇',
        description:
          '臻于奢华与性能的匠心之作——Oceanwalker X62 不只是一艘游艇，更象征着奢华格调、创新精神与驰骋碧海的澎湃激情。与我们一同迈入卓越游艇体验的新纪元：每一处细节皆经匠心打磨，只为成就非同凡响的旅程。\n\n在双 Volvo Penta IPS 1200 升级动力的驱动下，Oceanwalker X62 从容游弋于海面，最高航速可达令人心潮澎湃的 32 节。艇体设计与前沿工程相辅相成，带来卓越的稳定性与操控表现，让每一次逐浪航行都令人难忘。\n\n画册列明，X62 标配双 Volvo Penta D13-800 发动机，升级方案为双 Volvo Penta IPS 1200；舱室布局为四间客舱加一间船员舱，设三间卫浴，CE B 设计类别，载员上限 16 人。',
      },
      en: {
        title: 'Oceanwalker X62 Motor Yacht',
        description:
          "A masterpiece of luxury and performance, the Oceanwalker X62 is more than just a yacht; it's a symbol of luxury, innovation, and exhilarating journeys on the open sea. Join us in embracing a new era of yachting excellence, where every detail has been meticulously crafted to ensure your experience is nothing short of extraordinary.\n\nDriven by upgraded power solution of twin Volvo Penta IPS 1200 engines, the Oceanwalker X62 effortlessly glides through the waters achieving a thrilling top speed of 32 knots. The hull design and cutting-edge engineering guarantee stability, maneuverability, and an unforgettable journey on the waves.\n\nThe brochure lists twin Volvo Penta D13-800 engines as standard, with twin Volvo Penta IPS 1200 as the upgrade. The accommodation plan comprises four cabins plus one crew cabin, three heads and capacity for up to 16 passengers under CE B.",
      },
    },
    media: [
      '/images/yachts/ow-x62-01.webp',
      '/images/yachts/ow-x62-02.webp',
      '/images/yachts/ow-x62-03.webp',
      '/images/yachts/ow-x62-04.webp',
      '/images/yachts/ow-x62-05.webp',
      '/images/yachts/ow-x62-06.webp',
      '/images/yachts/ow-x62-07.webp',
      '/images/yachts/ow-x62-08.webp',
      '/images/yachts/ow-x62-09.webp',
      '/images/yachts/ow-x62-10.webp',
      '/images/yachts/ow-x62-11.webp',
      '/images/yachts/ow-x62-12.webp',
      '/images/yachts/ow-x62-13.webp',
      '/images/yachts/ow-x62-14.webp',
      '/images/yachts/ow-x62-15.webp',
      '/images/yachts/ow-x62-16.webp',
    ],
    parameters: {
      boat_type: 'yacht',
      material: 'FRP',
      length: 19.11,
      power: 'diesel',
      speed: 32,
      specs: [
        {
          key: {
            zh: '水线长',
            en: 'Waterline length',
          },
          value: '15.22 m',
        },
        {
          key: {
            zh: '船宽',
            en: 'Beam',
          },
          value: '5.2 m',
        },
        {
          key: {
            zh: '吃水',
            en: 'Draft',
          },
          value: '1.07 m',
        },
        {
          key: {
            zh: '排水量',
            en: 'Displacement',
          },
          value: '40,000 kg',
        },
        {
          key: {
            zh: '燃油容量',
            en: 'Fuel capacity',
          },
          value: '3,000 L',
        },
        {
          key: {
            zh: '淡水容量',
            en: 'Fresh water capacity',
          },
          value: '800 L',
        },
        {
          key: {
            zh: '发电机',
            en: 'Generator',
          },
          value: 'Kohler 20.5EFKOZD 20.5 kW 230 V/50 Hz',
        },
        {
          key: {
            zh: '舱室',
            en: 'Cabins',
          },
          value: {
            zh: '4 间客舱加 1 间船员舱',
            en: '4 cabins + 1 crew cabin',
          },
        },
        {
          key: {
            zh: '卫生间',
            en: 'Heads',
          },
          value: '3',
        },
        {
          key: {
            zh: '设计类别',
            en: 'Design category',
          },
          value: 'CE B',
        },
        {
          key: {
            zh: '载员上限',
            en: 'Passenger capacity',
          },
          value: {
            zh: '最多 16 人',
            en: 'Up to 16 passengers',
          },
        },
        {
          key: {
            zh: '发动机',
            en: 'Engines',
          },
          value: {
            zh: 'Volvo Penta D13-800（标准配置）；Volvo Penta IPS 1200（升级配置）',
            en: 'Volvo Penta D13-800 (standard); Volvo Penta IPS 1200 (upgrade)',
          },
        },
        {
          key: {
            zh: '最高航速',
            en: 'Max speed',
          },
          value: {
            zh: '25 kn（标准发动机）/ 32 kn（升级发动机）',
            en: '25 kn (standard engines) / 32 kn (upgrade engines)',
          },
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'oceanwalker',
      name: {
        zh: 'Oceanwalker',
        en: 'Oceanwalker',
      },
      country: '',
      verified: null,
      products_count: 4,
      supplierSlug: 'oceanwalker',
    },
    updated_at: '2026-12-18T00:00:00Z',
    status: 'published',
  },
  {
    id: 'ow-53',
    slug: 'ow-53',
    category_id: 'boats',
    subcategory_id: 'yacht',
    i18n: {
      zh: {
        title: 'Oceanwalker 53 动力游艇',
        description:
          '奢华与性能的匠心之作——Oceanwalker 53 不只是一艘游艇，更象征着奢华格调、创新精神与驰骋碧海的澎湃激情。\n\nOceanwalker 53 旨在满足多样化的海上生活需求。无论是私密小聚还是热闹庆典，都能轻松容纳多达 12 位宾客。宽敞的布局配以设施齐全的厨房与丰富的娱乐设施，让每一位登艇宾客都能尽兴而归。\n\n画册列明，该艇搭载两台 Volvo Penta 发动机，单台功率 440 马力，设三间客舱，CE 设计类别为 B/12；总长 16.25 m，船宽 4.7 m，吃水 0.9 m。',
      },
      en: {
        title: 'Oceanwalker 53 Motor Yacht',
        description:
          "A masterpiece of luxury and performance, the Oceanwalker 53 is more than just a yacht; it's a symbol of luxury, innovation, and exhilarating journeys on the open sea.\n\nThe Oceanwalker 53 is designed to meet a range of needs. Whether you're hosting an intimate gathering or a lively celebration, it accommodates up to 12 passengers with ease. Its spacious layout, complemented by a well-equipped galley and entertainment options, ensures an unforgettable experience for every guest on board.\n\nThe brochure lists twin Volvo Penta engines producing 440 hp each, three cabins and CE Category B/12, with a 16.25 m length overall, 4.7 m beam and 0.9 m draft.",
      },
    },
    media: [
      '/images/yachts/ow-53-01.webp',
      '/images/yachts/ow-53-02.webp',
      '/images/yachts/ow-53-03.webp',
      '/images/yachts/ow-53-04.webp',
      '/images/yachts/ow-53-05.webp',
      '/images/yachts/ow-53-06.webp',
      '/images/yachts/ow-53-07.webp',
      '/images/yachts/ow-53-08.webp',
      '/images/yachts/ow-53-09.webp',
      '/images/yachts/ow-53-10.webp',
      '/images/yachts/ow-53-11.webp',
      '/images/yachts/ow-53-12.webp',
      '/images/yachts/ow-53-13.webp',
      '/images/yachts/ow-53-14.webp',
      '/images/yachts/ow-53-15.webp',
      '/images/yachts/ow-53-16.webp',
    ],
    parameters: {
      boat_type: 'yacht',
      material: null,
      length: 16.25,
      power: null,
      speed: null,
      specs: [
        {
          key: {
            zh: '船宽',
            en: 'Beam',
          },
          value: '4.7 m',
        },
        {
          key: {
            zh: '吃水',
            en: 'Draft',
          },
          value: '0.9 m',
        },
        {
          key: {
            zh: '发动机',
            en: 'Engine',
          },
          value: 'Volvo Penta',
        },
        {
          key: {
            zh: '主机功率',
            en: 'Power',
          },
          value: '440 hp × 2',
        },
        {
          key: {
            zh: '燃油容量',
            en: 'Fuel capacity',
          },
          value: '2,200 L',
        },
        {
          key: {
            zh: '淡水容量',
            en: 'Fresh water capacity',
          },
          value: '650 L',
        },
        {
          key: {
            zh: '舱室数量',
            en: 'Number of cabins',
          },
          value: '3',
        },
        {
          key: {
            zh: 'CE 类别',
            en: 'CE category',
          },
          value: 'Category B/12',
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'oceanwalker',
      name: {
        zh: 'Oceanwalker',
        en: 'Oceanwalker',
      },
      country: '',
      verified: null,
      products_count: 4,
      supplierSlug: 'oceanwalker',
    },
    updated_at: '2026-12-18T00:00:00Z',
    status: 'published',
  },
  {
    id: 'haifa-qw320',
    slug: 'haifa-qw320',
    category_id: 'boats',
    subcategory_id: 'motorboat',
    i18n: {
      zh: {
        title: '海发 · 擎威 QW320 水上重机摩托艇',
        description:
          '擎威 QW320 水上重机将摩托车造型的前罩、侧板和座椅装在摩托艇上。海发·迪赛尔与擎威的手册列出两种采购方式：改装已有艇，或选购全新整艇。\n\n改装套件适配庞巴迪和雅马哈的部分单座、双座摩托艇。改装后全长 3.2 米、全宽 1.23 米、全高 1.2 米。手册标注的最高速度为 55 节，实际表现取决于基础艇及动力配置。询问改装方案时，请提供现有艇的品牌、型号和年份。',
      },
      en: {
        title: 'Haifa Qingwei QW320 Motorcycle-Style Personal Watercraft',
        description:
          'The Qingwei QW320 gives a personal watercraft (PWC) a motorcycle profile with a front fairing, side panels and a saddle. Haifa Diesel and Qingwei offer a conversion for an existing PWC or a complete new craft.\n\nThe conversion fits selected single- and two-seat models from Bombardier and Yamaha. The converted craft measures 3.2 m long, 1.23 m wide and 1.2 m high. The brochure lists a top speed of 55 knots. Performance depends on the base craft and engine. For a compatibility check, include the make, model and year of your PWC.',
      },
    },
    media: [
      '/images/yachts/haifa-qw320-01.webp',
      '/images/yachts/haifa-qw320-02.webp',
      '/images/yachts/haifa-qw320-03.webp',
      '/images/yachts/haifa-qw320-04.webp',
      '/images/yachts/haifa-qw320-05.webp',
      '/images/yachts/haifa-qw320-06.webp',
    ],
    parameters: {
      boat_type: 'motorboat',
      material: null,
      length: 3.2,
      power: null,
      speed: 55,
      specs: [
        { key: { zh: '改装后全宽', en: 'Overall width after conversion' }, value: '1.23 m' },
        { key: { zh: '改装后全高', en: 'Overall height after conversion' }, value: '1.2 m' },
        {
          key: { zh: '改装方式', en: 'Conversion method' },
          value: {
            zh: '保留原发动机，无需切割或焊接',
            en: 'Original engine retained, no cutting or welding required',
          },
        },
        {
          key: { zh: '改装版本', en: 'Conversion packages' },
          value: {
            zh: '基础版：外观套件与灯光系统。运动版另含降低车身和运动排气。',
            en: 'Base: body kit and lighting. Sport adds a lowered body and sport exhaust.',
          },
        },
        {
          key: { zh: '全新整艇动力选项', en: 'Complete craft engine options' },
          value: { zh: '130 / 170 / 300 马力', en: '130 / 170 / 300 hp' },
        },
        {
          key: { zh: '最高速度', en: 'Top speed' },
          value: { zh: '55 节（约 102 km/h）', en: '55 knots (approx. 102 km/h)' },
        },
        {
          key: { zh: '改装工时', en: 'Conversion time' },
          value: { zh: '3–5 个工作日', en: '3–5 working days' },
        },
        {
          key: { zh: '操控系统', en: 'Controls' },
          value: {
            zh: '运动型手把胶套，可选加高车把',
            en: 'Sport grips with optional raised handlebars',
          },
        },
        {
          key: { zh: '外观套件', en: 'Body kit' },
          value: {
            zh: '重机风格前罩、侧板、尾翼和防水皮革座椅',
            en: 'Motorcycle-style fairing, side panels, rear spoiler and waterproof leather seat',
          },
        },
        {
          key: { zh: '灯光系统', en: 'Lighting' },
          value: {
            zh: 'LED 天使眼大灯、流水转向灯、刹车灯',
            en: 'LED halo headlight, sequential indicators and brake light',
          },
        },
        {
          key: { zh: '选配音效', en: 'Optional sound system' },
          value: { zh: 'V 型双缸音效模拟器', en: 'V-twin sound simulator' },
        },
        {
          key: { zh: '标准涂装', en: 'Standard finishes' },
          value: { zh: '磨砂黑、金属灰', en: 'Matte black and metallic grey' },
        },
        {
          key: { zh: '手册所列质保期限', en: 'Warranty stated in the brochure' },
          value: { zh: '1 年或 100 小时', en: '1 year or 100 hours' },
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'haifa',
      name: { zh: '大连海发船业有限公司', en: 'Dalian Haifa Shipbuilding Co., Ltd.' },
      country: 'China',
      verified: null,
      products_count: 14,
      supplierSlug: 'haifa',
    },
    updated_at: '2026-12-23T03:00:00Z',
    status: 'published',
  },
  {
    id: 'haifa-qw620',
    slug: 'haifa-qw620',
    category_id: 'boats',
    subcategory_id: 'motorboat',
    i18n: {
      zh: {
        title: '海发 · 擎威 QW620 水上行政跑车（汽车艇）',
        description:
          'QW620 全长 6.2 米，设 1 个驾驶位和 4 个乘客位，可选电动顶棚。前排座椅和后排长座椅适合小团体接待和观光。\n\n标准版、进阶版和旗舰版分别配备 150、200 和 300 马力发动机。手册列出的最高航速不低于 40 节，最远航程不低于 100 公里。询盘时请注明计划载员和航线，确认所选版本在相应载荷下的航速与航程。',
      },
      en: {
        title: 'Haifa Qingwei QW620 Executive Jet Car',
        description:
          'The 6.2 m QW620 seats a driver and four passengers. Front seats and a rear bench suit small-group tours and guest transfers. A powered canopy is available as an option.\n\nThe Standard, Advanced and Flagship versions offer 150, 200 and 300 hp respectively. The brochure lists a top speed of at least 40 knots and a maximum range of at least 100 km. Include the intended passenger load and route to request performance figures for your chosen engine.',
      },
    },
    media: [
      '/images/yachts/haifa-qw620-01.webp',
      '/images/yachts/haifa-qw620-02.webp',
      '/images/yachts/haifa-qw620-03.webp',
      '/images/yachts/haifa-qw620-04.webp',
      '/images/yachts/haifa-qw620-05.webp',
      '/images/yachts/haifa-qw620-06.webp',
      '/images/yachts/haifa-qw620-07.webp',
      '/images/yachts/haifa-qw620-08.webp',
      '/images/yachts/haifa-qw620-09.webp',
      '/images/yachts/haifa-qw620-10.webp',
      '/images/yachts/haifa-qw620-11.webp',
      '/images/yachts/haifa-qw620-12.webp',
      '/images/yachts/haifa-qw620-13.webp',
      '/images/yachts/haifa-qw620-14.webp',
      '/images/yachts/haifa-qw620-15.webp',
      '/images/yachts/haifa-qw620-16.webp',
      '/images/yachts/haifa-qw620-17.webp',
      '/images/yachts/haifa-qw620-18.webp',
    ],
    parameters: {
      boat_type: 'motorboat',
      material: null,
      length: 6.2,
      power: null,
      speed: null,
      specs: [
        {
          key: { zh: '座位布局', en: 'Seating' },
          value: { zh: '1 名驾驶员 + 4 名乘客', en: '1 driver + 4 passengers' },
        },
        {
          key: { zh: '动力版本', en: 'Engine options' },
          value: {
            zh: '标准版 150 马力 / 进阶版 200 马力 / 旗舰版 300 马力',
            en: 'Standard 150 hp / Advanced 200 hp / Flagship 300 hp',
          },
        },
        { key: { zh: '最高航速', en: 'Top speed' }, value: '≥ 40 kn' },
        { key: { zh: '最远航程', en: 'Maximum range' }, value: '≥ 100 km' },
        {
          key: { zh: '艇型设计', en: 'Body style' },
          value: { zh: '敞篷汽车艇', en: 'Open-top jet car' },
        },
        {
          key: { zh: '驾驶舱', en: 'Cockpit' },
          value: {
            zh: '方向盘、风挡、前排座椅与后排长座椅',
            en: 'Steering wheel, windshield, front seats and rear bench',
          },
        },
        {
          key: { zh: '遮阳配置', en: 'Canopy' },
          value: { zh: '电动棚（选配）', en: 'Optional powered canopy' },
        },
        {
          key: { zh: '其他选配', en: 'Other options' },
          value: {
            zh: '360° 全景影像、座椅配色、定制涂装',
            en: '360° camera system, seat colours and custom paint',
          },
        },
        {
          key: { zh: '手册所列质保期限', en: 'Warranty stated in the brochure' },
          value: { zh: '6 个月 / 500 小时', en: '6 months / 500 hours' },
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'haifa',
      name: { zh: '大连海发船业有限公司', en: 'Dalian Haifa Shipbuilding Co., Ltd.' },
      country: 'China',
      verified: null,
      products_count: 14,
      supplierSlug: 'haifa',
    },
    updated_at: '2026-12-23T03:00:00Z',
    status: 'published',
  },
  {
    id: 'haifa-w230',
    slug: 'haifa-w230',
    category_id: 'boats',
    subcategory_id: 'fishing',
    i18n: {
      zh: {
        title: '海发 W230 玻璃钢渔船（柴油挂机）',
        description:
          '大连海发 W230 属于海发玻璃钢渔船系列，定位为“近海作业的全能先锋”。该艇采用柴油挂机，总长 7.10 m，画册标注设计航速 4 kn、主机功率 4.8 kW，额定承载 2 人。',
      },
      en: {
        title: 'Haifa W230 FRP Fishing Boat (Diesel Outboard)',
        description:
          'Part of the Haifa FRP Fishing Vessel Series, the W230 is positioned as an All-Round Pioneer for nearshore operations. Powered by a diesel outboard, it has a 7.10 m overall length, with a 4 kn design speed, 4.8 kW main engine power and a listed passenger capacity of two persons.',
      },
    },
    media: [
      '/images/yachts/haifa-w230-01.webp',
      '/images/yachts/haifa-w230-02.webp',
      '/images/yachts/haifa-w230-03.webp',
    ],
    parameters: {
      boat_type: 'fishing',
      material: 'FRP',
      length: 7.1,
      power: 'diesel',
      speed: 4,
      specs: [
        {
          key: {
            zh: '水线长',
            en: 'Waterline length',
          },
          value: '5.84 m',
        },
        {
          key: {
            zh: '船宽',
            en: 'Beam',
          },
          value: '1.97 m',
        },
        {
          key: {
            zh: '型深',
            en: 'Depth',
          },
          value: '0.84 m',
        },
        {
          key: {
            zh: '吃水',
            en: 'Draft',
          },
          value: '0.28 m',
        },
        {
          key: {
            zh: '排水量',
            en: 'Displacement',
          },
          value: '1.60 t',
        },
        {
          key: {
            zh: '主机功率',
            en: 'Main engine power',
          },
          value: '4.8 kW',
        },
        {
          key: {
            zh: '驱动形式',
            en: 'Drive type',
          },
          value: {
            zh: '柴油挂机',
            en: 'Diesel outboard',
          },
        },
        {
          key: {
            zh: '承载人数',
            en: 'Passenger capacity',
          },
          value: {
            zh: '2 人',
            en: '2 persons',
          },
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'haifa',
      name: {
        zh: '大连海发船业有限公司',
        en: 'Dalian Haifa Shipbuilding Co., Ltd.',
      },
      country: 'China',
      verified: null,
      products_count: 14,
      supplierSlug: 'haifa',
    },
    updated_at: '2026-12-18T00:00:00Z',
    status: 'published',
  },
  {
    id: 'haifa-w300',
    slug: 'haifa-w300',
    category_id: 'boats',
    subcategory_id: 'fishing',
    i18n: {
      zh: {
        title: '海发 W300 玻璃钢渔船（汽油挂机）',
        description:
          '大连海发 W300 属于海发玻璃钢渔船系列，定位为“近海作业的全能先锋”。该艇采用汽油挂机，总长 9.04 m，画册标注设计航速 33 kn、主机功率 147 kW，额定承载 4 人。',
      },
      en: {
        title: 'Haifa W300 FRP Fishing Boat (Gasoline Outboard)',
        description:
          'Part of the Haifa FRP Fishing Vessel Series, the W300 is positioned as an All-Round Pioneer for nearshore operations. Powered by a gasoline outboard, it has a 9.04 m overall length, with a 33 kn design speed, 147 kW main engine power and a listed passenger capacity of four persons.',
      },
    },
    media: [
      '/images/yachts/haifa-w300-01.webp',
      '/images/yachts/haifa-w300-02.webp',
      '/images/yachts/haifa-w300-03.webp',
    ],
    parameters: {
      boat_type: 'fishing',
      material: 'FRP',
      length: 9.04,
      power: 'gasoline',
      speed: 33,
      specs: [
        {
          key: {
            zh: '水线长',
            en: 'Waterline length',
          },
          value: '7.06 m',
        },
        {
          key: {
            zh: '船宽',
            en: 'Beam',
          },
          value: '2.33 m',
        },
        {
          key: {
            zh: '型深',
            en: 'Depth',
          },
          value: '1.11 m',
        },
        {
          key: {
            zh: '吃水',
            en: 'Draft',
          },
          value: '0.35 m',
        },
        {
          key: {
            zh: '排水量',
            en: 'Displacement',
          },
          value: '2.80 t',
        },
        {
          key: {
            zh: '主机功率',
            en: 'Main engine power',
          },
          value: '147 kW',
        },
        {
          key: {
            zh: '驱动形式',
            en: 'Drive type',
          },
          value: {
            zh: '汽油挂机',
            en: 'Gasoline outboard',
          },
        },
        {
          key: {
            zh: '承载人数',
            en: 'Passenger capacity',
          },
          value: {
            zh: '4 人',
            en: '4 persons',
          },
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'haifa',
      name: {
        zh: '大连海发船业有限公司',
        en: 'Dalian Haifa Shipbuilding Co., Ltd.',
      },
      country: 'China',
      verified: null,
      products_count: 14,
      supplierSlug: 'haifa',
    },
    updated_at: '2026-12-18T00:00:00Z',
    status: 'published',
  },
  {
    id: 'haifa-w340a',
    slug: 'haifa-w340a',
    category_id: 'boats',
    subcategory_id: 'fishing',
    i18n: {
      zh: {
        title: '海发 W340A 玻璃钢渔船（柴油挂机）',
        description:
          '大连海发 W340A 属于海发玻璃钢渔船系列，定位为“近海作业的全能先锋”。该艇采用柴油挂机，总长 10.55 m，画册标注设计航速 6 kn、主机功率 9.6 kW，额定承载 2 人。',
      },
      en: {
        title: 'Haifa W340A FRP Fishing Boat (Diesel Outboard)',
        description:
          'Part of the Haifa FRP Fishing Vessel Series, the W340A is positioned as an All-Round Pioneer for nearshore operations. Powered by a diesel outboard, it has a 10.55 m overall length, with a 6 kn design speed, 9.6 kW main engine power and a listed passenger capacity of two persons.',
      },
    },
    media: [
      '/images/yachts/haifa-w340a-01.webp',
      '/images/yachts/haifa-w340a-02.webp',
      '/images/yachts/haifa-w340a-03.webp',
    ],
    parameters: {
      boat_type: 'fishing',
      material: 'FRP',
      length: 10.55,
      power: 'diesel',
      speed: 6,
      specs: [
        {
          key: {
            zh: '水线长',
            en: 'Waterline length',
          },
          value: '8.72 m',
        },
        {
          key: {
            zh: '船宽',
            en: 'Beam',
          },
          value: '2.53 m',
        },
        {
          key: {
            zh: '型深',
            en: 'Depth',
          },
          value: '1.18 m',
        },
        {
          key: {
            zh: '吃水',
            en: 'Draft',
          },
          value: '0.38 m',
        },
        {
          key: {
            zh: '排水量',
            en: 'Displacement',
          },
          value: '4.30 t',
        },
        {
          key: {
            zh: '主机功率',
            en: 'Main engine power',
          },
          value: '9.6 kW',
        },
        {
          key: {
            zh: '驱动形式',
            en: 'Drive type',
          },
          value: {
            zh: '柴油挂机',
            en: 'Diesel outboard',
          },
        },
        {
          key: {
            zh: '承载人数',
            en: 'Passenger capacity',
          },
          value: {
            zh: '2 人',
            en: '2 persons',
          },
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'haifa',
      name: {
        zh: '大连海发船业有限公司',
        en: 'Dalian Haifa Shipbuilding Co., Ltd.',
      },
      country: 'China',
      verified: null,
      products_count: 14,
      supplierSlug: 'haifa',
    },
    updated_at: '2026-12-18T00:00:00Z',
    status: 'published',
  },
  {
    id: 'haifa-w370',
    slug: 'haifa-w370',
    category_id: 'boats',
    subcategory_id: 'fishing',
    i18n: {
      zh: {
        title: '海发 W370 玻璃钢渔船（汽油挂机）',
        description:
          '大连海发 W370 属于海发玻璃钢渔船系列，定位为“近海作业的全能先锋”。该艇采用汽油挂机，总长 11.18 m；画册标注设计航速 4 kn、主机功率 22.1 kW，额定承载 4 人。',
      },
      en: {
        title: 'Haifa W370 FRP Fishing Boat (Gasoline Outboard)',
        description:
          'Part of the Haifa FRP Fishing Vessel Series, the W370 is positioned as an All-Round Pioneer for nearshore operations. Powered by a gasoline outboard, it has an overall length of 11.18 m; the brochure lists a 4 kn design speed, 22.1 kW main engine power and a passenger capacity of four persons.',
      },
    },
    media: [
      '/images/yachts/haifa-w370-01.webp',
      '/images/yachts/haifa-w370-02.webp',
      '/images/yachts/haifa-w370-03.webp',
    ],
    parameters: {
      boat_type: 'fishing',
      material: 'FRP',
      length: 11.18,
      power: 'gasoline',
      speed: 4,
      specs: [
        {
          key: {
            zh: '水线长',
            en: 'Waterline length',
          },
          value: '8.72 m',
        },
        {
          key: {
            zh: '船宽',
            en: 'Beam',
          },
          value: '3.00 m',
        },
        {
          key: {
            zh: '型深',
            en: 'Depth',
          },
          value: '1.32 m',
        },
        {
          key: {
            zh: '吃水',
            en: 'Draft',
          },
          value: '0.40 m',
        },
        {
          key: {
            zh: '排水量',
            en: 'Displacement',
          },
          value: '5.5 t',
        },
        {
          key: {
            zh: '主机功率',
            en: 'Main engine power',
          },
          value: '22.1 kW',
        },
        {
          key: {
            zh: '驱动形式',
            en: 'Drive type',
          },
          value: {
            zh: '汽油挂机',
            en: 'Gasoline outboard',
          },
        },
        {
          key: {
            zh: '承载人数',
            en: 'Passenger capacity',
          },
          value: {
            zh: '4 人',
            en: '4 persons',
          },
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'haifa',
      name: {
        zh: '大连海发船业有限公司',
        en: 'Dalian Haifa Shipbuilding Co., Ltd.',
      },
      country: 'China',
      verified: null,
      products_count: 14,
      supplierSlug: 'haifa',
    },
    updated_at: '2026-12-18T00:00:00Z',
    status: 'published',
  },
  {
    id: 'haifa-w420b',
    slug: 'haifa-w420b',
    category_id: 'boats',
    subcategory_id: 'fishing',
    i18n: {
      zh: {
        title: '海发 W420B 玻璃钢渔船（汽油挂机）',
        description:
          '大连海发 W420B 属于海发玻璃钢渔船系列，定位为“近海作业的全能先锋”。该艇采用汽油挂机，总长 12.86 m；画册标注设计航速 4 kn、主机功率 29.4 kW，额定承载 4 人。',
      },
      en: {
        title: 'Haifa W420B FRP Fishing Boat (Gasoline Outboard)',
        description:
          'Part of the Haifa FRP Fishing Vessel Series, the W420B is positioned as an All-Round Pioneer for nearshore operations. Powered by a gasoline outboard, it has an overall length of 12.86 m; the brochure lists a 4 kn design speed, 29.4 kW main engine power and a passenger capacity of four persons.',
      },
    },
    media: [
      '/images/yachts/haifa-w420b-01.webp',
      '/images/yachts/haifa-w420b-02.webp',
      '/images/yachts/haifa-w420b-03.webp',
    ],
    parameters: {
      boat_type: 'fishing',
      material: 'FRP',
      length: 12.86,
      power: 'gasoline',
      speed: 4,
      specs: [
        {
          key: {
            zh: '水线长',
            en: 'Waterline length',
          },
          value: '10.30 m',
        },
        {
          key: {
            zh: '船宽',
            en: 'Beam',
          },
          value: '3.27 m',
        },
        {
          key: {
            zh: '型深',
            en: 'Depth',
          },
          value: '1.35 m',
        },
        {
          key: {
            zh: '吃水',
            en: 'Draft',
          },
          value: '0.48 m',
        },
        {
          key: {
            zh: '排水量',
            en: 'Displacement',
          },
          value: '8.1 t',
        },
        {
          key: {
            zh: '主机功率',
            en: 'Main engine power',
          },
          value: '29.4 kW',
        },
        {
          key: {
            zh: '驱动形式',
            en: 'Drive type',
          },
          value: {
            zh: '汽油挂机',
            en: 'Gasoline outboard',
          },
        },
        {
          key: {
            zh: '承载人数',
            en: 'Passenger capacity',
          },
          value: {
            zh: '4 人',
            en: '4 persons',
          },
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'haifa',
      name: {
        zh: '大连海发船业有限公司',
        en: 'Dalian Haifa Shipbuilding Co., Ltd.',
      },
      country: 'China',
      verified: null,
      products_count: 14,
      supplierSlug: 'haifa',
    },
    updated_at: '2026-12-18T00:00:00Z',
    status: 'published',
  },
  {
    id: 'haifa-w420e-io',
    slug: 'haifa-w420e-io',
    category_id: 'boats',
    subcategory_id: 'fishing',
    i18n: {
      zh: {
        title: '海发 W420E 玻璃钢渔船（柴油舷内外机）',
        description:
          '大连海发 W420E 玻璃钢渔船采用柴油舷内外机，属于海发玻璃钢渔船系列，定位为“近海作业的全能先锋”。该艇总长 12.86 m；画册标注设计航速 4 kn、主机功率 16 kW，额定承载 5 人。',
      },
      en: {
        title: 'Haifa W420E FRP Fishing Boat (Diesel Inboard/Outboard)',
        description:
          'Part of the Haifa FRP Fishing Vessel Series, the W420E is positioned as an All-Round Pioneer for nearshore operations. This version is powered by a diesel inboard/outboard and has an overall length of 12.86 m; the brochure lists a 4 kn design speed, 16 kW main engine power and a passenger capacity of five persons.',
      },
    },
    media: [
      '/images/yachts/haifa-w420e-io-01.webp',
      '/images/yachts/haifa-w420e-io-02.webp',
      '/images/yachts/haifa-w420e-io-03.webp',
    ],
    parameters: {
      boat_type: 'fishing',
      material: 'FRP',
      length: 12.86,
      power: 'diesel',
      speed: 4,
      specs: [
        {
          key: {
            zh: '水线长',
            en: 'Waterline length',
          },
          value: '11.25 m',
        },
        {
          key: {
            zh: '船宽',
            en: 'Beam',
          },
          value: '3.27 m',
        },
        {
          key: {
            zh: '型深',
            en: 'Depth',
          },
          value: '1.27 m',
        },
        {
          key: {
            zh: '吃水',
            en: 'Draft',
          },
          value: '0.40 m',
        },
        {
          key: {
            zh: '排水量',
            en: 'Displacement',
          },
          value: '7.4 t',
        },
        {
          key: {
            zh: '主机功率',
            en: 'Main engine power',
          },
          value: '16 kW',
        },
        {
          key: {
            zh: '驱动形式',
            en: 'Drive type',
          },
          value: {
            zh: '柴油舷内外机',
            en: 'Diesel inboard/outboard',
          },
        },
        {
          key: {
            zh: '承载人数',
            en: 'Passenger capacity',
          },
          value: {
            zh: '5 人',
            en: '5 persons',
          },
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'haifa',
      name: {
        zh: '大连海发船业有限公司',
        en: 'Dalian Haifa Shipbuilding Co., Ltd.',
      },
      country: 'China',
      verified: null,
      products_count: 14,
      supplierSlug: 'haifa',
    },
    updated_at: '2026-12-18T00:00:00Z',
    status: 'published',
  },
  {
    id: 'haifa-w420e-ob',
    slug: 'haifa-w420e-ob',
    category_id: 'boats',
    subcategory_id: 'fishing',
    i18n: {
      zh: {
        title: '海发 W420E 玻璃钢渔船（柴油挂机款）',
        description:
          '大连海发 W420E 玻璃钢渔船柴油挂机款属于海发玻璃钢渔船系列，定位为“近海作业的全能先锋”。该艇总长 12.86 m；画册标注设计航速 4 kn、主机功率 16 kW，额定承载 5 人。',
      },
      en: {
        title: 'Haifa W420E FRP Fishing Boat (Diesel Outboard Version)',
        description:
          'Part of the Haifa FRP Fishing Vessel Series, this diesel-outboard version of the W420E is positioned as an All-Round Pioneer for nearshore operations. It has an overall length of 12.86 m; the brochure lists a 4 kn design speed, 16 kW main engine power and a passenger capacity of five persons.',
      },
    },
    media: [
      '/images/yachts/haifa-w420e-ob-01.webp',
      '/images/yachts/haifa-w420e-ob-02.webp',
      '/images/yachts/haifa-w420e-ob-03.webp',
    ],
    parameters: {
      boat_type: 'fishing',
      material: 'FRP',
      length: 12.86,
      power: 'diesel',
      speed: 4,
      specs: [
        {
          key: {
            zh: '水线长',
            en: 'Waterline length',
          },
          value: '11.31 m',
        },
        {
          key: {
            zh: '船宽',
            en: 'Beam',
          },
          value: '3.27 m',
        },
        {
          key: {
            zh: '型深',
            en: 'Depth',
          },
          value: '1.27 m',
        },
        {
          key: {
            zh: '吃水',
            en: 'Draft',
          },
          value: '0.45 m',
        },
        {
          key: {
            zh: '排水量',
            en: 'Displacement',
          },
          value: '8.6 t',
        },
        {
          key: {
            zh: '主机功率',
            en: 'Main engine power',
          },
          value: '16 kW',
        },
        {
          key: {
            zh: '驱动形式',
            en: 'Drive type',
          },
          value: {
            zh: '柴油挂机',
            en: 'Diesel outboard',
          },
        },
        {
          key: {
            zh: '承载人数',
            en: 'Passenger capacity',
          },
          value: {
            zh: '5 人',
            en: '5 persons',
          },
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'haifa',
      name: {
        zh: '大连海发船业有限公司',
        en: 'Dalian Haifa Shipbuilding Co., Ltd.',
      },
      country: 'China',
      verified: null,
      products_count: 14,
      supplierSlug: 'haifa',
    },
    updated_at: '2026-12-18T00:00:00Z',
    status: 'published',
  },
  {
    id: 'haifa-w450d',
    slug: 'haifa-w450d',
    category_id: 'boats',
    subcategory_id: 'fishing',
    i18n: {
      zh: {
        title: '海发 W450D 玻璃钢渔船（柴油底轴款）',
        description:
          '大连海发 W450D 玻璃钢渔船柴油底轴款属于海发玻璃钢渔船系列，定位为“近海作业的全能先锋”。该艇总长 13.80 m；画册标注设计航速 4 kn、主机功率 20 kW，额定承载 5 人。',
      },
      en: {
        title: 'Haifa W450D FRP Fishing Boat (Diesel Shaft-Drive Version)',
        description:
          'Part of the Haifa FRP Fishing Vessel Series, the diesel shaft-drive W450D is positioned as an All-Round Pioneer for nearshore operations. It has an overall length of 13.80 m; the brochure lists a 4 kn design speed, 20 kW main engine power and a passenger capacity of five persons.',
      },
    },
    media: [
      '/images/yachts/haifa-w450d-01.webp',
      '/images/yachts/haifa-w450d-02.webp',
      '/images/yachts/haifa-w450d-03.webp',
    ],
    parameters: {
      boat_type: 'fishing',
      material: 'FRP',
      length: 13.8,
      power: 'diesel',
      speed: 4,
      specs: [
        {
          key: {
            zh: '水线长',
            en: 'Waterline length',
          },
          value: '11.49 m',
        },
        {
          key: {
            zh: '船宽',
            en: 'Beam',
          },
          value: '3.60 m',
        },
        {
          key: {
            zh: '型深',
            en: 'Depth',
          },
          value: '1.50 m',
        },
        {
          key: {
            zh: '吃水',
            en: 'Draft',
          },
          value: '0.52 m',
        },
        {
          key: {
            zh: '排水量',
            en: 'Displacement',
          },
          value: '9.74 t',
        },
        {
          key: {
            zh: '主机功率',
            en: 'Main engine power',
          },
          value: '20 kW',
        },
        {
          key: {
            zh: '驱动形式',
            en: 'Drive type',
          },
          value: {
            zh: '柴油底轴',
            en: 'Diesel shaft drive',
          },
        },
        {
          key: {
            zh: '承载人数',
            en: 'Passenger capacity',
          },
          value: {
            zh: '5 人',
            en: '5 persons',
          },
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'haifa',
      name: {
        zh: '大连海发船业有限公司',
        en: 'Dalian Haifa Shipbuilding Co., Ltd.',
      },
      country: 'China',
      verified: null,
      products_count: 14,
      supplierSlug: 'haifa',
    },
    updated_at: '2026-12-18T00:00:00Z',
    status: 'published',
  },
  {
    id: 'haifa-dz1600-45',
    slug: 'haifa-dz1600-45',
    category_id: 'boats',
    subcategory_id: 'fishing',
    i18n: {
      zh: {
        title: '海发 DZ1600 玻璃钢渔船（45 kW 配置）',
        description:
          '大连海发 DZ1600 属于海发玻璃钢渔船系列，定位为“近海作业的全能先锋”。该艇总长 16.00 m，本配置主机功率 45 kW，画册标注设计航速 6 kn、排水量 20.1 t，额定承载 6 人。',
      },
      en: {
        title: 'Haifa DZ1600 FRP Fishing Vessel (45 kW Configuration)',
        description:
          'Part of the Haifa FRP Fishing Vessel Series, the DZ1600 is positioned as an All-Round Pioneer for nearshore operations. This 45 kW configuration has a 16.00 m overall length; the brochure lists a 45 kW main engine, 6 kn design speed, 20.1 t displacement and a passenger capacity of six persons.',
      },
    },
    media: [
      '/images/yachts/haifa-dz1600-45-01.webp',
      '/images/yachts/haifa-dz1600-45-02.webp',
      '/images/yachts/haifa-dz1600-45-03.webp',
    ],
    parameters: {
      boat_type: 'fishing',
      material: 'FRP',
      length: 16,
      power: null,
      speed: 6,
      specs: [
        {
          key: {
            zh: '水线长',
            en: 'Waterline length',
          },
          value: '13.96 m',
        },
        {
          key: {
            zh: '船宽',
            en: 'Beam',
          },
          value: '4.00 m',
        },
        {
          key: {
            zh: '型深',
            en: 'Depth',
          },
          value: '0.995 m',
        },
        {
          key: {
            zh: '吃水',
            en: 'Draft',
          },
          value: '0.63 m',
        },
        {
          key: {
            zh: '排水量',
            en: 'Displacement',
          },
          value: '20.1 t',
        },
        {
          key: {
            zh: '主机功率',
            en: 'Main engine power',
          },
          value: '45 kW',
        },
        {
          key: {
            zh: '承载人数',
            en: 'Passenger capacity',
          },
          value: {
            zh: '6 人',
            en: '6 persons',
          },
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'haifa',
      name: {
        zh: '大连海发船业有限公司',
        en: 'Dalian Haifa Shipbuilding Co., Ltd.',
      },
      country: 'China',
      verified: null,
      products_count: 14,
      supplierSlug: 'haifa',
    },
    updated_at: '2026-12-18T00:00:00Z',
    status: 'published',
  },
  {
    id: 'haifa-dz1600-405',
    slug: 'haifa-dz1600-405',
    category_id: 'boats',
    subcategory_id: 'fishing',
    i18n: {
      zh: {
        title: '海发 DZ1600 玻璃钢渔船（405 kW 配置）',
        description:
          '大连海发 DZ1600 属于海发玻璃钢渔船系列，定位为“近海作业的全能先锋”。该艇总长 16.00 m，本配置主机功率 405 kW，画册标注设计航速 17 kn、排水量 25.5 t，额定承载 9 人。',
      },
      en: {
        title: 'Haifa DZ1600 FRP Fishing Vessel (405 kW Configuration)',
        description:
          'Part of the Haifa FRP Fishing Vessel Series, the DZ1600 is positioned as an All-Round Pioneer for nearshore operations. This 405 kW configuration has a 16.00 m overall length; the brochure lists a 405 kW main engine, 17 kn design speed, 25.5 t displacement and a passenger capacity of nine persons.',
      },
    },
    media: [
      '/images/yachts/haifa-dz1600-405-01.webp',
      '/images/yachts/haifa-dz1600-405-02.webp',
      '/images/yachts/haifa-dz1600-405-03.webp',
    ],
    parameters: {
      boat_type: 'fishing',
      material: 'FRP',
      length: 16,
      power: null,
      speed: 17,
      specs: [
        {
          key: {
            zh: '水线长',
            en: 'Waterline length',
          },
          value: '14.21 m',
        },
        {
          key: {
            zh: '船宽',
            en: 'Beam',
          },
          value: '4.00 m',
        },
        {
          key: {
            zh: '型深',
            en: 'Depth',
          },
          value: '1.343 m',
        },
        {
          key: {
            zh: '吃水',
            en: 'Draft',
          },
          value: '0.74 m',
        },
        {
          key: {
            zh: '排水量',
            en: 'Displacement',
          },
          value: '25.5 t',
        },
        {
          key: {
            zh: '主机功率',
            en: 'Main engine power',
          },
          value: '405 kW',
        },
        {
          key: {
            zh: '承载人数',
            en: 'Passenger capacity',
          },
          value: {
            zh: '9 人',
            en: '9 persons',
          },
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'haifa',
      name: {
        zh: '大连海发船业有限公司',
        en: 'Dalian Haifa Shipbuilding Co., Ltd.',
      },
      country: 'China',
      verified: null,
      products_count: 14,
      supplierSlug: 'haifa',
    },
    updated_at: '2026-12-18T00:00:00Z',
    status: 'published',
  },
  {
    id: 'haifa-dz2100',
    slug: 'haifa-dz2100',
    category_id: 'boats',
    subcategory_id: 'fishing',
    i18n: {
      zh: {
        title: '海发 DZ2100 玻璃钢渔船',
        description:
          '大连海发 DZ2100 玻璃钢渔船属于海发玻璃钢渔船系列，定位为“近海作业的全能先锋”。该艇总长 21.00 m；画册列出主机功率 118 kW、设计航速 13.1 kn、排水量 34.4 t，额定承载 7 人。',
      },
      en: {
        title: 'Haifa DZ2100 FRP Fishing Vessel',
        description:
          'Part of the Haifa FRP Fishing Vessel Series, the DZ2100 is positioned as an All-Round Pioneer for nearshore operations. It has an overall length of 21.00 m; the brochure lists a 118 kW main engine, 13.1 kn design speed, 34.4 t displacement and a passenger capacity of seven persons.',
      },
    },
    media: [
      '/images/yachts/haifa-dz2100-01.webp',
      '/images/yachts/haifa-dz2100-02.webp',
      '/images/yachts/haifa-dz2100-03.webp',
    ],
    parameters: {
      boat_type: 'fishing',
      material: 'FRP',
      length: 21,
      power: null,
      speed: 13.1,
      specs: [
        {
          key: {
            zh: '水线长',
            en: 'Waterline length',
          },
          value: '18.42 m',
        },
        {
          key: {
            zh: '船宽',
            en: 'Beam',
          },
          value: '5.10 m',
        },
        {
          key: {
            zh: '型深',
            en: 'Depth',
          },
          value: '1.47 m',
        },
        {
          key: {
            zh: '吃水',
            en: 'Draft',
          },
          value: '0.83 m',
        },
        {
          key: {
            zh: '排水量',
            en: 'Displacement',
          },
          value: '34.4 t',
        },
        {
          key: {
            zh: '主机功率',
            en: 'Main engine power',
          },
          value: '118 kW',
        },
        {
          key: {
            zh: '承载人数',
            en: 'Passenger capacity',
          },
          value: {
            zh: '7 人',
            en: '7 persons',
          },
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'haifa',
      name: {
        zh: '大连海发船业有限公司',
        en: 'Dalian Haifa Shipbuilding Co., Ltd.',
      },
      country: 'China',
      verified: null,
      products_count: 14,
      supplierSlug: 'haifa',
    },
    updated_at: '2026-12-18T00:00:00Z',
    status: 'published',
  },
  {
    id: 'haifa-dz2400',
    slug: 'haifa-dz2400',
    category_id: 'boats',
    subcategory_id: 'fishing',
    i18n: {
      zh: {
        title: '海发 DZ2400 玻璃钢渔船',
        description:
          '大连海发 DZ2400 玻璃钢渔船属于海发玻璃钢渔船系列，定位为“近海作业的全能先锋”。该艇总长 23.98 m；画册列出主机功率 76 kW、设计航速 8 kn、排水量 37.96 t，额定承载 8 人。',
      },
      en: {
        title: 'Haifa DZ2400 FRP Fishing Vessel',
        description:
          'Part of the Haifa FRP Fishing Vessel Series, the DZ2400 is positioned as an All-Round Pioneer for nearshore operations. It has an overall length of 23.98 m; the brochure lists a 76 kW main engine, 8 kn design speed, 37.96 t displacement and a passenger capacity of eight persons.',
      },
    },
    media: [
      '/images/yachts/haifa-dz2400-01.webp',
      '/images/yachts/haifa-dz2400-02.webp',
      '/images/yachts/haifa-dz2400-03.webp',
    ],
    parameters: {
      boat_type: 'fishing',
      material: 'FRP',
      length: 23.98,
      power: null,
      speed: 8,
      specs: [
        {
          key: {
            zh: '水线长',
            en: 'Waterline length',
          },
          value: '20.43 m',
        },
        {
          key: {
            zh: '船宽',
            en: 'Beam',
          },
          value: '5.24 m',
        },
        {
          key: {
            zh: '型深',
            en: 'Depth',
          },
          value: '2.15 m',
        },
        {
          key: {
            zh: '吃水',
            en: 'Draft',
          },
          value: '0.78 m',
        },
        {
          key: {
            zh: '排水量',
            en: 'Displacement',
          },
          value: '37.96 t',
        },
        {
          key: {
            zh: '主机功率',
            en: 'Main engine power',
          },
          value: '76 kW',
        },
        {
          key: {
            zh: '承载人数',
            en: 'Passenger capacity',
          },
          value: {
            zh: '8 人',
            en: '8 persons',
          },
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'haifa',
      name: {
        zh: '大连海发船业有限公司',
        en: 'Dalian Haifa Shipbuilding Co., Ltd.',
      },
      country: 'China',
      verified: null,
      products_count: 14,
      supplierSlug: 'haifa',
    },
    updated_at: '2026-12-18T00:00:00Z',
    status: 'published',
  },
  {
    id: 'poseidon-fishing',
    slug: 'poseidon-fishing',
    category_id: 'boats',
    subcategory_id: 'fishing',
    i18n: {
      zh: {
        title: '波塞冬 01-1 钓鱼船系列',
        description:
          '波塞冬 01-1 钓鱼船系列用于江、河、湖、海、岛屿及旅游度假区的游览、休闲和海钓活动。画册说明该系列采用深 V 艇体与“双匹护舷技术”，船型从 6 m、7.5 m、9 m、11 m、14 m 延伸至 20 m 以上，并接受个性化定制。\n\n手册只给出系列范围，没有逐型号列出尺寸、动力或航速，因此这些字段保持未提供。',
      },
      en: {
        title: 'Poseidon 01-1 Fishing Boat Series',
        description:
          'The Poseidon 01-1 Fishing Boat Series is intended for fishing, sightseeing and leisure use on inland waters, coastal waters, islands and resorts. The brochure describes a deep-V hull with what it calls double-chine protection and lists designs from 6 m, 7.5 m, 9 m, 11 m and 14 m to more than 20 m, with customization available.\n\nThe handbook gives only series ranges and does not list per-model dimensions, propulsion or speed, so those fields remain unavailable.',
      },
    },
    media: [
      '/images/yachts/poseidon-fishing-01.webp',
      '/images/yachts/poseidon-fishing-02.webp',
      '/images/yachts/poseidon-fishing-03.webp',
      '/images/yachts/poseidon-fishing-04.webp',
      '/images/yachts/poseidon-fishing-05.webp',
    ],
    parameters: {
      boat_type: 'fishing',
      material: 'Aluminum',
      length: null,
      power: null,
      speed: null,
      specs: [
        {
          key: {
            zh: '系列长度范围',
            en: 'Series length range',
          },
          value: '6 / 7.5 / 9 / 11 / 14 / 20+ m',
        },
        {
          key: {
            zh: '艇体形式',
            en: 'Hull form',
          },
          value: {
            zh: '深 V 型艇体',
            en: 'Deep-V hull',
          },
        },
        {
          key: {
            zh: '主要用途',
            en: 'Primary uses',
          },
          value: {
            zh: '休闲海钓、游览观光',
            en: 'Sportfishing, sightseeing and leisure',
          },
        },
        {
          key: {
            zh: '定制',
            en: 'Customization',
          },
          value: {
            zh: '接受个性化定制',
            en: 'Customization available',
          },
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'poseidon',
      name: {
        zh: '波塞冬船舶',
        en: 'Poseidon Boats',
      },
      country: 'China',
      verified: null,
      products_count: 11,
      supplierSlug: 'poseidon',
    },
    updated_at: '2026-12-19T00:00:00Z',
    status: 'published',
  },
  {
    id: 'poseidon-pontoon',
    slug: 'poseidon-pontoon',
    category_id: 'boats',
    subcategory_id: 'motorboat',
    i18n: {
      zh: {
        title: '波塞冬 01-2 浮筒观光船系列',
        description:
          '波塞冬 01-2 浮筒观光船面向旅游、观光和家庭水上休闲。画册强调其安全性能、操作简便、易于维护，并表示可提供多种规格和造型。\n\n手册没有列出具体型号、尺度、动力或载员，相关参数保持未提供。',
      },
      en: {
        title: 'Poseidon 01-2 Pontoon Sightseeing Boat Series',
        description:
          'The Poseidon 01-2 Pontoon Sightseeing Boat Series is aimed at tourism, sightseeing and family water leisure. The brochure highlights safety, simple operation and easy maintenance, with multiple sizes and styling options.\n\nThe handbook does not list specific models, dimensions, propulsion or capacity, so those details remain unavailable.',
      },
    },
    media: [
      '/images/yachts/poseidon-pontoon-01.webp',
      '/images/yachts/poseidon-pontoon-02.webp',
      '/images/yachts/poseidon-pontoon-03.webp',
      '/images/yachts/poseidon-pontoon-04.webp',
    ],
    parameters: {
      boat_type: 'motorboat',
      material: 'Aluminum',
      length: null,
      power: null,
      speed: null,
      specs: [
        {
          key: {
            zh: '主要用途',
            en: 'Primary uses',
          },
          value: {
            zh: '旅游观光、家庭休闲',
            en: 'Tourism, sightseeing and family leisure',
          },
        },
        {
          key: {
            zh: '画册强调',
            en: 'Brochure highlights',
          },
          value: {
            zh: '安全性、操作简便、维护方便',
            en: 'Safety, simple operation and easy maintenance',
          },
        },
        {
          key: {
            zh: '规格',
            en: 'Configurations',
          },
          value: {
            zh: '多种规格与造型',
            en: 'Multiple sizes and styles',
          },
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'poseidon',
      name: {
        zh: '波塞冬船舶',
        en: 'Poseidon Boats',
      },
      country: 'China',
      verified: null,
      products_count: 11,
      supplierSlug: 'poseidon',
    },
    updated_at: '2026-12-19T00:00:00Z',
    status: 'published',
  },
  {
    id: 'poseidon-house',
    slug: 'poseidon-house',
    category_id: 'boats',
    subcategory_id: 'yacht',
    i18n: {
      zh: {
        title: '波塞冬 01-3 房艇系列',
        description:
          '波塞冬 01-3 房艇结合游艇与房车功能，主要用于水上休闲娱乐。画册列出的完整功能区包括会客厅、卧室、厨房、卫生间和娱乐区，并强调舒适度、性价比与安全性。\n\n手册未给出具体型号或尺度、动力参数，因此相关字段保持未提供。',
      },
      en: {
        title: 'Poseidon 01-3 House Boat Series',
        description:
          'The Poseidon 01-3 House Boat Series combines yacht and recreational-vehicle functions for waterside leisure. The brochure lists a lounge, bedroom, kitchen, bathroom and entertainment area, with emphasis on comfort, value and safety.\n\nThe handbook provides no model-specific dimensions or propulsion data, so those fields remain unavailable.',
      },
    },
    media: [
      '/images/yachts/poseidon-house-01.webp',
      '/images/yachts/poseidon-house-02.webp',
      '/images/yachts/poseidon-house-03.webp',
      '/images/yachts/poseidon-house-04.webp',
    ],
    parameters: {
      boat_type: 'yacht',
      material: 'Aluminum',
      length: null,
      power: null,
      speed: null,
      specs: [
        {
          key: {
            zh: '功能区',
            en: 'Functional zones',
          },
          value: {
            zh: '会客厅、卧室、厨房、卫生间、娱乐区',
            en: 'Lounge, bedroom, kitchen, bathroom and entertainment area',
          },
        },
        {
          key: {
            zh: '设计定位',
            en: 'Design focus',
          },
          value: {
            zh: '水上休闲、居住与娱乐',
            en: 'Waterside leisure, living and entertainment',
          },
        },
        {
          key: {
            zh: '画册强调',
            en: 'Brochure highlights',
          },
          value: {
            zh: '舒适度、性价比、安全性',
            en: 'Comfort, value and safety',
          },
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'poseidon',
      name: {
        zh: '波塞冬船舶',
        en: 'Poseidon Boats',
      },
      country: 'China',
      verified: null,
      products_count: 11,
      supplierSlug: 'poseidon',
    },
    updated_at: '2026-12-19T00:00:00Z',
    status: 'published',
  },
  {
    id: 'poseidon-passenger',
    slug: 'poseidon-passenger',
    category_id: 'boats',
    subcategory_id: 'motorboat',
    i18n: {
      zh: {
        title: '波塞冬 01-4 乘客艇系列',
        description:
          '波塞冬 01-4 乘客艇提供宽敞、舒适的客舱，适用于旅游客运、公共运输，也可兼顾轻量货物运输。画册强调安静乘坐体验以及多行业适用性。\n\n手册没有给出具体船型、尺寸、动力、载员或航速，相关参数保持未提供。',
      },
      en: {
        title: 'Poseidon 01-4 Passenger Boat Series',
        description:
          'The Poseidon 01-4 Passenger Boat Series offers a spacious cabin for tourism, public transport and light cargo carriage. The brochure emphasizes a quiet passenger experience and suitability across several industries.\n\nThe handbook does not provide model-specific dimensions, propulsion, capacity or speed, so those fields remain unavailable.',
      },
    },
    media: [
      '/images/yachts/poseidon-passenger-01.webp',
      '/images/yachts/poseidon-passenger-02.webp',
      '/images/yachts/poseidon-passenger-03.webp',
      '/images/yachts/poseidon-passenger-04.webp',
    ],
    parameters: {
      boat_type: 'motorboat',
      material: 'Aluminum',
      length: null,
      power: null,
      speed: null,
      specs: [
        {
          key: {
            zh: '主要用途',
            en: 'Primary uses',
          },
          value: {
            zh: '旅游客运、公共运输、轻量货运',
            en: 'Tourism, public transport and light cargo',
          },
        },
        {
          key: {
            zh: '客舱',
            en: 'Cabin',
          },
          value: {
            zh: '宽敞、安静',
            en: 'Spacious and quiet',
          },
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'poseidon',
      name: {
        zh: '波塞冬船舶',
        en: 'Poseidon Boats',
      },
      country: 'China',
      verified: null,
      products_count: 11,
      supplierSlug: 'poseidon',
    },
    updated_at: '2026-12-19T00:00:00Z',
    status: 'published',
  },
  {
    id: 'poseidon-fire-rescue',
    slug: 'poseidon-fire-rescue',
    category_id: 'boats',
    subcategory_id: 'motorboat',
    i18n: {
      zh: {
        title: '波塞冬 02-1 消防/救援艇系列',
        description:
          '波塞冬 02-1 消防/救援艇面向水上失火船只、岸边失火建筑和遇险人员救援。画册说明该系列整船刚性高、重量轻、抗冲击力强，并在恶劣海况下强调操纵性和稳定性。\n\n手册未列具体型号或数字参数；不同消防设备的配置需要按项目询价确认。',
      },
      en: {
        title: 'Poseidon 02-1 Fire and Rescue Boat Series',
        description:
          'The Poseidon 02-1 Fire and Rescue Boat Series is intended for firefighting on vessels and waterfront structures and for rescuing people in distress. The brochure emphasizes high rigidity, low weight, impact resistance, and good handling and stability in adverse sea conditions.\n\nThe handbook provides no model-specific numerical data; firefighting equipment is configured per project and must be confirmed by inquiry.',
      },
    },
    media: [
      '/images/yachts/poseidon-fire-rescue-01.webp',
      '/images/yachts/poseidon-fire-rescue-02.webp',
    ],
    parameters: {
      boat_type: 'motorboat',
      material: 'Aluminum',
      length: null,
      power: null,
      speed: null,
      specs: [
        {
          key: {
            zh: '主要任务',
            en: 'Primary missions',
          },
          value: {
            zh: '船舶与岸边消防、人员救援',
            en: 'Vessel and waterfront firefighting, personnel rescue',
          },
        },
        {
          key: {
            zh: '艇体特点',
            en: 'Hull characteristics',
          },
          value: {
            zh: '高刚性、轻量、抗冲击',
            en: 'High rigidity, low weight, impact resistance',
          },
        },
        {
          key: {
            zh: '海况适应性',
            en: 'Sea-state capability',
          },
          value: {
            zh: '强调恶劣海况下的操纵性与稳定性',
            en: 'Handling and stability in adverse sea states',
          },
        },
        {
          key: {
            zh: '消防设备',
            en: 'Firefighting equipment',
          },
          value: {
            zh: '按不同任务配置',
            en: 'Configured to the mission',
          },
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'poseidon',
      name: {
        zh: '波塞冬船舶',
        en: 'Poseidon Boats',
      },
      country: 'China',
      verified: null,
      products_count: 11,
      supplierSlug: 'poseidon',
    },
    updated_at: '2026-12-19T00:00:00Z',
    status: 'published',
  },
  {
    id: 'poseidon-border-patrol',
    slug: 'poseidon-border-patrol',
    category_id: 'boats',
    subcategory_id: 'motorboat',
    i18n: {
      zh: {
        title: '波塞冬 02-2 边防巡逻艇系列',
        description:
          '波塞冬 02-2 边防巡逻艇用于海事执法、渔政、边防巡逻和海关缉私等任务。画册明确写明该巡逻艇航速可达 60 节，并具有多功能、操纵性好和船体简洁庄重的特点。\n\n手册未给出各型号的长度、动力或载员，相关字段保持未提供。',
      },
      en: {
        title: 'Poseidon 02-2 Border Patrol Boat Series',
        description:
          'The Poseidon 02-2 Border Patrol Boat Series serves maritime enforcement, fisheries administration, border patrol and customs duties. The brochure explicitly states a speed of up to 60 knots and highlights multifunctionality, good handling and a clean, formal hull design.\n\nThe handbook does not list model-specific length, propulsion or capacity, so those fields remain unavailable.',
      },
    },
    media: [
      '/images/yachts/poseidon-border-patrol-01.webp',
      '/images/yachts/poseidon-border-patrol-02.webp',
      '/images/yachts/poseidon-border-patrol-03.webp',
      '/images/yachts/poseidon-border-patrol-04.webp',
    ],
    parameters: {
      boat_type: 'motorboat',
      material: 'Aluminum',
      length: null,
      power: null,
      speed: 60,
      specs: [
        {
          key: {
            zh: '画册所列航速',
            en: 'Brochure-listed speed',
          },
          value: '60 kn',
        },
        {
          key: {
            zh: '主要任务',
            en: 'Primary missions',
          },
          value: {
            zh: '海事执法、渔政、边防巡逻、海关缉私',
            en: 'Maritime enforcement, fisheries administration, patrol and customs duties',
          },
        },
        {
          key: {
            zh: '艇体特点',
            en: 'Hull characteristics',
          },
          value: {
            zh: '多功能、操纵性佳、庄重简洁',
            en: 'Multi-role, good handling and formal, clean design',
          },
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'poseidon',
      name: {
        zh: '波塞冬船舶',
        en: 'Poseidon Boats',
      },
      country: 'China',
      verified: null,
      products_count: 11,
      supplierSlug: 'poseidon',
    },
    updated_at: '2026-12-19T00:00:00Z',
    status: 'published',
  },
  {
    id: 'poseidon-maritime-enforcement',
    slug: 'poseidon-maritime-enforcement',
    category_id: 'boats',
    subcategory_id: 'motorboat',
    i18n: {
      zh: {
        title: '波塞冬 02-3 海事执法艇系列',
        description:
          '波塞冬 02-3 海事执法艇采用铝合金结构，画册强调航行兴波小、稳性好、航速较高，并可在夜间和雾天等条件下执行巡航救助、人员临时安置和转移。\n\n手册未列具体型号的尺寸、动力、载员或航速数值，相关字段保持未提供。',
      },
      en: {
        title: 'Poseidon 02-3 Maritime Law Enforcement Boat Series',
        description:
          'The Poseidon 02-3 Maritime Law Enforcement Boat Series uses an aluminum structure. The brochure highlights low wake, good stability and relatively high speed, with patrol, rescue and temporary personnel accommodation or transfer in night and fog conditions.\n\nThe handbook does not give model-specific dimensions, propulsion, capacity or speed values, so those fields remain unavailable.',
      },
    },
    media: [
      '/images/yachts/poseidon-maritime-enforcement-01.webp',
      '/images/yachts/poseidon-maritime-enforcement-02.webp',
    ],
    parameters: {
      boat_type: 'motorboat',
      material: 'Aluminum',
      length: null,
      power: null,
      speed: null,
      specs: [
        {
          key: {
            zh: '主要任务',
            en: 'Primary missions',
          },
          value: {
            zh: '海事巡航、夜间及雾天救助、人员转移',
            en: 'Maritime patrol, night and fog rescue, personnel transfer',
          },
        },
        {
          key: {
            zh: '艇体特点',
            en: 'Hull characteristics',
          },
          value: {
            zh: '兴波小、稳性好、航速较高',
            en: 'Low wake, good stability and relatively high speed',
          },
        },
        {
          key: {
            zh: '临时用途',
            en: 'Temporary use',
          },
          value: {
            zh: '人员临时安置与转移',
            en: 'Temporary accommodation and transfer of personnel',
          },
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'poseidon',
      name: {
        zh: '波塞冬船舶',
        en: 'Poseidon Boats',
      },
      country: 'China',
      verified: null,
      products_count: 11,
      supplierSlug: 'poseidon',
    },
    updated_at: '2026-12-19T00:00:00Z',
    status: 'published',
  },
  {
    id: 'poseidon-customs',
    slug: 'poseidon-customs',
    category_id: 'boats',
    subcategory_id: 'motorboat',
    i18n: {
      zh: {
        title: '波塞冬 02-4 海关缉私艇系列',
        description:
          '波塞冬 02-4 海关缉私艇用于海关水上缉私和巡逻任务。手册以四张实艇照片展示不同艇型与编队场景，但没有提供型号、尺度、动力、航速、载员或装备清单。\n\n项目不使用演示值补齐这些信息，商务与技术参数均需在询价时向厂家确认。',
      },
      en: {
        title: 'Poseidon 02-4 Customs Anti-Smuggling Boat Series',
        description:
          'The Poseidon 02-4 Customs Anti-Smuggling Boat Series is intended for maritime customs patrol and anti-smuggling duties. The handbook shows four photographs of different boats and formations but provides no model names, dimensions, propulsion, speed, capacity or equipment list.\n\nThese details are not filled with demo values and must be confirmed with the manufacturer during an inquiry.',
      },
    },
    media: [
      '/images/yachts/poseidon-customs-01.webp',
      '/images/yachts/poseidon-customs-02.webp',
      '/images/yachts/poseidon-customs-03.webp',
      '/images/yachts/poseidon-customs-04.webp',
    ],
    parameters: {
      boat_type: 'motorboat',
      material: 'Aluminum',
      length: null,
      power: null,
      speed: null,
      specs: [
        {
          key: {
            zh: '主要任务',
            en: 'Primary missions',
          },
          value: {
            zh: '海关水上缉私、巡逻',
            en: 'Maritime customs patrol and anti-smuggling',
          },
        },
        {
          key: {
            zh: '手册资料范围',
            en: 'Handbook coverage',
          },
          value: {
            zh: '仅提供 4 张实艇照片，无参数表',
            en: 'Four vessel photographs only; no parameter table',
          },
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'poseidon',
      name: {
        zh: '波塞冬船舶',
        en: 'Poseidon Boats',
      },
      country: 'China',
      verified: null,
      products_count: 11,
      supplierSlug: 'poseidon',
    },
    updated_at: '2026-12-19T00:00:00Z',
    status: 'published',
  },
  {
    id: 'poseidon-fisheries',
    slug: 'poseidon-fisheries',
    category_id: 'boats',
    subcategory_id: 'motorboat',
    i18n: {
      zh: {
        title: '波塞冬 02-5 渔政船系列',
        description:
          '波塞冬 02-5 渔政船面向渔业专属水域的渔政任务，也可用于渔场巡视、渔业法规执行监督、水域环境保护和渔场生产秩序维护。画册展示了多种船型，但没有列出对应型号和参数。\n\n具体长度、动力、航速和载员需按具体配置向厂家核实。',
      },
      en: {
        title: 'Poseidon 02-5 Fisheries Administration Boat Series',
        description:
          'The Poseidon 02-5 Fisheries Administration Boat Series is intended for fisheries duties in exclusive fishery waters, including patrol, supervision of fisheries rules, protection of the aquatic environment and maintenance of fishing-ground order. The brochure shows several boat forms but no model-specific parameters.\n\nDimensions, propulsion, speed and capacity must be confirmed with the manufacturer for each configuration.',
      },
    },
    media: [
      '/images/yachts/poseidon-fisheries-01.webp',
      '/images/yachts/poseidon-fisheries-02.webp',
    ],
    parameters: {
      boat_type: 'motorboat',
      material: 'Aluminum',
      length: null,
      power: null,
      speed: null,
      specs: [
        {
          key: {
            zh: '主要任务',
            en: 'Primary missions',
          },
          value: {
            zh: '渔场巡视、渔业执法、环境保护',
            en: 'Fishery patrol, enforcement and environmental protection',
          },
        },
        {
          key: {
            zh: '适用区域',
            en: 'Operating area',
          },
          value: {
            zh: '渔业专属水域',
            en: 'Exclusive fishery waters',
          },
        },
        {
          key: {
            zh: '船型',
            en: 'Boat forms',
          },
          value: {
            zh: '画册展示多种船型',
            en: 'Several boat forms shown in brochure',
          },
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'poseidon',
      name: {
        zh: '波塞冬船舶',
        en: 'Poseidon Boats',
      },
      country: 'China',
      verified: null,
      products_count: 11,
      supplierSlug: 'poseidon',
    },
    updated_at: '2026-12-19T00:00:00Z',
    status: 'published',
  },
  {
    id: 'poseidon-landing-craft',
    slug: 'poseidon-landing-craft',
    category_id: 'boats',
    subcategory_id: 'motorboat',
    i18n: {
      zh: {
        title: '波塞冬 03-1 登陆艇系列',
        description:
          '波塞冬 03-1 登陆艇面向航标服务、货物运输、潜水作业等多用途水上工作。画册说明其具有宽大工作甲板、宽敞船艏、充足储存空间和舒适舱室布置。\n\n手册未给出具体型号参数，长度、动力、载重与航速需按配置确认。',
      },
      en: {
        title: 'Poseidon 03-1 Landing Craft Series',
        description:
          'The Poseidon 03-1 Landing Craft Series supports multi-role marine work such as navigation-aid service, cargo transport and diving operations. The brochure highlights a large working deck, spacious bow, ample storage and a comfortable cabin layout.\n\nThe handbook gives no model-specific parameters; dimensions, propulsion, payload and speed require confirmation for each configuration.',
      },
    },
    media: [
      '/images/yachts/poseidon-landing-craft-01.webp',
      '/images/yachts/poseidon-landing-craft-02.webp',
    ],
    parameters: {
      boat_type: 'motorboat',
      material: 'Aluminum',
      length: null,
      power: null,
      speed: null,
      specs: [
        {
          key: {
            zh: '主要用途',
            en: 'Primary uses',
          },
          value: {
            zh: '航标服务、货物运输、潜水作业',
            en: 'Navigation-aid service, cargo transport and diving support',
          },
        },
        {
          key: {
            zh: '甲板',
            en: 'Deck',
          },
          value: {
            zh: '宽大工作甲板、宽敞船艏',
            en: 'Large working deck and spacious bow',
          },
        },
        {
          key: {
            zh: '舱室',
            en: 'Accommodation',
          },
          value: {
            zh: '充足储存空间与舒适舱室',
            en: 'Ample storage and comfortable cabin',
          },
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'poseidon',
      name: {
        zh: '波塞冬船舶',
        en: 'Poseidon Boats',
      },
      country: 'China',
      verified: null,
      products_count: 11,
      supplierSlug: 'poseidon',
    },
    updated_at: '2026-12-19T00:00:00Z',
    status: 'published',
  },
  {
    id: 'poseidon-wind-om',
    slug: 'poseidon-wind-om',
    category_id: 'boats',
    subcategory_id: 'motorboat',
    i18n: {
      zh: {
        title: '波塞冬 03-2 风电运维船系列',
        description:
          '波塞冬 03-2 风电运维船用于海上风力发电机组的运行维护，承担人员与设备转运。画册要求其在波浪中具有良好运动性能与舒适性，并能在低速状态下精准靠泊风机基础。\n\n手册未列出具体型号、长度、动力或航速，相关参数保持未提供。',
      },
      en: {
        title: 'Poseidon 03-2 Wind-Farm O&M Vessel Series',
        description:
          'The Poseidon 03-2 Wind-Farm O&M Vessel Series supports offshore wind-turbine operation and maintenance, carrying personnel and equipment. The brochure calls for good seakeeping and comfort and precise low-speed docking to turbine foundations.\n\nThe handbook provides no model-specific length, propulsion or speed, so those fields remain unavailable.',
      },
    },
    media: ['/images/yachts/poseidon-wind-om-01.webp', '/images/yachts/poseidon-wind-om-02.webp'],
    parameters: {
      boat_type: 'motorboat',
      material: 'Aluminum',
      length: null,
      power: null,
      speed: null,
      specs: [
        {
          key: {
            zh: '主要用途',
            en: 'Primary uses',
          },
          value: {
            zh: '海上风电运维、人员与设备转运',
            en: 'Offshore wind O&M and transfer of personnel and equipment',
          },
        },
        {
          key: {
            zh: '作业要求',
            en: 'Operating requirements',
          },
          value: {
            zh: '良好耐波与乘坐舒适性，低速精准靠泊',
            en: 'Good seakeeping and comfort, precise low-speed docking',
          },
        },
      ],
    },
    certifications: [],
    compliance: {},
    supplier: {
      id: 'poseidon',
      name: {
        zh: '波塞冬船舶',
        en: 'Poseidon Boats',
      },
      country: 'China',
      verified: null,
      products_count: 11,
      supplierSlug: 'poseidon',
    },
    updated_at: '2026-12-19T00:00:00Z',
    status: 'published',
  },
  {
    id: 'p05',
    slug: 'p05',
    category_id: 'equipment',
    subcategory_id: 'navigation',
    i18n: {
      zh: {
        title: 'N7 船用多功能导航显示器',
        description: '面向船艇驾驶台的多功能导航显示设备，支持航线、海图与船况信息集中显示。',
      },
      en: {
        title: 'N7 Multifunction Marine Display',
        description:
          'A multifunction bridge display that consolidates route, chart and vessel status information.',
      },
    },
    media: ['/images/products/p05.webp', '/images/categories/equipment-detail.webp'],
    parameters: {
      compatible: 'all',
      brand: 'NAVSEA',
      model: 'N7',
    },
    certifications: [
      {
        type: 'ABS',
        number: 'DEMO-ABS-0005',
      },
    ],
    compliance: {},
    supplier: {
      id: 's1',
      name: {
        zh: '海岚船艇制造有限公司',
        en: 'Hailan Boat Manufacturing',
      },
      country: 'China',
      verified: true,
      products_count: 36,
      supplierSlug: 'hailan-boat',
    },
    updated_at: '2026-10-04T08:00:00Z',
    status: 'published',
    trade: {
      moq: 10,
      unit: 'set',
      lead_time: 38,
      incoterms: ['FOB', 'CIF', 'EXW'],
      price_min: 680,
      price_max: 782,
      currency: 'USD',
    },
  },
  {
    id: 'p06',
    slug: 'p06',
    category_id: 'equipment',
    subcategory_id: 'engine',
    i18n: {
      zh: {
        title: 'M280 船用柴油动力系统',
        description: '面向中小型船艇的柴油动力系统，配套提供安装接口与出口技术支持。',
      },
      en: {
        title: 'M280 Marine Diesel Engine',
        description:
          'A diesel propulsion system for small and mid-size boats, supplied with installation interfaces and export technical support.',
      },
    },
    media: ['/images/products/p06.webp', '/images/categories/equipment-detail.webp'],
    parameters: {
      compatible: 'commercial',
      brand: 'OCEANPOWER',
      model: 'M280',
    },
    certifications: [
      {
        type: 'DNV',
        number: 'DEMO-DNV-0006',
      },
    ],
    compliance: {},
    supplier: {
      id: 's2',
      name: {
        zh: '远航船艇装备有限公司',
        en: 'Voyager Boat Equipment',
      },
      country: 'China',
      verified: true,
      products_count: 39,
      supplierSlug: 'voyager-equipment',
    },
    updated_at: '2026-10-03T08:00:00Z',
    status: 'published',
    trade: {
      moq: 10,
      unit: 'set',
      lead_time: 40,
      incoterms: ['FOB', 'CIF', 'EXW'],
      price_min: 12500,
      price_max: 14375,
      currency: 'USD',
    },
  },
  {
    id: 'p07',
    slug: 'p07',
    category_id: 'equipment',
    subcategory_id: 'deck',
    i18n: {
      zh: {
        title: 'W1500 不锈钢电动锚机',
        description: '1500W 不锈钢电动锚机，适用于游艇与钓鱼艇甲板，可提供不同链轮和电压配置。',
      },
      en: {
        title: 'W1500 Stainless Electric Windlass',
        description:
          'A 1500 W stainless electric windlass for yacht and fishing-boat decks, available with different chainwheel and voltage configurations.',
      },
    },
    media: ['/images/products/p07.webp', '/images/categories/equipment-detail.webp'],
    parameters: {
      compatible: 'yacht',
      brand: 'SEADECK',
      model: 'W1500',
    },
    certifications: [
      {
        type: 'CCS',
        number: 'DEMO-CCS-0007',
      },
    ],
    compliance: {},
    supplier: {
      id: 's3',
      name: {
        zh: '蓝湾船艇技术有限公司',
        en: 'Bluebay Boat Technology',
      },
      country: 'China',
      verified: true,
      products_count: 42,
      supplierSlug: 'bluebay-technology',
    },
    updated_at: '2026-10-02T08:00:00Z',
    status: 'published',
    trade: {
      moq: 10,
      unit: 'set',
      lead_time: 42,
      incoterms: ['FOB', 'CIF', 'EXW'],
      price_min: 850,
      price_max: 977,
      currency: 'USD',
    },
  },
  {
    id: 'p08',
    slug: 'p08',
    category_id: 'equipment',
    subcategory_id: 'navigation',
    i18n: {
      zh: {
        title: 'AIS-B 船舶自动识别终端',
        description: 'Class B AIS 船舶识别终端，用于船位与航行状态广播，适合休闲和中小型商用船艇。',
      },
      en: {
        title: 'AIS-B Marine Transponder',
        description:
          'A Class B AIS transponder for broadcasting vessel position and navigation status, suited to recreational and small commercial craft.',
      },
    },
    media: ['/images/products/p08.webp', '/images/categories/equipment-detail.webp'],
    parameters: {
      compatible: 'all',
      brand: 'NAVSEA',
      model: 'AIS-B',
    },
    certifications: [
      {
        type: 'ABS',
        number: 'DEMO-ABS-0008',
      },
    ],
    compliance: {},
    supplier: {
      id: 's4',
      name: {
        zh: '海固船艇服务有限公司',
        en: 'SeaGuard Boat Services',
      },
      country: 'China',
      verified: true,
      products_count: 45,
      supplierSlug: 'seaguard-services',
    },
    updated_at: '2026-10-08T08:00:00Z',
    status: 'published',
    trade: {
      moq: 10,
      unit: 'set',
      lead_time: 44,
      incoterms: ['FOB', 'CIF', 'EXW'],
      price_min: 420,
      price_max: 483,
      currency: 'USD',
    },
  },
  {
    id: 'p09',
    slug: 'p09',
    category_id: 'coatings',
    subcategory_id: 'antifouling',
    i18n: {
      zh: {
        title: '蓝盾低 VOC 无锡防污涂料',
        description:
          '低 VOC 无锡防污体系，适用于玻璃钢和金属船体，提供目标市场所需的安全与运输资料。',
      },
      en: {
        title: 'BlueShield Low-VOC Tin-Free Antifouling',
        description:
          'A low-VOC, tin-free antifouling system for FRP and metal hulls, supported by the safety and transport documents required for the destination market.',
      },
    },
    media: ['/images/products/p09.webp', '/images/categories/coatings-detail.webp'],
    parameters: {},
    certifications: [
      {
        type: 'DNV',
        number: 'DEMO-DNV-0009',
      },
    ],
    compliance: {
      afs: 'compliant',
      voc: 'low',
      msds: '/files/msds-sample.txt',
      un_number: 'UN 1263',
      hazard_class: '3',
      transport: 'IMDG / Sea freight only',
    },
    supplier: {
      id: 's1',
      name: {
        zh: '海岚船艇制造有限公司',
        en: 'Hailan Boat Manufacturing',
      },
      country: 'China',
      verified: true,
      products_count: 48,
      supplierSlug: 'hailan-boat',
    },
    updated_at: '2026-10-07T08:00:00Z',
    status: 'published',
    trade: {
      moq: 10,
      unit: 'kg',
      lead_time: 46,
      incoterms: ['FOB', 'CIF', 'EXW'],
      price_min: 28,
      price_max: 32,
      currency: 'USD',
    },
  },
  {
    id: 'p10',
    slug: 'p10',
    category_id: 'coatings',
    subcategory_id: 'primer',
    i18n: {
      zh: {
        title: '海固环氧防腐底漆',
        description: '双组分环氧防腐底漆，适用于船体、甲板与金属结构的底层防护。',
      },
      en: {
        title: 'SeaGuard Epoxy Marine Primer',
        description:
          'A two-component epoxy primer for corrosion protection of hulls, decks and metal structures.',
      },
    },
    media: ['/images/products/p10.webp', '/images/categories/coatings-detail.webp'],
    parameters: {},
    certifications: [
      {
        type: 'CCS',
        number: 'DEMO-CCS-0010',
      },
    ],
    compliance: {
      afs: 'compliant',
      voc: 'low',
      msds: '/files/msds-sample.txt',
      un_number: 'UN 1263',
      hazard_class: '3',
      transport: 'IMDG / Sea freight only',
    },
    supplier: {
      id: 's2',
      name: {
        zh: '远航船艇装备有限公司',
        en: 'Voyager Boat Equipment',
      },
      country: 'China',
      verified: true,
      products_count: 51,
      supplierSlug: 'voyager-equipment',
    },
    updated_at: '2026-10-06T08:00:00Z',
    status: 'published',
    trade: {
      moq: 10,
      unit: 'kg',
      lead_time: 48,
      incoterms: ['FOB', 'CIF', 'EXW'],
      price_min: 18,
      price_max: 21,
      currency: 'USD',
    },
  },
  {
    id: 'p11',
    slug: 'p11',
    category_id: 'coatings',
    subcategory_id: 'care',
    i18n: {
      zh: {
        title: '船艇甲板清洁养护剂',
        description: '用于玻璃钢、金属和复合甲板表面的日常清洁与养护，适合游艇和钓鱼艇使用。',
      },
      en: {
        title: 'Yacht Deck Care Cleaner',
        description:
          'A routine cleaner and protectant for FRP, metal and composite decks on yachts and fishing boats.',
      },
    },
    media: ['/images/products/p11.webp', '/images/categories/coatings-detail.webp'],
    parameters: {},
    certifications: [
      {
        type: 'ABS',
        number: 'DEMO-ABS-0011',
      },
    ],
    compliance: {
      afs: 'compliant',
      voc: 'low',
      msds: '/files/msds-sample.txt',
      un_number: 'UN 1263',
      hazard_class: '3',
      transport: 'IMDG / Sea freight only',
    },
    supplier: {
      id: 's3',
      name: {
        zh: '蓝湾船艇技术有限公司',
        en: 'Bluebay Boat Technology',
      },
      country: 'China',
      verified: true,
      products_count: 54,
      supplierSlug: 'bluebay-technology',
    },
    updated_at: '2026-10-05T08:00:00Z',
    status: 'published',
    trade: {
      moq: 10,
      unit: 'kg',
      lead_time: 50,
      incoterms: ['FOB', 'CIF', 'EXW'],
      price_min: 12,
      price_max: 14,
      currency: 'USD',
    },
  },
  {
    id: 'p12',
    slug: 'p12',
    category_id: 'coatings',
    subcategory_id: 'antifouling',
    i18n: {
      zh: {
        title: '防污涂料样例（资料待完善）',
        description:
          '用于展示防污涂料详情的待完善样例，安全与运输资料尚未齐全，交易前需向供应商核实。',
      },
      en: {
        title: 'Antifouling Sample (Documents Pending)',
        description:
          'A sample listing with incomplete safety and transport documentation. Confirm all documents with the supplier before purchase.',
      },
    },
    media: ['/images/products/p12.webp', '/images/categories/coatings-detail.webp'],
    parameters: {},
    certifications: [
      {
        type: 'DNV',
        number: 'DEMO-DNV-0012',
      },
    ],
    compliance: {
      afs: 'pending',
      voc: 'standard',
    },
    supplier: {
      id: 's4',
      name: {
        zh: '海固船艇服务有限公司',
        en: 'SeaGuard Boat Services',
      },
      country: 'China',
      verified: true,
      products_count: 57,
      supplierSlug: 'seaguard-services',
    },
    updated_at: '2026-10-04T08:00:00Z',
    status: 'published',
    trade: {
      moq: 10,
      unit: 'kg',
      lead_time: 52,
      incoterms: ['FOB', 'CIF', 'EXW'],
      price_min: 22,
      price_max: 25,
      currency: 'USD',
    },
  },
  {
    id: 'p13',
    slug: 'p13',
    category_id: 'services',
    subcategory_id: 'consultation',
    i18n: {
      zh: {
        title: '船艇选型与配置咨询',
        description: '根据用途、航线、载员和目标市场，协助确认船型、动力、甲板布局与设备配置。',
      },
      en: {
        title: 'Boat Specification & Configuration Advisory',
        description:
          'Support in defining boat type, propulsion, deck layout and equipment for the intended use, route, capacity and destination market.',
      },
    },
    media: ['/images/products/p13.webp', '/images/categories/services-detail.webp'],
    parameters: {
      service_type: 'consultation',
      region: 'asia',
      content: {
        zh: '船型匹配、动力与设备配置建议',
        en: 'Boat selection with propulsion and equipment recommendations',
      },
    },
    certifications: [
      {
        type: 'CCS',
        number: 'DEMO-CCS-0013',
      },
    ],
    compliance: {},
    supplier: {
      id: 's1',
      name: {
        zh: '海岚船艇制造有限公司',
        en: 'Hailan Boat Manufacturing',
      },
      country: 'China',
      verified: true,
      products_count: 60,
      supplierSlug: 'hailan-boat',
    },
    updated_at: '2026-10-03T08:00:00Z',
    status: 'published',
    trade: {
      moq: 1,
      unit: 'set',
      lead_time: 54,
      incoterms: ['FOB', 'CIF', 'EXW'],
      price_min: 1800,
      price_max: 2070,
      currency: 'USD',
    },
  },
  {
    id: 'p14',
    slug: 'p14',
    category_id: 'services',
    subcategory_id: 'delivery',
    i18n: {
      zh: {
        title: '整船出口运输与清关',
        description: '提供整船吊装、海运、目的港清关及交付协调，覆盖游艇、钓鱼艇和摩托艇出口项目。',
      },
      en: {
        title: 'Boat Export Shipping & Customs',
        description:
          'Lifting, sea freight, destination customs clearance and delivery coordination for yacht, fishing-boat and motorboat exports.',
      },
    },
    media: ['/images/products/p14.webp', '/images/categories/services-detail.webp'],
    parameters: {
      service_type: 'delivery',
      region: 'global',
      content: {
        zh: '整船吊装、海运与目的港交付协调',
        en: 'Boat lifting, sea freight and destination delivery coordination',
      },
    },
    certifications: [
      {
        type: 'ABS',
        number: 'DEMO-ABS-0014',
      },
    ],
    compliance: {},
    supplier: {
      id: 's2',
      name: {
        zh: '远航船艇装备有限公司',
        en: 'Voyager Boat Equipment',
      },
      country: 'China',
      verified: true,
      products_count: 63,
      supplierSlug: 'voyager-equipment',
    },
    updated_at: '2026-10-02T08:00:00Z',
    status: 'published',
    trade: {
      moq: 1,
      unit: 'set',
      lead_time: 56,
      incoterms: ['FOB', 'CIF', 'EXW'],
      price_min: 2500,
      price_max: 2875,
      currency: 'USD',
    },
  },
  {
    id: 'p15',
    slug: 'p15',
    category_id: 'services',
    subcategory_id: 'delivery',
    i18n: {
      zh: {
        title: '交付前检验与试航',
        description: '交付前检查船体、动力与设备状态，并配合安排试航、验收和出口资料交接。',
      },
      en: {
        title: 'Pre-delivery Inspection & Sea Trial',
        description:
          'Pre-delivery checks of hull, propulsion and equipment, coordinated with sea trials, acceptance and export documentation.',
      },
    },
    media: ['/images/products/p15.webp', '/images/categories/services-detail.webp'],
    parameters: {
      service_type: 'delivery',
      region: 'global',
      content: {
        zh: '船体、动力与设备检查，及试航验收协调',
        en: 'Hull, propulsion and equipment checks, with trial and acceptance coordination',
      },
    },
    certifications: [
      {
        type: 'DNV',
        number: 'DEMO-DNV-0015',
      },
    ],
    compliance: {},
    supplier: {
      id: 's3',
      name: {
        zh: '蓝湾船艇技术有限公司',
        en: 'Bluebay Boat Technology',
      },
      country: 'China',
      verified: true,
      products_count: 66,
      supplierSlug: 'bluebay-technology',
    },
    updated_at: '2026-10-08T08:00:00Z',
    status: 'published',
    trade: {
      moq: 1,
      unit: 'set',
      lead_time: 58,
      incoterms: ['FOB', 'CIF', 'EXW'],
      price_min: 3500,
      price_max: 4025,
      currency: 'USD',
    },
  },
  {
    id: 'p16',
    slug: 'p16',
    category_id: 'services',
    subcategory_id: 'afterSales',
    i18n: {
      zh: {
        title: '欧洲售后与备件支持',
        description:
          '面向欧洲市场的交付后技术支持、备件供应与维修协调，服务游艇、钓鱼艇和摩托艇项目。',
      },
      en: {
        title: 'European After-Sales & Parts Support',
        description:
          'Post-delivery technical support, parts supply and repair coordination for yachts, fishing boats and motorboats in Europe.',
      },
    },
    media: ['/images/products/p16.webp', '/images/categories/services-detail.webp'],
    parameters: {
      service_type: 'afterSales',
      region: 'europe',
      content: {
        zh: '交付后技术支持、备件供应与维修协调',
        en: 'Post-delivery technical support, parts supply and repair coordination',
      },
    },
    certifications: [
      {
        type: 'CCS',
        number: 'DEMO-CCS-0016',
      },
    ],
    compliance: {},
    supplier: {
      id: 's4',
      name: {
        zh: '海固船艇服务有限公司',
        en: 'SeaGuard Boat Services',
      },
      country: 'China',
      verified: true,
      products_count: 69,
      supplierSlug: 'seaguard-services',
    },
    updated_at: '2026-10-07T08:00:00Z',
    status: 'published',
    trade: {
      moq: 1,
      unit: 'set',
      lead_time: 60,
      incoterms: ['FOB', 'CIF', 'EXW'],
      price_min: 2200,
      price_max: 2530,
      currency: 'USD',
    },
  },
]

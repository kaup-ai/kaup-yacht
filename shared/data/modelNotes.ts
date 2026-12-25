// Editorial copy is separate from the supplier import. Preserve each configuration,
// its units and any qualifiers. Review when the source snapshot changes.
import type { Boat, LocalizedText } from '../types/catalog.ts'
const pair = (en: string, zh: string): LocalizedText => ({ en, zh })
const introductions: Record<string, LocalizedText> = {
  'ow-s60': pair(
    'The 18.29 m S60 power catamaran has an 8.38 m beam and a listed draft of 0.85 m. The brochure shows three or four guest cabins, with separate crew accommodation.',
    'S60 动力双体艇总长 18.29 米，宽 8.38 米，资料吃水 0.85 米。手册列出三间或四间客舱两种方案，船员住舱另计。',
  ),
  'ow-x62': pair(
    'The X62 measures 19.11 m overall and 15.22 m at the waterline. A beam of 5.2 m frames four cabins plus a crew cabin. The two engine packages have different top speeds.',
    'X62 总长 19.11 米，水线长 15.22 米，船宽 5.2 米。手册列出四间客舱及一间船员舱，两种动力方案的最高航速不同。',
  ),
  'ow-53': pair(
    'The 16.25 m Oceanwalker 53 combines a 4.7 m beam and a three-cabin layout. The source lists twin 440 hp Volvo Penta engines and 2,200 L of fuel capacity.',
    'Oceanwalker 53 总长 16.25 米，船宽 4.7 米，布置三间客舱。资料列出两台 440 hp 沃尔沃遍达发动机和 2,200 升燃油舱。',
  ),
  'haifa-w230': pair(
    'The 7.1 m W230 pairs a 4.8 kW diesel outboard with a narrow 1.97 m beam. Its sheet lists two people on board, 0.28 m draft and 1.60 t displacement.',
    'W230 总长 7.1 米，船宽 1.97 米，配 4.8 kW 柴油挂机。画册列出载员 2 人、吃水 0.28 米、排水量 1.60 吨。',
  ),
  'haifa-w300': pair(
    'A 147 kW gasoline outboard sets the 9.04 m W300 apart from the smaller W230. The sheet shows four people on board, a 2.33 m beam and 0.35 m draft.',
    'W300 总长 9.04 米，配 147 kW 汽油挂机。与较小的 W230 相比，这款载员为 4 人，船宽 2.33 米，吃水 0.35 米。',
  ),
  'haifa-w340a': pair(
    'The W340A has a 10.55 m hull length and a waterline length of 8.72 m. The diesel outboard is listed at 9.6 kW. The sheet specifies two people despite the extra length over the W230.',
    'W340A 总长 10.55 米，水线长 8.72 米，配 9.6 kW 柴油挂机。虽然艇长超过 W230，画册中两款的载员均为 2 人。',
  ),
  'haifa-w370': pair(
    'The 11.18 m W370 has a 3 m beam, four-person capacity and a 22.1 kW gasoline outboard. Its 8.72 m waterline matches the W340A, although their overall dimensions differ.',
    'W370 总长 11.18 米，船宽 3 米，载员 4 人，配 22.1 kW 汽油挂机。它与 W340A 的水线长均为 8.72 米，两者总长和船宽不同。',
  ),
  'haifa-w420b': pair(
    'A 29.4 kW gasoline outboard and a four-person layout distinguish this W420B from both diesel W420E configurations. All three list the same overall dimensions of 12.86 × 3.27 m.',
    'W420B 与两种 W420E 的总长和船宽同为 12.86 × 3.27 米。W420B 采用 29.4 kW 汽油挂机，载员 4 人，另两款均采用柴油动力。',
  ),
  'haifa-w420e-io': pair(
    'This W420E uses a 16 kW diesel sterndrive. The brochure lists 11.25 m at the waterline, 0.40 m draft and 7.4 t displacement on a 12.86 m boat for five people.',
    '这款 W420E 采用 16 kW 柴油舷内外机，总长 12.86 米，载员 5 人。手册记录的水线长为 11.25 米，吃水 0.40 米，排水量 7.4 吨。',
  ),
  'haifa-w420e-ob': pair(
    'The outboard W420E keeps the 12.86 m length and 16 kW diesel rating of the sterndrive version. The figures change to an 11.31 m waterline, 0.45 m draft and 8.6 t displacement.',
    'W420E 柴油挂机版与舷内外机版同为 12.86 米、16 kW。挂机版的水线长为 11.31 米，吃水 0.45 米，排水量 8.6 吨。',
  ),
  'haifa-w450d': pair(
    'The W450D uses a 20 kW diesel shaft drive. At 13.8 m overall, the five-person boat has a 3.6 m beam and a stated draft of 0.52 m.',
    'W450D 采用 20 kW 柴油底轴推进。该艇总长 13.8 米，船宽 3.6 米，画册列出载员 5 人、吃水 0.52 米。',
  ),
  'haifa-dz1600-45': pair(
    'The 45 kW DZ1600 lists a 13.96 m waterline, 0.63 m draft and 20.1 t displacement. This is the six-person configuration of the 16 × 4 m fishing vessel.',
    '这款 45 kW 的 DZ1600 总长 16 米，宽 4 米，核对时请认准 6 人版。其水线长 13.96 米，吃水 0.63 米，排水量 20.1 吨。',
  ),
  'haifa-dz1600-405': pair(
    'The nine-person DZ1600 lists 405 kW of main engine power and a 17 kn design speed. Its 14.21 m waterline and 25.5 t displacement distinguish it from the 45 kW configuration.',
    '9 人版 DZ1600 列出的主机功率为 405 kW，设计航速 17 节。其水线长 14.21 米，排水量 25.5 吨，这两项与 45 kW 配置不同。',
  ),
  'haifa-dz2100': pair(
    'The DZ2100 is a 21 m fishing vessel with a 5.10 m beam and a listed complement of seven. The sheet pairs 118 kW of engine power with an 18.42 m waterline.',
    'DZ2100 渔船总长 21 米，宽 5.10 米，载员 7 人。资料列出主机功率 118 kW，水线长 18.42 米。',
  ),
  'haifa-dz2400': pair(
    'The DZ2400 measures 23.98 × 5.24 m. The sheet lists 76 kW, eight people on board and 37.96 t displacement. Its listed draft of 0.78 m is lower than the shorter DZ2100’s figure.',
    'DZ2400 总长 23.98 米，船宽 5.24 米。画册列出主机功率 76 kW、载员 8 人和 37.96 吨排水量。它虽然较 DZ2100 长，资料吃水 0.78 米却更浅。',
  ),
}
export const questions: Record<string, LocalizedText> = {
  'ow-s60': pair(
    'Which engines, tank sizes and load apply to the 16 kn and 20 kn maximum speeds? Please match the accommodation plan to the proposed operating category.',
    '16 节与 20 节最高航速分别对应哪些发动机、油舱和载荷？请将住舱图与拟用设计类别逐一对应。',
  ),
  'ow-s90': pair(
    'Please separate usable battery capacity, speed and endurance by operating mode. Which load and generator use apply to each figure?',
    '请按运行模式列出电池可用容量、航速和续航时间，注明各组数据的载重与发电机使用状态。',
  ),
  'ow-53': pair(
    'Please provide a general arrangement drawing for the 53, a dated speed trial and the number of berths in the three cabins.',
    '请提供 53 的总布置图、有日期的试航记录和三间客舱分别可用的床位数。',
  ),
  'ow-x62': pair(
    'Please compare fuel burn and range at the same cruising speed for the standard and optional drives, including reserve fuel and loading.',
    '请按同一巡航速度对比标准与升级动力的油耗、航程，注明燃油余量和装载状态。',
  ),
  'xigang-115': pair(
    'How many of the 12 people on board can sleep overnight? Please mark guest and crew berths separately and include the loaded draft for the proposed fuel level.',
    '12 名在船人员中有多少人可以留宿？请在图上分别标出客用和船员床位，并提供拟装燃油量下的满载吃水。',
  ),
  'grandsea-hd-2400': pair(
    'Please mark passenger seats, crew stations, aisles and boarding points on the same plan. Which layout and load were used for the stated draft?',
    '请在同一张图上标明客座、船员位置、过道和登船点。资料吃水对应哪种布局和载荷？',
  ),
  'grandsea-hd-190a': pair(
    'How was the 400 nmi radius at 18 kn measured? Please identify usable fuel, reserve, time alongside and the transfer arrangement.',
    '18 节下的 400 海里航行半径按什么条件计算？请说明可用燃油、储备量、靠船时间和引航员转乘布置。',
  ),
  'grandsea-al-127p': pair(
    'Please identify the two groups in the 14+2 complement and supply the seating layout for the proposed engine package.',
    '请说明 14+2 各指哪些人员，并按拟选动力提供座位布置图。',
  ),
  'grandsea-al-210p': pair(
    'Please indicate the number of seats in this layout and the draft measurement point with the surface drives fitted.',
    '请标明本版座位数量，以及安装表面推进装置后吃水的测量位置。',
  ),
  'grandsea-hd-280p': pair(
    'Which watch and accommodation plan is included for the proposed complement? Please give the load and speed for the range figure.',
    '拟定人员规模对应哪种值班和住舱布置？请说明航程数据对应的载荷与航速。',
  ),
  'grandsea-al-1500w': pair(
    'How much payload remains after installation of the specified equipment? Please identify the maximum local deck load and the draft at that condition.',
    '安装指定设备后还剩多少可用载荷？请注明局部甲板承载限制和该工况下的吃水。',
  ),
  'grandsea-al-1800w': pair(
    'Please provide clear ramp width, ramp rating and the deck loading plan for the heaviest single unit. Can you share a photograph of a completed example?',
    '请提供跳板净宽、承载限制、最重单件的甲板装载图，以及同型完工船的照片。',
  ),
  'grandsea-hd-p1600': pair(
    'Please give the towing condition for the quoted equipment, plus the usable hold dimensions with cooling and insulation installed.',
    '请给出所报设备对应的拖带工况，以及安装制冷和保温层后的鱼舱净尺寸。',
  ),
  'grandsea-hd-p2230': pair(
    'How much of the 45 t storage allowance remains for catch after ice, packaging and any other loads are included?',
    '45 吨储鱼量包含哪些项目？计入冰、包装和其他载荷后可装多少渔获？',
  ),
  'grandsea-hd-p2600': pair(
    'Is 75 m³ gross or usable hold volume? Please specify the preservation system and share a completed vessel image alongside the renderings.',
    '75 立方米是总舱容还是净容积？请说明保鲜方式，并提供与效果图对应的完工船图片。',
  ),
  'grandsea-hd-f40b': pair(
    'Please quote both outboards with propellers and controls, and provide fuel use at cruise with the proposed passenger and gear load.',
    '请列明双挂机、螺旋桨及操控系统的供货范围，提供计划载员和钓具重量下的巡航油耗。',
  ),
  'grandsea-hd-f57': pair(
    'At what speed and engine load was the 200 nmi range obtained? Does the calculation include generator use and a fuel reserve?',
    '200 海里航程对应什么航速与主机负荷？计算时是否考虑发电机油耗和备用燃油？',
  ),
  'grandsea-hd-f77': pair(
    'Please provide a dimensioned cockpit plan, loaded draft, fuel capacity and a cruise test for the twin-engine package.',
    '请补充带尺寸的作业区平面图、满载吃水、油箱容量及双机巡航试验数据。',
  ),
  'haifa-qw320': pair(
    'Is this a conversion or a complete craft? Please confirm the compatible base model and year, included parts and the engine used for the speed figure.',
    '本次方案是改装套件还是整艇？请确认适配的基础艇型号、年份、供货清单和测速所用动力。',
  ),
  'haifa-qw620': pair(
    'Please match each 150, 200 and 300 hp option to its measured speed and range with four passengers, including canopy configuration.',
    '请按 150、200、300 马力版本分别给出搭载四名乘客时的实测航速和航程，并注明顶棚配置。',
  ),
  'haifa-w230': pair(
    'With two people aboard, how much weight is available for fuel, gear and catch? Please specify the load used for the 4 kn design figure.',
    '两人上船后，油料、渔具和渔获各能装多少？请说明 4 节设计航速采用的载荷。',
  ),
  'haifa-w300': pair(
    'Which outboard and propeller were used for the 33 kn figure? Please also give a cruising point with four people aboard and fuel use per hour.',
    '33 节数据对应哪台挂机和螺旋桨？请提供四人上船后的巡航工况及每小时油耗。',
  ),
  'haifa-w340a': pair(
    'Please show the two working positions and the space available for gear on a scaled plan, with an example load and endurance.',
    '请在比例图上标出双人作业位置和渔具可用空间，并给出一组装载示例及对应续航。',
  ),
  'haifa-w370': pair(
    'Please confirm usable deck space aft of the helm and fuel consumption at the proposed working speed with four people on board.',
    '请确认驾驶位后方的可用甲板空间，以及四人上船后在目标作业航速下的油耗。',
  ),
  'haifa-w420b': pair(
    'Compared with the W420E, how does this gasoline installation change the working deck, usable payload and routine service access?',
    '与 W420E 相比，汽油挂机方案对作业甲板、有效载荷和日常检修空间有什么影响？',
  ),
  'haifa-w420e-io': pair(
    'Please mark the engine bay and service clearances on the sterndrive drawing. Does the 0.40 m draft include the drive in operating position?',
    '请在舷内外机图上标明机舱及检修空间。0.40 米吃水是否包含处于工作位置的驱动装置？',
  ),
  'haifa-w420e-ob': pair(
    'Please provide the outboard mounting drawing and the load basis for 8.6 t displacement. Which items differ from the sterndrive quote?',
    '请提供挂机安装图和 8.6 吨排水量的载况说明，并列出与舷内外机版报价的差异项。',
  ),
  'haifa-w450d': pair(
    'Please mark the lowest point of the shaft and propeller installation, plus access for seal inspection and the usable hold size.',
    '请在图上标出轴系及螺旋桨的最低点、轴封检修位置和鱼舱可用尺寸。',
  ),
  'haifa-dz1600-45': pair(
    'Please provide a six-person drawing for the 45 kW version and state how much fuel and catch were included in the 6 kn design condition.',
    '请提供 45 kW 六人版布置图，并说明 6 节设计工况计入多少燃油和渔获。',
  ),
  'haifa-dz1600-405': pair(
    'Is 405 kW per engine or combined? Please provide the nine-person plan and test condition for the 17 kn figure, including fuel and gear.',
    '405 kW 是单机还是合计功率？请提供九人版布置图，以及 17 节数据对应的燃油、渔具和载荷条件。',
  ),
  'haifa-dz2100': pair(
    'Please state usable hold capacity, chilling method, propulsion arrangement and fuel consumption for the planned number of days at sea.',
    '请按计划出海天数说明净鱼舱容积、冷藏方式、推进布置和燃油消耗。',
  ),
  'haifa-dz2400': pair(
    'Please identify the load behind the 0.78 m draft and show how stores, catch and fuel change the working radius over a full trip.',
    '请说明 0.78 米吃水对应的载荷，并给出全航次中物资、渔获及油量对作业半径的影响。',
  ),
}
export function summaryOf(p: Boat, lang: string) {
  const l = lang === 'zh' ? 'zh' : 'en'
  return introductions[p.id]?.[l] || p.i18n[l].description.split('\n\n')[0] || p.i18n[l].title
}
export function paragraphsOf(p: Boat, lang: string) {
  return introductions[p.id]
    ? [summaryOf(p, lang)]
    : p.i18n[lang === 'zh' ? 'zh' : 'en'].description.split('\n\n').filter(Boolean)
}

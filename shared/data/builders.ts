import type { LocalizedText } from '../types/catalog.ts'
const text = (en: string, zh: string): LocalizedText => ({ en, zh })
export const builderNotes: Record<
  string,
  { range: LocalizedText; check: LocalizedText; ask: LocalizedText }
> = {
  oceanwalker: {
    range: text(
      'Oceanwalker’s S60 and S90 are power catamarans. The 53 and X62 are listed separately as motor yachts, with their own hull dimensions and accommodation plans.',
      'Oceanwalker 的 S60 和 S90 为动力双体艇。53 和 X62 按各自的船体尺寸与舱室布置单列为动力游艇。',
    ),
    check: text(
      'Start with the berth. The S60 and S90 differ by 3.22 m in beam. Compare available width, loaded draft and shore connections before comparing cabins. The X62 lists different top speeds by engine package.',
      '先核泊位。S60 与 S90 船宽相差 3.22 米，先对照净宽、满载吃水和岸电条件，再看舱室。X62 的最高航速还需按动力版本核对。',
    ),
    ask: text(
      'Include the number of overnight guests, crew, cruising speed and preferred propulsion. Ask for each option on its own line with a drawing revision.',
      '提供过夜客人及船员人数、巡航速度和推进偏好。请逐项列出选装内容，并标注相应图纸版本。',
    ),
  },
  grandsea: {
    range: text(
      'Grandsea’s range includes pilot boats, passenger boats, aluminum workboats, sportfishing boats and commercial fishing vessels. Hull construction, capacity and performance depend on the particular model.',
      '青岛丽海的资料涵盖引航艇、客船、铝合金工作船、游钓艇和商业渔船。不同型号采用的船体材料、定员和性能口径各有区别。',
    ),
    check: text(
      'A passenger layout and a cargo plan answer different questions. For the HD-2400, request a plan for the actual seat count. For the AL-1800W, identify the heaviest unit and ask for ramp and deck limits separately.',
      '客座布局与装载方案解决的是不同问题。看 HD-2400 先索取目标客位数的座位图，看 AL-1800W 则需按最重单件分别确认跳板和甲板承载限制。',
    ),
    ask: text(
      'Quote the full model code, intended operating waters, duty cycle and load. For a rendered example, request photographs of a completed vessel of the same type.',
      '请注明完整型号、使用水域、作业周期与载荷。如页面为效果图，建议索取同型完工船照片。',
    ),
  },
  xigang: {
    range: text(
      'Weihai Xigang Yacht’s 115 ft motor yacht is documented with exterior and interior views. The 35.37 m design has an 8 m beam and a stated capacity of 12 people on board.',
      '威海西港游艇的 115 英尺动力游艇资料包括船体外观与室内各空间。该艇总长 35.37 米，宽 8 米，资料载明在船人数为 12 人。',
    ),
    check: text(
      'Look at circulation between the helm, saloon, dining area and open deck. A cabin photograph alone does not establish the guest berth count. Request the accommodation plan and crew circulation routes.',
      '核对驾驶室、沙龙、餐区与露天甲板之间的动线。仅靠客舱照片无法判断过夜人数，建议索取住宿布置图和船员通道图。',
    ),
    ask: text(
      'Send the width and depth of the home berth, number of day guests and overnight guests separately, and the desired cruising range. Ask for speed and draft at the same displacement. The 22-knot figure is a design speed. For a typical trip, request the fuel consumption at cruising speed with guests, water and fuel on board.',
      '提供母港泊位净宽及水深、日间访客数、过夜客人数与期望航程。请船厂按同一排水量说明航速与吃水。资料中的 22 节为设计航速。核算常跑航线时，请列明人员、淡水和燃油载荷，再询问该载荷下的巡航油耗。',
    ),
  },
  haifa: {
    range: text(
      'Haifa’s fiberglass fishing boats include the W and DZ configurations. The Qingwei range covers the QW320 motorcycle-style watercraft and the QW620 car-style motorboat.',
      '大连海发的玻璃钢渔船包括 W 和 DZ 系列配置。擎威产品提供 QW320 水上重机和 QW620 汽车艇两种选型方向。',
    ),
    check: text(
      'A model code can describe multiple installations. Specify sterndrive or outboard for the W420E and 45 or 405 kW for the DZ1600. For the QW320, distinguish a complete craft from conversion of an existing one.',
      '同一型号可能有不同配置。W420E 要写明舷内外机或挂机，DZ1600 要注明 45 或 405 kW。QW320 还需区分整艇和已有摩托艇改装。',
    ),
    ask: text(
      'State passenger count, equipment weight and expected route. Ask for the exact engine and a performance sheet under the same load, plus a photo of the stern.',
      '注明载员、设备重量与预计航线。请厂家确认具体主机、同一载荷下的性能数据，并附船艉照片。',
    ),
  },
  poseidon: {
    range: text(
      'Poseidon presents eleven aluminum boat series for fishing, leisure, passenger transport and professional work. The series illustrate uses and layouts. Individual model data is available for separate confirmation.',
      '波塞冬资料涵盖休闲、渔业、客运与专业作业等 11 个铝合金船艇系列。系列页用于了解用途与布局，具体型号数据需单独核实。',
    ),
    check: text(
      'Start with the type of work and target length. Several sizes can share a series name, so ask the yard to identify the exact hull, machinery and deck plan represented by a photograph.',
      '先明确用途和目标船长。一个系列可能包含多个尺寸，请船厂在图片上标明对应的船体、动力与甲板布局。',
    ),
    ask: text(
      'Include a target length range, operating area and persons on board. Request a model-specific data sheet and dated arrangement drawing.',
      '请提供目标长度区间、使用水域及在船人数，并索取具体型号的参数表与带日期的总布置图。',
    ),
  },
}

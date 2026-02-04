
import { Step, StepInfo } from './types';

export const RICE_STEPS: StepInfo[] = [
  {
    id: Step.Sowing,
    title: "1. 播種",
    description: "將小種子撒入肥沃的泥土裡，等待發芽。",
    actionLabel: "撒下種子",
    emoji: "🌱",
    color: "bg-green-100"
  },
  {
    id: Step.Tilling,
    title: "2. 耕作與除蟲",
    description: "小稻苗長大啦！快幫忙抓住田裡那些愛吃葉子的小蟲子吧！",
    actionLabel: "捉住小蟲",
    emoji: "🐛",
    color: "bg-emerald-100"
  },
  {
    id: Step.Harvesting,
    title: "3. 收割",
    description: "稻穗變成金黃色了！讓我們把成熟的稻子割下來。",
    actionLabel: "開始收割",
    emoji: "🌾",
    color: "bg-yellow-100"
  },
  {
    id: Step.Threshing,
    title: "4. 打谷",
    description: "把稻穗上的稻殼與莖稈分開，收集稻穀。",
    actionLabel: "進行打谷",
    emoji: "🔨",
    color: "bg-amber-100"
  },
  {
    id: Step.Milling,
    title: "5. 碾米",
    description: "將稻穀的外殼剝掉，變成糙米。",
    actionLabel: "開始碾米",
    emoji: "⚙️",
    color: "bg-stone-200"
  },
  {
    id: Step.BranRemoval,
    title: "6. 去米糠",
    description: "去除深色的米糠層，米會變得越來越白哦。",
    actionLabel: "去除米糠",
    emoji: "✨",
    color: "bg-stone-100"
  },
  {
    id: Step.Polishing,
    title: "7. 拋光",
    description: "讓白米變得閃閃發亮，看起來更好吃！",
    actionLabel: "晶瑩拋光",
    emoji: "💎",
    color: "bg-blue-50"
  },
  {
    id: Step.Cooking,
    title: "8. 煮飯",
    description: "洗乾淨米，放進電鍋，煮出香噴噴的飯。",
    actionLabel: "開始煮飯",
    emoji: "🍚",
    color: "bg-orange-50"
  },
  {
    id: Step.Eating,
    title: "9. 食用",
    description: "辛苦勞動後收穫的米飯最香甜！開動囉！",
    actionLabel: "大口吃飯",
    emoji: "😋",
    color: "bg-rose-50"
  }
];

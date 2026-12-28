const FESTIVAL_COPY = {
  newYear: {
    name: "元旦", theme: "gold", message: "2027，路路和方方又一起迎来新的一年。",
    celebration: "新年快乐，路路和方方！", subtitle: "新一年的第一天，还是想和你一起过。",
    letterTitle: "2027 第一封信", letter: "新的一年，想和你多拍几张照片，多吃几顿好吃的，也把那些没说完的话慢慢说完。新年快乐，我爱你。",
    photoNotes: ["新的一年，继续把镜头留给你。", "趁有空，再一起出门走走。", "平常的一天，也值得拍下来。", "下一张照片，等我们一起拍。"],
  },
  spring: {
    name: "春节", theme: "gold", message: "新春快乐，愿我们平安，也常常见面。",
    celebration: "路路和方方，新春快乐！", subtitle: "愿新的一年有热饭，也有彼此。",
    letterTitle: "写给你的一封新春信", letter: "想和你一起吃好每一顿饭，过好每一个平平常常的日子。",
    photoNotes: ["过年好，见到你就好。", "一起吃饭，一起散步。", "把今年的热闹也拍下来。", "愿往后的年年都有你。"],
  },
  valentine: {
    name: "情人节", theme: "rose", message: "今天再认真说一遍，我喜欢你。",
    celebration: "情人节快乐。", subtitle: "特别的日子，留一点时间给对方。",
    letterTitle: "今天也喜欢你", letter: "我喜欢你说起小事的样子，也喜欢我们什么都不做、只待在一起的时候。",
    photoNotes: ["喜欢你笑起来的样子。", "想和你多走一段路。", "日常里的心动，每次都算。", "明天也想见你。"],
  },
  may20: {
    name: "520", theme: "rose", message: "520，今天也想当面说爱你。",
    celebration: "今天也爱你。", subtitle: "有些话说多少遍都愿意。",
    letterTitle: "给你的 520 小纸条", letter: "爱你。也谢谢你听我说那些琐碎的小事，记得我随口提起的每一样喜欢。",
    photoNotes: ["这一张，留给第一次心动。", "这一张，留给今天的想念。", "这一张，留给随口说的爱。", "下一张，等见面时拍。"],
  },
  qixi: {
    name: "七夕", theme: "night", message: "今夕有你，朝夕都是七夕。",
    celebration: "小檀永远都爱路路小皇帝", subtitle: "路路永远都是方方的小皇帝",
    letterTitle: "今天我们都来过这里", letter: "两个人在同一天打开了这个小家，鹊桥已经点亮。",
    photoNotes: ["遇见你，是故事的开始。", "每一次靠近，都值得珍藏。", "平凡的日常，也因为你闪闪发亮。", "往后的每一年，都一起过。"],
  },
  midAutumn: {
    name: "中秋", theme: "night", message: "今晚一起抬头看看月亮。",
    celebration: "中秋快乐。", subtitle: "月光很好，想和你一起看。",
    letterTitle: "寄给你的月光", letter: "能见面，就分一块月饼。隔得远，就拍一张今晚的月亮发给对方。",
    photoNotes: ["想和你一起看月亮。", "一起分一块喜欢的月饼。", "记下这一次团圆。", "下次月圆，也记得抬头。"],
  },
};

const FESTIVALS = [
  ["qixi-2026", "2026-08-19", "qixi"],
  ["new-year", "2027-01-01", "newYear"],
  ["spring-festival", "2027-02-06", "spring"],
  ["valentine", "2027-02-14", "valentine"],
  ["may-20", "2027-05-20", "may20"],
  ["qixi", "2027-08-08", "qixi"],
  ["mid-autumn", "2027-09-15", "midAutumn"],
].map(([id, date, copy]) => ({ id, date, ...FESTIVAL_COPY[copy] }));

const PERSONAL_DATES = {
  recorderBirthday: "方方生日",
  reviewerBirthday: "路路小皇帝生日",
  anniversary: "恋爱纪念日",
};

const DEFAULT_PERSONAL_DATES = {
  recorderBirthday: "12-10",
  reviewerBirthday: "07-10",
  anniversary: "2025-07-26",
};

function personalFestivals(dates, year) {
  return Object.entries(PERSONAL_DATES).flatMap(([key, name]) => {
    const saved = dates[key];
    if (typeof saved !== "string" || !/^(?:[0-9]{4}-)?[0-9]{2}-[0-9]{2}$/.test(saved)) return [];
    const date = year + "-" + saved.slice(-5);
    const parsed = new Date(date);
    if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) return [];
    return [{
      id: key + "-" + year, date, name, theme: "rose", message: "今天是" + name + "。",
      celebration: name, subtitle: "今天留一点时间，好好陪陪彼此。",
      letterTitle: name + "的一封信", letter: "谢谢你来到我的生活里。想和你一起，把下一个这样的日子也好好过完。",
      photoNotes: ["一张合照。", "又一次见面。", "想留住的日常。", "等我们再拍一张。"],
    }];
  });
}

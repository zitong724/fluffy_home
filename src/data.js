// 应用数据：后续所有档案、档位、动态都在这里改
// media 追加照片 {src}、图集区域 {box} 或视频 {video, poster}，地址指向对应宠物的真实文件。
export const PETS = [
  {
    id: 'orange', name: '橘子', sex: '♂', age: '2岁', type: 'cat',
    media: [{box: [488,646,160,100]}],
    shelter: '暖爪救助站', photo: '/assets/pet-orange.png',
    desc: '喜欢晒太阳，也喜欢蹭你的手。',
    health: ['已绝育', '疫苗齐全'],
    updates: [
      { date: '今天 14:30', text: '今天第一次主动靠近志愿者啦！' },
      { date: '昨天 10:12', text: '早饭吃得干干净净，体重 4.2kg，状态很好。' }
    ]
  },
  {
    id: 'white', name: '奶糖', sex: '♂', age: '3岁', type: 'dog',
    media: [{box: [922,374,173,171]}],
    shelter: '阳光流浪动物救助站', photo: '/assets/pet-white.png',
    desc: '爱笑的小甜心，见到人就摇尾巴。',
    health: ['已绝育', '疫苗齐全'],
    updates: [
      { date: '今天 14:30', text: '今天学会握手啦！' },
      { date: '昨天 09:40', text: '在院子里跑了两圈，回来喝了好多水。' }
    ]
  },
  {
    id: 'black', name: '小黑', sex: '♂', age: '6个月', type: 'cat',
    media: [{box: [922,678,177,79]}, {box: [1111,678,179,79]}],
    shelter: '暖爪救助站', photo: '/assets/pet-black.png',
    desc: '有点慢热，熟了之后爱趴在腿上打呼噜。',
    health: ['已驱虫', '待绝育'],
    updates: [
      { date: '昨天 18:20', text: '小黑今天也超有活力！在院子里玩得好开心～' }
    ]
  },
  {
    id: 'golden', name: '豆豆', sex: '♂', age: '4岁', type: 'dog',
    shelter: '绿野宠物救助中心', photo: '/assets/pet-golden.png',
    desc: '温顺的大男孩，最喜欢户外和球球。',
    health: ['已绝育', '疫苗齐全'],
    updates: [
      { date: '前天 16:00', text: '豆豆和志愿者玩接球，一口气接了十次！' }
    ]
  }
];

export const TIERS = [
  {
    id: 'low', name: '一起合养', price: 30,
    desc: '与多人共同供养一只毛孩，分担口粮与照护',
    perks: ['电子档案', '状态更新', '影像同步'], gift: false
  },
  {
    id: 'mid', name: '小队合养', price: 68,
    desc: '2–3 人小队共养，更频繁的专属照片与月报',
    perks: ['专属照片', '月度报告', '命名权'], gift: false
  },
  {
    id: 'high', name: '独自抚养', price: 168,
    desc: '独自供养一只毛孩，获赠专属毛绒桌宠',
    perks: ['独立抚养', '专属桌宠', '每日互动', '优先推送'], gift: true
  }
];

export const USER = { name: '小满', days: 68, shelter: '暖爪救助站' };

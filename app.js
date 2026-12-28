(() => {
  'use strict';

  // --- 安全本地存储 ---
  const mem = Object.create(null);
  function safeGet(k) {
    try {
      const v = window.localStorage.getItem(k);
      return v !== null ? v : (k in mem ? mem[k] : null);
    } catch {
      return k in mem ? mem[k] : null;
    }
  }
  function safeSet(k, v) {
    mem[k] = String(v);
    try { window.localStorage.setItem(k, String(v)); } catch {}
  }

  // --- 模块 1：2026 最新版全区饲料与兑换配方库（共 41 种）---
  const FEEDS = [
    // 2025-2026 新版本 / 异界 / 星域 / 深海 / 地火深渊
    {
      id: 'yushe_pet', name: '羽蛇神（战宠）', cat: 'newver', catName: '苍羽神祇新版', packs: 1, range: '太阳祭典副本兑换',
      mats: [
        { name: '远古花苞 ×50', raw: '远古花苞', perPack: 50 },
        { name: '羽蛇图腾 ×1', raw: '羽蛇图腾', perPack: 1 },
      ],
    },
    {
      id: 'yushe_mount', name: '羽蛇神（坐骑）', cat: 'newver', catName: '苍羽神祇新版', packs: 1, range: '羽蛇鳞匣/副本解锁',
      mats: [
        { name: '羽蛇之鳞 ×50', raw: '羽蛇之鳞', perPack: 50 },
        { name: '羽蛇图腾 ×1', raw: '羽蛇图腾', perPack: 1 },
      ],
    },
    {
      id: 'starray', name: '星月鳐', cat: 'newver', catName: '星域飞行坐骑', packs: 60, range: '约60包',
      mats: [
        { name: '往昔酿', raw: '往昔酿', perPack: 1 },
        { name: '天空果实', raw: '天空果实', perPack: 1 },
        { name: '星晶花', raw: '星晶花', perPack: 1 },
      ],
    },
    {
      id: 'stardust', name: '星尘蝶', cat: 'newver', catName: '星域宠物', packs: 30, range: '星域配方',
      mats: [
        { name: '漂浮种子', raw: '漂浮种子', perPack: 1 },
        { name: '离界树脂', raw: '离界树脂', perPack: 1 },
        { name: '地脉叶', raw: '地脉叶', perPack: 1 },
      ],
    },
    {
      id: 'sleepshark', name: '沉眠凶鲨', cat: 'newver', catName: '沉眠之海坐骑', packs: 111, range: '保底111包',
      mats: [
        { name: '罕见肉', raw: '罕见肉', perPack: 1 },
        { name: '梦幻水母', raw: '梦幻水母', perPack: 1 },
        { name: '水晶睡莲', raw: '水晶睡莲', perPack: 1 },
      ],
    },
    {
      id: 'liaohailong', name: '疗海龙', cat: 'newver', catName: '沉眠之海战宠', packs: 20, range: '保底20包',
      mats: [
        { name: '碎珍珠饲料包', raw: '碎珍珠', perPack: 5 },
        { name: '迷离虾', raw: '迷离虾', perPack: 1 },
        { name: '水芦果饲料包', raw: '水芦果', perPack: 5 },
      ],
    },
    {
      id: 'yuhailong', name: '愈海龙', cat: 'newver', catName: '沉眠之海战宠', packs: 25, range: '保底25包',
      mats: [
        { name: '碎珍珠饲料包', raw: '碎珍珠', perPack: 5 },
        { name: '迷离虾王', raw: '迷离虾王', perPack: 1 },
        { name: '水芦果饲料包', raw: '水芦果', perPack: 5 },
      ],
    },
    {
      id: 'scaleturtle', name: '鳞甲海龟', cat: 'newver', catName: '沉眠之海', packs: 13, range: '保底13包',
      mats: [
        { name: '银色海带', raw: '银色海带', perPack: 1 },
        { name: '水芦果饲料包', raw: '水芦果', perPack: 5 },
        { name: '小海星', raw: '小海星', perPack: 1 },
      ],
    },
    {
      id: 'spiketurtle', name: '棘甲海龟', cat: 'newver', catName: '沉眠之海', packs: 18, range: '保底18包',
      mats: [
        { name: '银色海带', raw: '银色海带', perPack: 1 },
        { name: '水芦果饲料包', raw: '水芦果', perPack: 5 },
        { name: '大海星', raw: '大海星', perPack: 1 },
      ],
    },
    {
      id: 'minge', name: '冥厄兽', cat: 'newver', catName: '地火深渊', packs: 30, range: '保底30包',
      mats: [
        { name: '班彩螺', raw: '班彩螺', perPack: 1 },
        { name: '矿源虫腿', raw: '矿源虫腿', perPack: 1 },
        { name: '稀有肉', raw: '稀有肉', perPack: 1 },
      ],
    },
    {
      id: 'zaiminge', name: '灾冥厄兽', cat: 'newver', catName: '地火深渊', packs: 35, range: '保底35包',
      mats: [
        { name: '班彩螺', raw: '班彩螺', perPack: 1 },
        { name: '矿源虫腿', raw: '矿源虫腿', perPack: 1 },
        { name: '罕见肉', raw: '罕见肉', perPack: 1 },
      ],
    },
    {
      id: 'yanyan', name: '焰岩犬', cat: 'newver', catName: '地火深渊', packs: 30, range: '保底30包',
      mats: [
        { name: '奇异菇', raw: '奇异菇', perPack: 1 },
        { name: '矿源虫腿', raw: '矿源虫腿', perPack: 1 },
        { name: '稀有肉', raw: '稀有肉', perPack: 1 },
      ],
    },
    {
      id: 'lavadog', name: '熔岩魔犬', cat: 'newver', catName: '地火深渊', packs: 35, range: '保底35包',
      mats: [
        { name: '奇异菇', raw: '奇异菇', perPack: 1 },
        { name: '矿源虫腿', raw: '矿源虫腿', perPack: 1 },
        { name: '罕见肉', raw: '罕见肉', perPack: 1 },
      ],
    },
    {
      id: 'fusionbug', name: '聚变矿源虫', cat: 'newver', catName: '地火深渊', packs: 80, range: '约80个',
      mats: [
        { name: '蕴能结晶', raw: '蕴能结晶', perPack: 1 },
      ],
    },
    // 飞行坐骑
    {
      id: 'yunban', name: '云斑鹦鸟', cat: 'fly', catName: '飞行坐骑', packs: 55, range: '55~60包',
      mats: [
        { name: '鲍鱼', raw: '鲍鱼', perPack: 1 },
        { name: '辣椒饲料包', raw: '辣椒', perPack: 5 },
        { name: '小麦饲料包', raw: '小麦', perPack: 5 },
      ],
    },
    {
      id: 'griffin', name: '猛禽狮鹫', cat: 'fly', catName: '飞行坐骑', packs: 110, range: '约110包',
      mats: [
        { name: '鲨鱼心脏', raw: '鲨鱼心脏', perPack: 1 },
        { name: '精灵鱼', raw: '精灵鱼', perPack: 1 },
        { name: '罕见肉', raw: '罕见肉', perPack: 1 },
      ],
    },
    {
      id: 'firedragon', name: '熔火龙（飞龙）', cat: 'fly', catName: '飞行坐骑', packs: 100, range: '85~100包保底',
      mats: [
        { name: '精灵鱼', raw: '精灵鱼', perPack: 1 },
        { name: '龙涎果', raw: '龙涎果', perPack: 1 },
        { name: '罕见肉', raw: '罕见肉', perPack: 1 },
      ],
    },
    {
      id: 'bonedragon', name: '北境骨龙', cat: 'fly', catName: '飞行坐骑', packs: 95, range: '95~100包',
      mats: [
        { name: '冰龙涎草', raw: '冰龙涎草', perPack: 1 },
        { name: '北境鳕鱼', raw: '北境鳕鱼', perPack: 1 },
        { name: '冰精', raw: '冰精', perPack: 1 },
      ],
    },
    {
      id: 'rhinobird', name: '北境犀鸟（冰鸟）', cat: 'fly', catName: '飞行坐骑', packs: 110, range: '110~115包',
      mats: [
        { name: '北境松果饲料包', raw: '北境松果', perPack: 5 },
        { name: '鳐鱼', raw: '鳐鱼', perPack: 1 },
        { name: '冰精', raw: '冰精', perPack: 1 },
      ],
    },
    // 陆地 / 水上坐骑
    {
      id: 'unicorn', name: '独角兽', cat: 'mount', catName: '陆地坐骑', packs: 120, range: '约120包',
      mats: [
        { name: '精灵鱼', raw: '精灵鱼', perPack: 1 },
        { name: '草莓饲喂料', raw: '草莓', perPack: 5 },
        { name: '帝王蟹', raw: '帝王蟹', perPack: 1 },
      ],
    },
    {
      id: 'bluebird', name: '青鸟 / 蓝色陆行鸟', cat: 'mount', catName: '陆地坐骑', packs: 110, range: '110包保底',
      mats: [
        { name: '红莲饲喂料', raw: '红莲', perPack: 5 },
        { name: '洋葱饲喂料', raw: '洋葱', perPack: 5 },
        { name: '罕见饲喂肉', raw: '罕见肉', perPack: 1 },
      ],
    },
    {
      id: 'blackhorse', name: '黑马', cat: 'mount', catName: '陆地坐骑', packs: 200, range: '约200包',
      mats: [
        { name: '小麦饲喂料', raw: '小麦', perPack: 5 },
        { name: '蓝莲饲喂料', raw: '蓝莲', perPack: 5 },
        { name: '鲍鱼', raw: '鲍鱼', perPack: 1 },
      ],
    },
    {
      id: 'firehorse', name: '红马 / 火马', cat: 'mount', catName: '陆地坐骑', packs: 14, range: '13~14包',
      mats: [
        { name: '辣椒饲料包', raw: '辣椒', perPack: 5 },
        { name: '小麦饲料包', raw: '小麦', perPack: 5 },
        { name: '优质饲喂肉', raw: '优质肉', perPack: 1 },
      ],
    },
    {
      id: 'bluehorse', name: '蓝马', cat: 'mount', catName: '陆地坐骑', packs: 9, range: '8~9包',
      mats: [
        { name: '河豚', raw: '河豚', perPack: 1 },
        { name: '小麦饲喂料', raw: '小麦', perPack: 5 },
        { name: '玉米饲喂料', raw: '玉米', perPack: 5 },
      ],
    },
    {
      id: 'chocobo', name: '陆行鸟（普通）', cat: 'mount', catName: '陆地坐骑', packs: 15, range: '12~15包',
      mats: [
        { name: '小麦饲料包', raw: '小麦', perPack: 5 },
        { name: '胡萝卜饲料包', raw: '胡萝卜', perPack: 5 },
      ],
    },
    {
      id: 'camel', name: '骆驼', cat: 'mount', catName: '新手坐骑', packs: 7, range: '6~7包',
      mats: [
        { name: '小麦饲喂料', raw: '小麦', perPack: 5 },
        { name: '玉米饲喂料', raw: '玉米', perPack: 5 },
      ],
    },
    {
      id: 'tigershark', name: '虎皮鲨', cat: 'mount', catName: '水上坐骑', packs: 110, range: '110包保底',
      mats: [
        { name: '罕见肉', raw: '罕见肉', perPack: 1 },
        { name: '金龙鱼', raw: '金龙鱼', perPack: 1 },
        { name: '小丑鱼', raw: '小丑鱼', perPack: 1 },
      ],
    },
    {
      id: 'makoshark', name: '灰鲭鲨', cat: 'mount', catName: '水上坐骑', packs: 60, range: '60包保底',
      mats: [
        { name: '稀有肉', raw: '稀有肉', perPack: 1 },
        { name: '蓝莲饲喂包', raw: '蓝莲', perPack: 5 },
        { name: '小丑鱼', raw: '小丑鱼', perPack: 1 },
      ],
    },
    // 战宠 / BOSS
    {
      id: 'trex', name: '霸王龙', cat: 'pet', catName: '战宠 / BOSS', packs: 15, range: '13~15包',
      mats: [
        { name: '松露', raw: '松露', perPack: 1 },
        { name: '土豆饲喂料', raw: '土豆', perPack: 5 },
        { name: '优质饲喂肉块', raw: '优质肉', perPack: 1 },
      ],
    },
    {
      id: 'darktrex', name: '暗黑霸王龙', cat: 'pet', catName: '战宠 / BOSS', packs: 55, range: '45~55包',
      mats: [
        { name: '象拔蚌', raw: '象拔蚌', perPack: 1 },
        { name: '罕见肉', raw: '罕见肉', perPack: 1 },
        { name: '稀有饲喂肉', raw: '稀有肉', perPack: 1 },
      ],
    },
    {
      id: 'crocdragon', name: '上古鳄龙', cat: 'pet', catName: '战宠 / BOSS', packs: 55, range: '55包保底',
      mats: [
        { name: '鲍鱼', raw: '鲍鱼', perPack: 1 },
        { name: '桂鱼', raw: '桂鱼', perPack: 1 },
        { name: '章鱼', raw: '章鱼', perPack: 1 },
      ],
    },
    {
      id: 'icevenomking', name: '冰毒液龙王', cat: 'pet', catName: '高阶战宠', packs: 55, range: '55包稳',
      mats: [
        { name: '霜冻之花', raw: '霜冻之花', perPack: 1 },
        { name: '乌龟蛋饲料包', raw: '乌龟蛋', perPack: 5 },
        { name: '冰精', raw: '冰精', perPack: 1 },
      ],
    },
    {
      id: 'icevenom', name: '冰毒液龙', cat: 'pet', catName: '高阶战宠', packs: 50, range: '50包稳',
      mats: [
        { name: '北极冰鱼饲料包', raw: '北极冰鱼', perPack: 5 },
        { name: '鸡蛋饲料包', raw: '鸡蛋', perPack: 5 },
        { name: '冰精', raw: '冰精', perPack: 1 },
      ],
    },
    {
      id: 'firetigerking', name: '岩火剑齿虎王', cat: 'pet', catName: '白虎融合胚子', packs: 35, range: '35包保底',
      mats: [
        { name: '稀有饲喂肉', raw: '稀有肉', perPack: 1 },
        { name: '罕见饲喂肉', raw: '罕见肉', perPack: 1 },
        { name: '大扇贝饲喂料', raw: '大扇贝', perPack: 5 },
      ],
    },
    {
      id: 'firetiger', name: '岩火剑齿虎', cat: 'pet', catName: '白虎融合胚子', packs: 30, range: '30包保底',
      mats: [
        { name: '优质饲喂肉', raw: '优质肉', perPack: 1 },
        { name: '稀有饲喂肉', raw: '稀有肉', perPack: 1 },
        { name: '大扇贝饲喂料', raw: '大扇贝', perPack: 5 },
      ],
    },
    {
      id: 'bigsalamander', name: '大顽皮蝾螈', cat: 'pet', catName: '45级战宠', packs: 30, range: '保底30包',
      mats: [
        { name: '稀有肉', raw: '稀有肉', perPack: 1 },
        { name: '弹涂鱼饲料包', raw: '弹涂鱼', perPack: 5 },
        { name: '黄豆饲料包', raw: '黄豆', perPack: 5 },
      ],
    },
    {
      id: 'smallsalamander', name: '小顽皮蝾螈', cat: 'pet', catName: '40级战宠', packs: 20, range: '保底20包',
      mats: [
        { name: '优质肉', raw: '优质肉', perPack: 1 },
        { name: '弹涂鱼饲料包', raw: '弹涂鱼', perPack: 5 },
        { name: '黄豆饲料包', raw: '黄豆', perPack: 5 },
      ],
    },
    {
      id: 'mammoth', name: '猛犸象 / 雪猛犸', cat: 'pet', catName: '巨人融合胚子', packs: 15, range: '约15包',
      mats: [
        { name: '大龙虾', raw: '大龙虾', perPack: 1 },
        { name: '胡萝卜/玉米饲喂料', raw: '胡萝卜或玉米', perPack: 5 },
        { name: '松果/土豆饲喂料', raw: '松果或土豆包', perPack: 1 },
      ],
    },
    {
      id: 'rabbitking', name: '暴力兔王', cat: 'pet', catName: '疯疯兔胚子', packs: 25, range: '20~25包',
      mats: [
        { name: '竹笋饲喂料', raw: '竹笋', perPack: 5 },
        { name: '胡萝卜饲喂料', raw: '胡萝卜', perPack: 5 },
        { name: '罕见肉', raw: '罕见肉', perPack: 1 },
      ],
    },
    {
      id: 'venomking', name: '毒液龙王', cat: 'pet', catName: '紫蝠龙胚子', packs: 25, range: '20~25包',
      mats: [
        { name: '龟蛋', raw: '龟蛋', perPack: 1 },
        { name: '毒蘑菇饲喂料', raw: '毒蘑菇', perPack: 5 },
        { name: '罕见饲喂肉', raw: '罕见肉', perPack: 1 },
      ],
    },
    {
      id: 'saberking', name: '剑齿虎王', cat: 'pet', catName: '白虎融合胚子', packs: 13, range: '12~13包',
      mats: [
        { name: '小龙虾', raw: '小龙虾', perPack: 1 },
        { name: '优质肉', raw: '优质肉', perPack: 1 },
        { name: '牛肉', raw: '牛肉', perPack: 1 },
      ],
    },
  ];

  // --- 模块 2：6 大热门融合宠路线与进阶资质门槛（新增皎晶白虎）---
  const FUSIONS = [
    {
      id: 'whitetiger', name: '皎晶白虎',
      tiers: { t1: 5400, t2: 5600, t3: 5800 },
      steps: [
        { result: '岩虎', recipe: '40级剑齿虎 + 40级剑齿虎', stones: 2 },
        { result: '岩晶虎', recipe: '45级岩虎 + 45级剑齿虎王', stones: 4 },
        { result: '邪晶虎', recipe: '50级岩晶虎 + 50级岩火剑齿虎', stones: 8 },
        { result: '皎晶白虎', recipe: '55级邪晶虎 + 55级岩火剑齿虎王', stones: 16 },
      ],
    },
    {
      id: 'rabbit', name: '疯疯兔',
      tiers: { t1: 5280, t2: 5580, t3: 5700 },
      steps: [
        { result: '兰兰兔', recipe: '45级暴力兔 + 45级暴力兔', stones: 8 },
        { result: '疯疯兔', recipe: '50级兰兰兔 + 50级暴力兔王', stones: 16 },
      ],
    },
    {
      id: 'bear', name: '粉抱抱熊',
      tiers: { t1: 7233, t2: 7290, t3: 7377 },
      steps: [
        { result: '兰抱抱熊', recipe: '15级熊 + 15级熊', stones: 1 },
        { result: '蓝抱抱熊', recipe: '25级兰抱抱熊 + 25级雪原熊', stones: 2 },
        { result: '黄抱抱熊', recipe: '30级蓝抱抱熊 + 30级棕熊', stones: 4 },
        { result: '棕抱抱熊', recipe: '40级黄抱抱熊 + 40级雪原熊大', stones: 8 },
        { result: '粉抱抱熊', recipe: '50级棕抱抱熊 + 50级棕熊大', stones: 16 },
      ],
    },
    {
      id: 'giant', name: '水晶巨人',
      tiers: { t1: 8030, t2: 8280, t3: 8430 },
      steps: [
        { result: '绿巨人', recipe: '5级小海龟 + 5级小海龟', stones: 1 },
        { result: '棕巨人', recipe: '25级绿巨人 + 30级水池龟', stones: 2 },
        { result: '粉巨人', recipe: '35级棕巨人 + 35级熔岩龟', stones: 4 },
        { result: '红巨人', recipe: '40级粉巨人 + 40级猛犸象', stones: 8 },
        { result: '水晶巨人', recipe: '45级红巨人 + 45级雪猛犸', stones: 16 },
      ],
    },
    {
      id: 'batdragon', name: '紫蝠龙',
      tiers: { t1: 5076, t2: 5212, t3: 5348 },
      steps: [
        { result: '灰蝠龙', recipe: '10级绿蜥蜴 + 10级绿蜥蜴', stones: 1 },
        { result: '红蝠龙', recipe: '15级灰蝠龙 + 20级蓝蜥蜴', stones: 2 },
        { result: '蓝蝠龙', recipe: '40级红蝠龙 + 30级血蜥蜴', stones: 4 },
        { result: '靛蓝蝠龙', recipe: '50级蓝蝠龙 + 50级毒液龙', stones: 8 },
        { result: '紫蝠龙', recipe: '55级靛蓝蝠龙 + 55级毒液龙王', stones: 16 },
      ],
    },
    {
      id: 'werewolf', name: '狼人巫祝',
      tiers: { t1: 4750, t2: 4900, t3: 5000 },
      steps: [
        { result: '狼人学徒', recipe: '25级狼 + 25级狼', stones: 2 },
        { result: '狼人侍从', recipe: '30级狼人学徒 + 30级狼王', stones: 4 },
        { result: '狼人巫师', recipe: '35级狼人侍从 + 35级沙漠狼', stones: 8 },
        { result: '狼人巫祝', recipe: '40级狼人巫师 + 40级沙漠狼王', stones: 16 },
      ],
    },
  ];

  // --- 模块 3：已核实烹饪食谱库 ---
  const RECIPES = [
    { name: '三文鱼通心粉', tool: '烹饪锅', effect: '耐力 1 级 · 增益料理', ings: ['三文鱼', '牛奶', '小麦'] },
    { name: '多汁鲍鱼', tool: '烹饪锅', effect: '耐力 1 级 · 增益料理', ings: ['鲍鱼', '南瓜', '蜂蜜'] },
    { name: '红烧茄子', tool: '烹饪锅', effect: '恢复 60 食物', ings: ['茄子', '姜', '青椒'] },
    { name: '小鸡炖蘑菇', tool: '烹饪锅', effect: '家常饱食', ings: ['生鸡腿', '蘑菇'] },
    { name: '南瓜粥', tool: '烹饪锅', effect: '补食补水', ings: ['玉米', '甘蔗', '南瓜'] },
    { name: '翻水象拔蚌', tool: '烹饪锅', effect: '高阶海鲜料理', ings: ['胡萝卜', '象拔蚌', '海带'] },
    { name: '牛排汉堡', tool: '烹饪锅', effect: '高饱食便携主食', ings: ['烤牛排', '小麦', '西红柿'] },
    { name: '牛排饭团', tool: '烹饪锅', effect: '高饱食主食', ings: ['烤牛排', '海带', '小麦'] },
    { name: '辣椒炒肉', tool: '烹饪锅', effect: '家常抗寒饱食', ings: ['生猪排', '辣椒'] },
    { name: '滑蛋牛柳', tool: '烹饪锅', effect: '家常饱食', ings: ['生牛排', '生鸡蛋'] },
    { name: '椒香牛柳', tool: '烹饪锅', effect: '热食增益', ings: ['朝天椒', '胡椒', '生牛排'] },
    { name: '烤牛排', tool: '小篝火 / 圣焰篝火', effect: '基础烤肉 / 进阶原料', ings: ['生牛排'] },
    { name: '炒瓜子', tool: '小篝火', effect: '便携零食', ings: ['向日葵种子'] },
  ];

  // --- 模块 4：魔法阵 SVG 与刷新目标 ---
  const RUNES = [
    {
      name: '火球术（炎爆）', tip: '画三角形 △ · 攻击/引燃',
      svg: '<polygon points="28,8 48,46 8,46" fill="none" stroke="#fb7185" stroke-width="3.5" stroke-linejoin="round"/>',
    },
    {
      name: '冰冻术（冰封）', tip: '画正方形 □ · 对金银矿出古战场石',
      svg: '<rect x="10" y="10" width="36" height="36" fill="none" stroke="#38bdf8" stroke-width="3.5" stroke-linejoin="round"/>',
    },
    {
      name: '治愈术（治疗）', tip: '画十字形 + · 回复生命',
      svg: '<path d="M28 8 V48 M8 28 H48" fill="none" stroke="#34d399" stroke-width="3.5" stroke-linecap="round"/>',
    },
    {
      name: '电击术（雷暴）', tip: '画 Z 字 / 闪电 · 范围雷击',
      svg: '<polyline points="12,12 44,12 12,44 44,44" fill="none" stroke="#f5c25b" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>',
    },
    {
      name: '召唤术', tip: '画圆形 ○ · 召唤/辅助',
      svg: '<circle cx="28" cy="28" r="19" fill="none" stroke="#a78bfa" stroke-width="3.5"/>',
    },
    {
      name: '隐身术', tip: '画弓形 / 波浪线 · 潜行脱战',
      svg: '<path d="M8 34 Q18 14 28 28 T48 22" fill="none" stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round"/>',
    },
  ];

  const SPAWNS = [
    { id: 'sp_choco', name: '陆行鸟', minH: 0.5, maxH: 0.5, label: '约 30 分钟' },
    { id: 'sp_chili', name: '辣椒（资源点）', minH: 0.5, maxH: 0.5, label: '约 30 分钟' },
    { id: 'sp_firehorse', name: '火马', minH: 1, maxH: 1, label: '约 1 小时' },
    { id: 'sp_mako', name: '灰鲭鲨', minH: 2, maxH: 2, label: '约 2 小时' },
    { id: 'sp_blackhorse', name: '黑马', minH: 3, maxH: 3, label: '约 3 小时' },
    { id: 'sp_truffle', name: '松露', minH: 5, maxH: 5, label: '约 5 小时' },
    { id: 'sp_lotus', name: '龙涎草 / 红莲 / 蓝莲', minH: 12, maxH: 12, label: '约 12 小时' },
    { id: 'sp_tigershark', name: '虎皮鲨', minH: 6, maxH: 24, label: '6 ~ 24 小时' },
    { id: 'sp_yunban', name: '云斑鹦鸟', minH: 12, maxH: 24, label: '12 ~ 24 小时' },
    { id: 'sp_griffin', name: '猛禽狮鹫', minH: 24, maxH: 24, label: '约 24 小时' },
    { id: 'sp_unicorn', name: '独角兽', minH: 24, maxH: 24, label: '约 24 小时' },
    { id: 'sp_dragon', name: '熔火龙 / 北境骨龙', minH: 168, maxH: 168, label: '约 7 天' },
  ];

  // --- 全局状态 ---
  let feedCat = 'all';
  let feedKw = '';
  let cart = []; // [{ id, name, packs }]
  let activeFusionId = 'whitetiger';
  let ownedSteps = {}; // { fusionId: Set<stepIdx> }
  let cookMode = 'search';
  let cookKw = '';
  let selectedIngs = new Set();
  let spawnLogs = {}; // { spawnId: timestampMs }

  try {
    const sc = JSON.parse(safeGet('beiya_cart_v1') || '[]');
    if (Array.isArray(sc)) cart = sc;
    const st = JSON.parse(safeGet('beiya_spawns_v1') || '{}');
    if (st && typeof st === 'object') spawnLogs = st;
  } catch {}

  function saveCart() {
    safeSet('beiya_cart_v1', JSON.stringify(cart));
    document.getElementById('cartCount').textContent = String(cart.length);
  }

  function saveSpawns() {
    safeSet('beiya_spawns_v1', JSON.stringify(spawnLogs));
  }

  // --- 主 Tab 切换 ---
  const tabBtns = Array.from(document.querySelectorAll('.tab-btn'));
  const panels = {
    feed: document.getElementById('tab-feed'),
    fusion: document.getElementById('tab-fusion'),
    cook: document.getElementById('tab-cook'),
    magic: document.getElementById('tab-magic'),
  };
  tabBtns.forEach((b) => {
    b.addEventListener('click', () => {
      const t = b.dataset.tab;
      tabBtns.forEach((x) => x.classList.toggle('active', x === b));
      Object.entries(panels).forEach(([k, el]) => el.classList.toggle('hidden', k !== t));
    });
  });

  // --- 模块 1 渲染：饲料与原料算料 ---
  const feedList = document.getElementById('feedList');

  function formatBreakdown(feed, packs) {
    const n = Math.max(1, parseInt(packs, 10) || 1);
    return feed.mats
      .map((m) => {
        const totalRaw = m.perPack * n;
        if (m.perPack > 1) {
          return `${m.name} × <strong>${n}</strong>（需 ${m.raw} <strong>${totalRaw}</strong> 个）`;
        }
        return `${m.raw} × <strong>${totalRaw}</strong>`;
      })
      .join('　|　');
  }

  function renderFeeds() {
    const kw = feedKw.trim().toLowerCase();
    const list = FEEDS.filter((f) => {
      if (feedCat !== 'all' && f.cat !== feedCat) return false;
      if (kw) {
        const hay = `${f.name} ${f.catName} ${f.mats.map((m) => `${m.name} ${m.raw}`).join(' ')}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });

    feedList.innerHTML = '';
    if (!list.length) {
      feedList.innerHTML = '<div class="card"><p class="hint-line">未找到匹配饲料配方，请更换关键词重试。</p></div>';
      return;
    }

    list.forEach((f) => {
      const card = document.createElement('article');
      card.className = 'feed-card';
      card.innerHTML = `
        <div class="feed-head">
          <div class="feed-name">${f.name} <span class="cat-tag">${f.catName}</span></div>
          <span class="packs-pill">保底参考 ${f.range}</span>
        </div>
        <div class="recipe-line">
          ${f.mats.map((m) => `<span class="mat-pill">${m.name}</span>`).join('<span>+</span>')}
        </div>
        <div class="calc-bar">
          <div class="calc-controls">
            <label class="qty-group">
              <span>计划制作</span>
              <input type="number" min="1" max="999" value="${f.packs}" class="qty-input" />
              <span>包</span>
            </label>
            <button type="button" class="mini-btn">+ 加入备料单</button>
          </div>
          <div class="raw-breakdown">${formatBreakdown(f, f.packs)}</div>
        </div>
      `;

      const qtyInput = card.querySelector('.qty-input');
      const breakdown = card.querySelector('.raw-breakdown');
      qtyInput.addEventListener('input', () => {
        breakdown.innerHTML = formatBreakdown(f, qtyInput.value);
      });
      card.querySelector('.mini-btn').addEventListener('click', () => {
        const n = Math.max(1, parseInt(qtyInput.value, 10) || f.packs);
        const existing = cart.find((item) => item.id === f.id);
        if (existing) existing.packs += n;
        else cart.push({ id: f.id, name: f.name, packs: n });
        saveCart();
        const btn = card.querySelector('.mini-btn');
        btn.textContent = `✓ 已加 ${n} 包`;
        setTimeout(() => { btn.textContent = '+ 加入备料单'; }, 900);
      });

      feedList.appendChild(card);
    });
  }

  document.querySelectorAll('#feedCatChips .chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#feedCatChips .chip').forEach((b) => b.classList.toggle('active', b === btn));
      feedCat = btn.dataset.cat;
      renderFeeds();
    });
  });

  document.getElementById('feedSearch').addEventListener('input', (e) => {
    feedKw = e.target.value;
    renderFeeds();
  });

  // --- 备料单弹窗 ---
  const cartModal = document.getElementById('cartModal');
  const cartBody = document.getElementById('cartBody');
  const copyTip = document.getElementById('copyTip');

  function buildCartSummaryText() {
    const totals = Object.create(null);
    const lines = ['【创造与魔法 · 饲料备料总清单】'];
    cart.forEach((entry) => {
      const f = FEEDS.find((x) => x.id === entry.id);
      if (!f) return;
      lines.push(`- ${f.name} × ${entry.packs} 包`);
      f.mats.forEach((m) => {
        totals[m.raw] = (totals[m.raw] || 0) + m.perPack * entry.packs;
      });
    });
    lines.push('\n所需基础原材料汇总：');
    Object.entries(totals).forEach(([k, v]) => lines.push(`• ${k}：${v} 个`));
    return { text: lines.join('\n'), totals };
  }

  function renderCartModal() {
    copyTip.classList.add('hidden');
    if (!cart.length) {
      cartBody.innerHTML = '<div class="cart-sec"><p class="hint-line">备料单为空。在「饲料算料」里点击「+ 加入备料单」即可自动合并多只宠物的总材料。</p></div>';
      return;
    }
    const { totals } = buildCartSummaryText();
    const petsHtml = cart
      .map(
        (item, idx) => `
          <div class="cart-item-row">
            <span><strong>${item.name}</strong> × ${item.packs} 包</span>
            <button class="link-btn" data-del="${idx}">移除</button>
          </div>
        `
      )
      .join('');

    const matsHtml = Object.entries(totals)
      .map(
        ([k, v]) => `
          <div class="cart-item-row">
            <span>${k}</span>
            <strong style="color:#f5c25b">${v} 个</strong>
          </div>
        `
      )
      .join('');

    cartBody.innerHTML = `
      <div class="cart-sec"><h4>已选目标 (${cart.length} 种)</h4>${petsHtml}</div>
      <div class="cart-sec"><h4>基础原材料总计（已按 5 作物=1 饲料包折算）</h4>${matsHtml}</div>
    `;

    cartBody.querySelectorAll('[data-del]').forEach((b) => {
      b.addEventListener('click', () => {
        cart.splice(Number(b.dataset.del), 1);
        saveCart();
        renderCartModal();
      });
    });
  }

  document.getElementById('openCartBtn').addEventListener('click', () => {
    renderCartModal();
    cartModal.classList.remove('hidden');
  });
  document.getElementById('closeCartBtn').addEventListener('click', () => cartModal.classList.add('hidden'));
  cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) cartModal.classList.add('hidden');
  });
  document.getElementById('clearCartBtn').addEventListener('click', () => {
    cart = [];
    saveCart();
    renderCartModal();
  });
  document.getElementById('copyCartBtn').addEventListener('click', () => {
    if (!cart.length) return;
    const { text } = buildCartSummaryText();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        copyTip.textContent = '✅ 已复制文本备料清单，可直接粘贴到备忘录或群聊！';
        copyTip.classList.remove('hidden');
      }).catch(() => {
        copyTip.textContent = '提示：当前环境限制自动复制，可直接截图上方清单。';
        copyTip.classList.remove('hidden');
      });
    } else {
      copyTip.textContent = '提示：当前环境不支持剪贴板写入，可直接截图保存上方清单。';
      copyTip.classList.remove('hidden');
    }
  });

  // --- 模块 2：宠物融合与资质计算 ---
  const fusionPicker = document.getElementById('fusionPicker');
  const fusionSummary = document.getElementById('fusionSummary');
  const fusionSteps = document.getElementById('fusionSteps');
  const qualResult = document.getElementById('qualResult');

  function getActiveFusion() {
    return FUSIONS.find((f) => f.id === activeFusionId) || FUSIONS[0];
  }

  function renderFusion() {
    fusionPicker.innerHTML = '';
    FUSIONS.forEach((f) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `fusion-btn${f.id === activeFusionId ? ' active' : ''}`;
      btn.textContent = f.name;
      btn.addEventListener('click', () => {
        activeFusionId = f.id;
        renderFusion();
        recalcQual();
      });
      fusionPicker.appendChild(btn);
    });

    const cur = getActiveFusion();
    if (!ownedSteps[cur.id]) ownedSteps[cur.id] = new Set();
    const owned = ownedSteps[cur.id];

    const totalStones = cur.steps.reduce((s, st) => s + st.stones, 0);
    const remainStones = cur.steps.reduce((s, st, i) => s + (owned.has(i) ? 0 : st.stones), 0);

    fusionSummary.innerHTML = `
      <div>目标融合宠：<strong>${cur.name}</strong>（共 ${cur.steps.length} 步合成）</div>
      <div>总需融合石：<strong>${totalStones} 颗</strong>　|　按下方勾选后剩余还需：<strong>${remainStones} 颗</strong></div>
      <div>初始总资质门槛参考：1阶约 <strong>${cur.tiers.t1}</strong> · 2阶约 <strong>${cur.tiers.t2}</strong> · 3~6阶约 <strong>${cur.tiers.t3}</strong>（点击已完成步骤可扣除已消耗融合石）</div>
    `;

    fusionSteps.innerHTML = '';
    cur.steps.forEach((st, idx) => {
      const isOwned = owned.has(idx);
      const row = document.createElement('div');
      row.className = `f-step${isOwned ? ' owned' : ''}`;
      row.innerHTML = `
        <div class="f-step-main">
          <div>${isOwned ? '☑' : '☐'} 第 ${idx + 1} 步 → <strong>${st.result}</strong></div>
          <div style="color:#93aba6;font-size:11.5px;margin-top:2px;">${st.recipe}</div>
        </div>
        <span class="stone-tag">${st.stones} 融合石</span>
      `;
      row.addEventListener('click', () => {
        if (owned.has(idx)) owned.delete(idx);
        else owned.add(idx);
        renderFusion();
      });
      fusionSteps.appendChild(row);
    });
  }

  function recalcQual() {
    const vals = ['qHp', 'qAtk', 'qDef', 'qMag'].map((id) => parseFloat(document.getElementById(id).value));
    if (vals.every((v) => isNaN(v))) {
      qualResult.textContent = '输入 4 项初始资质后自动计算总资质与建议可升阶数。';
      return;
    }
    const sum = vals.reduce((a, b) => a + (isNaN(b) ? 0 : b), 0);
    const total = Math.round(sum * 1000);
    const cur = getActiveFusion();
    let tierText = `低于 ${cur.name} 1 阶门槛（约 ${cur.tiers.t1}），建议暂作融合胚子或重新洗练。`;
    if (total >= cur.tiers.t3) tierText = `达到 ${cur.name} <strong>3~6 阶</strong>参考门槛（≥${cur.tiers.t3}），极品可重点进阶培养！`;
    else if (total >= cur.tiers.t2) tierText = `达到 ${cur.name} <strong>2 阶</strong>参考门槛（≥${cur.tiers.t2}），距离 3~6 阶差约 ${cur.tiers.t3 - total}。`;
    else if (total >= cur.tiers.t1) tierText = `达到 ${cur.name} <strong>1 阶</strong>参考门槛（≥${cur.tiers.t1}），距离 2 阶差约 ${cur.tiers.t2 - total}。`;

    qualResult.innerHTML = `计算总资质：<strong>${total}</strong>（公式：四项之和 × 1000）<br />对照 ${cur.name}：${tierText}`;
  }

  ['qHp', 'qAtk', 'qDef', 'qMag'].forEach((id) => {
    document.getElementById(id).addEventListener('input', recalcQual);
  });

  // --- 模块 3：食谱与食材反查 ---
  const allIngs = Array.from(new Set(RECIPES.flatMap((r) => r.ings)));
  const ingPool = document.getElementById('ingPool');
  const cookList = document.getElementById('cookList');
  const cookSearchBox = document.getElementById('cookSearchBox');
  const cookReverseBox = document.getElementById('cookReverseBox');

  function renderIngPool() {
    ingPool.innerHTML = '';
    allIngs.forEach((ing) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `ing-chip${selectedIngs.has(ing) ? ' selected' : ''}`;
      btn.textContent = selectedIngs.has(ing) ? `✓ ${ing}` : ing;
      btn.addEventListener('click', () => {
        if (selectedIngs.has(ing)) selectedIngs.delete(ing);
        else selectedIngs.add(ing);
        renderIngPool();
        renderCookList();
      });
      ingPool.appendChild(btn);
    });
  }

  function renderCookList() {
    cookList.innerHTML = '';
    let list;

    if (cookMode === 'search') {
      const kw = cookKw.trim().toLowerCase();
      list = RECIPES.filter((r) => {
        if (!kw) return true;
        return `${r.name} ${r.tool} ${r.effect} ${r.ings.join(' ')}`.toLowerCase().includes(kw);
      }).map((r) => ({ r, missing: [] }));
    } else {
      if (!selectedIngs.size) {
        cookList.innerHTML = '<div class="card"><p class="hint-line">请在上方点击勾选你背包中拥有的食材，工具会自动筛选出「材料齐全可直做」与「仅缺 1 样」的料理。</p></div>';
        return;
      }
      list = RECIPES.map((r) => {
        const missing = r.ings.filter((i) => !selectedIngs.has(i));
        const matched = r.ings.length - missing.length;
        return { r, missing, matched };
      })
        .filter((x) => x.matched > 0 && x.missing.length <= 1)
        .sort((a, b) => a.missing.length - b.missing.length || b.matched - a.matched);
    }

    if (!list.length) {
      cookList.innerHTML = '<div class="card"><p class="hint-line">当前条件下暂未匹配到食谱，可多勾选几种常见基础食材（如小麦、生牛排、南瓜）。</p></div>';
      return;
    }

    list.forEach(({ r, missing }) => {
      const card = document.createElement('article');
      const isFull = cookMode === 'reverse' && missing.length === 0;
      card.className = `cook-card${isFull ? ' match-full' : ''}`;
      const badge =
        cookMode === 'reverse'
          ? isFull
            ? '✅ 材料齐全可直做'
            : `差 1 样：${missing.join('、')}`
          : r.effect;
      card.innerHTML = `
        <div class="cook-top">
          <span class="cook-name">${r.name}</span>
          <span class="cook-eff">${badge}</span>
        </div>
        <div class="cook-meta"><strong>配方：</strong>${r.ings.join(' + ')}　｜　<strong>器具：</strong>${r.tool}</div>
        ${cookMode === 'reverse' ? `<div class="cook-meta" style="color:#93aba6;">功效：${r.effect}</div>` : ''}
      `;
      cookList.appendChild(card);
    });
  }

  document.querySelectorAll('[data-cookmode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      cookMode = btn.dataset.cookmode;
      document.querySelectorAll('[data-cookmode]').forEach((b) => b.classList.toggle('active', b === btn));
      cookSearchBox.classList.toggle('hidden', cookMode !== 'search');
      cookReverseBox.classList.toggle('hidden', cookMode !== 'reverse');
      renderCookList();
    });
  });

  document.getElementById('cookSearch').addEventListener('input', (e) => {
    cookKw = e.target.value;
    renderCookList();
  });

  document.getElementById('clearIngBtn').addEventListener('click', () => {
    selectedIngs.clear();
    renderIngPool();
    renderCookList();
  });

  // --- 模块 4：法阵与刷新时间记录器 ---
  function renderRunes() {
    const grid = document.getElementById('runeGrid');
    grid.innerHTML = RUNES.map(
      (r) => `
        <div class="rune-card">
          <svg class="rune-svg" viewBox="0 0 56 56" aria-hidden="true">${r.svg}</svg>
          <strong>${r.name}</strong>
          <span>${r.tip}</span>
        </div>
      `
    ).join('');
  }

  function fmtTime(ts) {
    const d = new Date(ts);
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(d.getMonth() + 1)}/${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function renderSpawns() {
    const box = document.getElementById('spawnList');
    box.innerHTML = '';
    SPAWNS.forEach((sp) => {
      const rec = spawnLogs[sp.id];
      let nextStr = '尚未记录，点右侧按钮按当前时刻推算';
      if (rec) {
        const tMin = rec + sp.minH * 3600 * 1000;
        const tMax = rec + sp.maxH * 3600 * 1000;
        nextStr =
          sp.minH === sp.maxH
            ? `预计下次刷新：${fmtTime(tMin)}（±10分钟）`
            : `预计刷新窗口：${fmtTime(tMin)} ~ ${fmtTime(tMax)}`;
      }
      const row = document.createElement('div');
      row.className = 'spawn-row';
      row.innerHTML = `
        <div class="spawn-info">
          <strong>${sp.name} <span style="display:inline;color:#93aba6;font-weight:600;font-size:11px;">(${sp.label})</span></strong>
          <span class="${rec ? 'spawn-next' : ''}">${nextStr}</span>
        </div>
        <button type="button" class="mini-btn">${rec ? '重新记录' : '记录刚刷'}</button>
      `;
      row.querySelector('.mini-btn').addEventListener('click', () => {
        spawnLogs[sp.id] = Date.now();
        saveSpawns();
        renderSpawns();
      });
      box.appendChild(row);
    });
  }

  document.getElementById('clearTimerBtn').addEventListener('click', () => {
    spawnLogs = {};
    saveSpawns();
    renderSpawns();
  });

  // 初始化
  saveCart();
  renderFeeds();
  renderFusion();
  renderIngPool();
  renderCookList();
  renderRunes();
  renderSpawns();

  // 注册 PWA 离线缓存（支持添加到手机主屏幕离线使用）
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
})();

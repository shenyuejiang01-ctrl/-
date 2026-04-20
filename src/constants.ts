/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, Experience, Education } from './types';

export const PERSONAL_INFO = {
  name: 'Mia Jiang',
  chineseName: '姜珅玥',
  role: '内容运营',
  email: 'shenyuejiang01@gmail.com',
  phone: '18500895088',
  location: '北京 / 伦敦',
  avatar: 'https://picsum.photos/seed/mia/400/400',
  intro: '专注于新媒体增长、内容策略与品牌营销，具备海外运营背景。',
  bio: [
    {
      title: '内容创作能力',
      desc: '具备扎实的文案与内容策划能力，可独立完成社交媒体内容、活动传播文案及基础视频脚本创作，能够结合平台特性输出适配内容。'
    },
    {
      title: '0-1账号增长经验',
      desc: '参与并主导海外社交媒体账号从0到1搭建与运营，具备用户增长意识，能够基于数据反馈持续优化内容方向，提升曝光与互动。'
    },
    {
      title: '活动策划与执行能力',
      desc: '具备线上线下活动策划与落地经验，能够围绕目标用户设计内容方案，并推进执行与复盘，形成完整运营闭环。'
    },
    {
      title: '海外内容理解',
      desc: '拥有海外学习与运营经验，熟悉Instagram等平台生态，了解海外用户偏好与内容趋势，具备跨文化内容适配能力。'
    },
    {
      title: '数据驱动意识',
      desc: '关注内容表现数据（互动率、点击率等），能够通过数据分析发现问题并优化内容策略，实现内容效果提升。'
    }
  ],
  skills: ['视频策划', '拍摄及剪辑', '公众号排版及运营'],
  tools: 'Adobe Creative Suite (Ps, Ai, Pr, Ae), Final Cut Pro X, 秀米, Microsoft Excel, PowerPoint',
  social: [
    { name: '小红书', url: '#' },
    { name: 'Bilibili', url: 'https://www.bilibili.com/video/BV1ih411a7gB/' },
    { name: 'Instagram', url: 'https://www.instagram.com/choccy___biccy?igsh=MWJ4am50YzFvbjBvdA==' },
    { name: '抖音', url: 'https://v.douyin.com/ieMgnrGH/' },
    { name: '快手', url: '#' },
  ]
};

export const PROJECTS: Project[] = [
  {
    id: 'wechat-waste',
    title: '拿来吧你丨朋友圈废片拯救计划',
    category: '校内作品',
    description: '针对校园生活中的“废片”痛点，策划极具网感的教学内容，通过幽默风致的排版与视觉设计，成功激发校内社交圈转发热潮。',
    tags: ['WECHAT', '活动策划', '摄影'],
    imageUrl: 'https://i.postimg.cc/wBfbcHL0/na-lai-ba-ni-gun-peng-you-quan-fei-pian-zheng-jiu-ji-hua.jpg',
    link: 'https://mp.weixin.qq.com/s/0xnDBJzVSt8OX32QDzpznA',
    stats: [{ label: '阅读量', value: '1,903' }]
  },
  {
    id: 'wechat-share',
    title: '返图大赏丨朋友圈靓片分享计划',
    category: '校内作品',
    description: '通过 UGC 内容搜集与二次策划，建立起校园摄影爱好者的互动社区，以高质量的视觉排版和社群互动提升公众号品牌价值。',
    tags: ['WECHAT', '活动策划', '摄影'],
    imageUrl: 'https://i.postimg.cc/j5D3M9h6/fan-tu-da-shang-gun-peng-you-quan-jing-pian-fen-xiang-ji-hua.jpg',
    link: 'https://mp.weixin.qq.com/s/qe1KIbnGASNmsTfRHUjKuQ',
    stats: [{ label: '阅读量', value: '1,775' }]
  },
  {
    id: 'uni-gala',
    title: '2021年毕业生晚会开场视频',
    category: '校内作品',
    description: '通过四条支线故事讲述不同的校园生活，通过混剪的形式带动现场气氛，引出后续节目。',
    tags: ['视频剪辑', '活动开场', '校园文化'],
    imageUrl: 'https://i.postimg.cc/PJZ3jw9L/2021nian-bi-ye-sheng-wan-hui-kai-chang-shi-pin.png',
    link: 'https://www.bilibili.com/video/BV1ih411a7gB/',
    stats: [{ label: '播放量', value: '2,019' }, { label: '点赞', value: '52' }]
  },
  {
    id: 'ucca-cattelan',
    title: 'UCCA 大展“莫瑞吉奥·卡特兰：最后的审判”',
    category: '实习作品',
    description: '通过讲述毕加索闭馆后孤独活动的短片，引出展览即将结束以及之后的马蒂斯展览。',
    tags: ['艺术展览', '短视频运营', '抖音'],
    imageUrl: 'https://i.postimg.cc/hPBMmhNd/UCCA-da-zhan-mo-rui-ji-ao-ka-te-lan-zui-hou-de-shen-pan.png',
    link: 'https://v.douyin.com/ieMgnrGH/',
    stats: [{ label: '点赞', value: '248' }, { label: '评论', value: '9' }]
  },
  {
    id: 'ucca-liuxiaodong',
    title: '刘小东：写实绘画离不开叙事性',
    category: '实习作品',
    description: '采访视频，通过对艺术家的采访使受众更了解该展览，更贴近展览。',
    tags: ['艺术家采访', '内容运营', '视频策划'],
    imageUrl: 'https://i.postimg.cc/m2sV9hKS/liu-xiao-dong-xie-shi-hui-hua-li-bu-kai-xu-shi-xing.jpg',
    link: 'https://v.douyin.com/ieMWu4m2/',
    stats: [{ label: '点赞', value: '627' }, { label: '评论', value: '14' }]
  },
  {
    id: 'choccy-biccy-new',
    title: 'Choccy Biccy (UK)',
    category: '海外项目',
    description: '联合创立英国音乐活动品牌，负责市场策略、活动推广及社区增长。',
    tags: ['联合创始人', '海外市场', '音乐社区'],
    imageUrl: 'https://i.postimg.cc/qvmGWwqK/Choccy-Biccy-UK.jpg',
    link: 'https://www.instagram.com/choccy___biccy?igsh=MWJ4am50YzFvbjBvdA==',
    stats: [{ label: '增长', value: '1.5k+' }]
  }
];

export const EXPERIENCES: Experience[] = [
  {
    company: '北京电通广告有限公司',
    role: '媒介策划实习生',
    period: '2023.09 - 2024.01',
    achievements: [
      '参与蒙牛品牌媒介投放策略制定，并进行竞品与市场分析',
      '监测 4 档节目品牌植入效果，实现 14.9 亿品牌曝光'
    ]
  },
  {
    company: '北京光有文化传媒有限公司',
    role: '广告外包营销与活动支持',
    period: '2022.07 - 2022.12',
    achievements: [
      '主导博世“拥军服务成果展”摊位全流程',
      '设计扫码互动机制，吸引 150+ 新用户'
    ]
  },
  {
    company: 'UCCA 尤伦斯当代艺术中心',
    role: '品牌市场部实习生',
    period: '2022.01 - 2022.06',
    achievements: [
      '负责 30+ 短视频策划与制作，累计播放量 400 万+',
      '与多位 KOL 联合创作展览宣传视频',
      '负责多场新展开幕直播与公众号内容运营'
    ]
  }
];

export const EDUCATION: Education[] = [
  {
    school: '利兹大学 (University of Leeds)',
    degree: '社会文化与传媒 硕士',
    period: '2024.09 - 2025.12',
    details: ['GPA 3.7/4.0', '媒介研究方法、平台社会与算法文化']
  },
  {
    school: '北方工业大学',
    degree: '广告学 本科',
    period: '2020.09 - 2024.07',
    details: ['GPA 3.8/4.0 (均分 86)', '融媒体中心主席']
  }
];

import { Mail, Briefcase, User, FolderOpen, MessageSquare, ChevronDown, ShoppingCart } from 'lucide-react';

export const NAV_ITEMS = [
  { id: 'home', label: '首页', icon: User, color: '#FF6B81' }, // Pink
  { id: 'about', label: '关于', icon: User, color: '#3B82F6' }, // Blue
  { id: 'experience', label: '经历', icon: Briefcase, color: '#A855F7' }, // Purple
  { id: 'portfolio', label: '作品集', icon: FolderOpen, color: '#FACC15' }, // Yellow
  { id: 'guestbook', label: '留言板', icon: MessageSquare, color: '#10B981' }, // Green
];

export const EXPERIENCE = [
  {
    period: '2025年10月-2026年1月',
    role: '欧圣（美国）电气股份有限公司-Marketing',
    description: '负责公司子品牌伊利诺智能护理机器人的营销策划和市场推广工作，参与了产品在华东地区的落地，提升品牌知名度和市场占有率',
    color: '#3B82F6',
    icon: '🔵'
  },
  {
    period: '2025年6月-2025年9月',
    role: '左点实业有限公司-达播BD',
    description: '负责与达人/MCN机构等合作方的日常对接，结合用户痛点、产品卖点和营造使用场景，完成一整个推品逻辑构建，提高产品转化率30%，销售gmv单场最高达200万，业绩小组排名4/30。',
    color: '#60A5FA',
    icon: '💠'
  },
  {
    period: '2024年12月-2025年3月',
    role: '瞻海科技有限公司-活动运营',
    description: '策划并参与“钟爱人才、祥约未来”“暖心高校直通车”“百校学子钟祥行”等五场大型活动（累计参与1500余人），创新通过校园圈拉新，利用社群留存，降低活动运营成本。期间曾撰写活动文稿被湖北日报刊登，并被钟祥市等多家媒体转载。',
    color: '#F59E0B',
    icon: '🔶'
  },
  {
    period: '2023年9月-2024年6月',
    role: '伍拾设计有限公司-运营助理',
    description: '负责校企合作接待、协助策划校园活动（讲座、沙龙）以及三个公众号的内容编辑、排版，定期推送。协助分校长处理日常事务，制作工作SOP规范化流程',
    color: '#10B981',
    icon: '🟢'
  }
];

export const PROJECTS = [
  {
    title: '澡盆个人作品集',
    category: ['office办公软件', 'cava编辑器', 'SPSS数据分析软件', 'AIGC'],
    description: '包含社媒运营、活动策划、文案撰写、市场分析等实际案例~',
    color: '#6366F1',
    image: '/作品集.png',
    link: '/赵蓬作品集.pdf'
  },
  {
    title: '澡盆个人公众号',
    category: ['秀米', 'H5网页设计', '公众号svg'],
    description: '装有”我“的容器',
    color: '#3B82F6',
    image: '/澡盆.jpg',
    link: 'https://mp.weixin.qq.com/s/9PNIC_6lGBgbaN31HH-NCQ'
  }
];

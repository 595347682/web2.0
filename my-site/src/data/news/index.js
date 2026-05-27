import { news2026 } from './news2026';
import { news2025 } from './news2025';
import { news2024 } from './news2024';
import { news2023 } from './news2023';


// 👑 中央数据总线：将2023~2026分布式年份数组完全聚合
const aggregateNews = [
    ...news2026,
    ...news2025,
    ...news2024,
    ...news2023
];

// 严格遵循常规发布时序（倒序）安全向前端全站派发
export const ALL_NEWS = aggregateNews.sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
});
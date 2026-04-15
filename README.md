# yichang-travel

一个基于 Taro 4 React H5 的周末自驾攻略项目，当前收录：

- 宜昌周末两天自驾计划
- 天柱山周末两天自驾计划

项目目标不是继续堆单页静态 HTML，而是把旅游方案做成可持续扩展的数据驱动前端项目，方便后续继续加新的目的地。
同一个目的地也支持拆成多条可切换线路，比如天柱山页现在同时包含“潜山烟火主线”和“安庆美食绕行线”。

## 运行环境

- Node 20
- npm 10

如果当前 shell 还没切到 Node 20，可以先执行：

```bash
source /opt/homebrew/opt/nvm/nvm.sh
nvm use 20
```

## 开发

安装依赖：

```bash
npm install
```

本地启动 H5：

```bash
npm run dev:h5
```

构建 GitHub Pages 产物：

```bash
npm run build:h5
```

构建完成后，静态产物在 `docs/`，可以直接用于 GitHub Pages。

## 目录说明

- `src/data/trips.ts`
  旅行计划主数据源。新增一条路线时，优先改这里；如果同一目的地要拆多条线路，也在这里补 `routeVariants`。
- `src/pages/index`
  首页，展示全部可选路线。
- `src/pages/trip`
  行程详情页，按数据渲染。
- `src/static/trips`
  页面配图素材。构建时会同步到 `docs/static`。
- `archives/yichang-static-legacy.html`
  旧版宜昌纯静态页归档。
- `archives/yichang-weekend-assets`
  旧版宜昌静态页素材归档。

## GitHub Pages

当前配置已经做了两件事：

- H5 构建输出到 `docs/`
- H5 路由使用 `hash` 模式，避免 GitHub Pages 刷新 404

因此只要把 GitHub Pages 指向仓库的 `docs/` 目录即可。

## 后续扩展建议

如果要继续新增旅游计划，推荐按这套顺序：

1. 把新路线的图片放到 `src/static/trips/<trip-id>/`
2. 在 `src/data/trips.ts` 里新增一份 `TripPlan`
3. 复用首页和详情页，无需再新建页面骨架

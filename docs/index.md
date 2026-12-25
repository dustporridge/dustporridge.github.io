---
layout: home
title: Codial
titleTemplate: 面向多工程项目的可视化开发工作台
description: Codial 把分散的前端、后端与服务工程放进同一个工作区，从源码事实追踪功能链路和跨工程契约，再用 Agent 与 Spec 把改动写成可检查、可验收的任务。
hero:
  name: Codial
  text: 一个按钮，牵动几个工程？
  tagline: 用 Codial 看清功能经过的代码，把这次改动写成可检查、可验收的任务。
  image:
    src: /codial-workbench.svg
    alt: Codial 跨工程工作台示意图
  actions:
    - theme: brand
      text: 快速开始
      link: /guide/
    - theme: alt
      text: 查看功能
      link: /guide/architecture
    - theme: alt
      text: GitHub
      link: https://github.com/dustporridge/codial
features:
  - icon: ▦
    title: 分散工程，一个工作区
    details: 前端、应用后端、计算服务和采集服务分别登记，不必合并仓库；工程树单独看，项目工作台一起看协作关系。
    link: /guide/#第一次使用
    linkText: 从工作区开始
  - icon: ◎
    title: 从方法追一个功能
    details: 静态扫描提取类型、方法、引用与调用点。选中方法后在画布上高亮路径，用精简、标准、完整三档控制细节。
    link: /guide/architecture#关系画布与项目工作台
    linkText: 查看画布
  - icon: ◈
    title: L0–L5 分层理解
    details: 从源码事实、基础分类、功能链路、业务模块、跨工程契约，逐层上升到业务域；证据不足时保留未分类和歧义。
    link: /guide/architecture#l0l5-六个层级
    linkText: 了解分层
  - icon: ✦
    title: Agent 带着工程上下文工作
    details: 通过 ACP 接入本机 Agent，通过 MCP 提供工程事实、规划与 Spec 工具。分类、模块和业务域可增量同步，人工锁定项受保护。
    link: /guide/agent
    linkText: 了解 Agent 接入
  - icon: ❏
    title: Spec 可追踪、可验收
    details: FR、AC、任务与节点用编号串联，系统检查覆盖缺口；任务完成才能提审，每项验收标准都要填写人工验证证据。
    link: /guide/spec
    linkText: 了解 Spec
  - icon: ◐
    title: 对着真实组件讨论界面
    details: 适配的 Vite + Vue 3 / React 工程可预览本地组件、调整 Props 与视口、截图和批注；也可迭代 Agent 生成的交互原型。
    link: /guide/ui
    linkText: 查看 UI 设计模式
---

<div class="codial-home">
  <section class="codial-section codial-intro">
    <p class="codial-eyebrow">先看一个真实问题</p>
    <h2>页面说“取消成功”，后台真的停了吗？</h2>
    <p class="codial-lead">前端能证明请求发出了，应用服务能告诉你请求转给了谁，继续看计算服务，可能只找到“记录取消请求”。这时真正需要讨论的是：用户看到的“成功”，究竟表示已收到请求，还是任务已经停止？</p>
    <div class="codial-compare">
      <div>
        <span>源码能告诉我们的</span>
        <strong>取消请求经过哪些页面、接口和方法</strong>
        <p>Codial 根据声明、调用和 HTTP 契约证据，还原可识别的跨工程关系，并能回到具体代码位置。</p>
      </div>
      <div class="is-codial">
        <span>还需要验证的</span>
        <strong>工作进程何时退出，刷新后状态是否一致</strong>
        <p>静态分析不冒充运行时监控。把“取消中”和“已取消”分别写进验收标准，再用测试与运行证据确认。</p>
      </div>
    </div>
  </section>

  <section class="codial-section">
    <p class="codial-eyebrow">适合谁</p>
    <h2>从接手系统，到判断 Agent 是否真的做完</h2>
    <div class="codial-status-grid">
      <div><strong>刚接手系统的开发者</strong><p>几个仓库先读哪个？从项目工作台选业务域，再下钻到模块和方法。</p></div>
      <div><strong>负责跨端改动的工程师</strong><p>对照发送请求的方法、接收接口和下游调用，确认一次操作经过哪些服务。</p></div>
      <div><strong>使用编码 Agent 的团队</strong><p>从验收标准找到对应任务、涉及节点和待补证据，不只听 Agent 说“已完成”。</p></div>
      <div><strong>前端与产品人员</strong><p>切换真实组件的示例数据，在具体状态和元素上标注究竟要改什么。</p></div>
    </div>
  </section>

  <section class="codial-section">
    <p class="codial-eyebrow">L0–L5 分层理解</p>
    <h2>从一行调用，逐层看到整个业务系统</h2>
    <div class="codial-layers codial-layers-six">
      <article><b>L0</b><h3>源码事实</h3><p>声明、签名、引用与调用点，多目标保留候选。</p></article>
      <article><b>L1</b><h3>基础分类</h3><p>入口、核心、出口、数据体、支撑，证据不足可未分类。</p></article>
      <article><b>L2</b><h3>功能链路</h3><p>从触发点追到可达方法与资源出口。</p></article>
      <article><b>L3</b><h3>业务模块</h3><p>一个工程里哪些功能应该一起维护。</p></article>
      <article><b>L4</b><h3>跨工程契约</h3><p>请求方法与路径能否对应另一个工程的入口。</p></article>
      <article><b>L5</b><h3>业务域</h3><p>哪些工程的模块共同承担一项业务。</p></article>
    </div>
  </section>

  <section class="codial-section">
    <p class="codial-eyebrow">工作流</p>
    <h2>先读懂，再规划，最后逐项验收</h2>
    <ol class="codial-steps">
      <li><b>01</b><h3>导入工程</h3><p>把相关仓库登记进同一工作区，在本机扫描；第一次使用不必先登录 Agent。</p></li>
      <li><b>02</b><h3>追踪功能</h3><p>从业务域和模块下钻到方法，核对调用路径与跨工程契约证据。</p></li>
      <li><b>03</b><h3>创建 Spec</h3><p>用 <code>/spec-create</code> 关联真实节点，先写目标、范围、验收标准和非目标。</p></li>
      <li><b>04</b><h3>实施与验收</h3><p>用 <code>/spec-run</code> 推进任务、<code>/spec-check</code> 查缺口，最终由人填写证据并验收。</p></li>
    </ol>
  </section>

  <section class="codial-section codial-stack">
    <div>
      <p class="codial-eyebrow">当前支持</p>
      <h2>面向真实多工程仓库</h2>
      <p>Java / Spring、MyBatis，TypeScript、JavaScript / Vue 3，以及 Python / FastAPI、SQLAlchemy 都有针对性的解析与框架线索。不同语言的解析深度有差异，动态地址、代理改写和多候选关系可能暂时无法确认。</p>
    </div>
    <div class="codial-tags" aria-label="支持的语言与框架">
      <span>Java</span><span>Spring</span><span>MyBatis</span>
      <span>TypeScript</span><span>JavaScript</span><span>Vue 3</span><span>React</span>
      <span>Python</span><span>FastAPI</span><span>SQLAlchemy</span>
    </div>
  </section>

  <section class="codial-section codial-status">
    <p class="codial-eyebrow">能力边界</p>
    <h2>Preview 阶段，把能做和不能保证的都写清楚</h2>
    <div class="codial-status-grid">
      <div><strong>桌面端是主力</strong><p>Rust + GPUI 桌面端与本机 Rust 服务端；Spec 与组件设计优先在桌面端使用。</p></div>
      <div><strong>不接 Agent 也能用</strong><p>可以离线扫描、查看结构和维护 Spec；Agent 是复核、规划与实施的增强层。</p></div>
      <div><strong>静态关系不是运行时</strong><p>Codial 还原可识别的源码与契约关系，不承诺找全所有依赖，也不监控每次调用。</p></div>
      <div><strong>本地扫描，外部 Agent 另算</strong><p>扫描与工作区数据在本机；使用外部 Agent 时，发送的上下文受该 Agent 的数据规则约束。</p></div>
    </div>
  </section>

  <section class="codial-cta">
    <div>
      <h2>找一个你熟悉的功能，看看它经过哪些工程</h2>
      <p>当前以源码运行为主，MIT 开源。先导入工程、完成扫描，再决定是否接入 Agent。</p>
    </div>
    <div class="codial-cta-actions">
      <a class="codial-button is-brand" href="/guide/">快速开始</a>
      <a class="codial-button" href="https://github.com/dustporridge/codial">查看源码</a>
    </div>
  </section>
</div>

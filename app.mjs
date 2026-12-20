import { installMotion } from './motion.mjs';
import { discoverRelease } from './release.mjs';

const zh = {
  "skip": "跳到正文",
  "navProduct": "工作台",
  "navWorkflow": "工作流程",
  "navImagery": "火星影像",
  "navDownload": "下载",
  "heroEyebrow": "行星影像分析",
  "pofDefinition": "行星影像分析",
  "heroTitle1": "行星地貌制图。",
  "heroDescription": "用分割描出边界，用识别定位目标。<br>在地图上圈定研究区，逐一审核结果。",
  "heroCta": "下载 Windows 版",
  "explore": "探索工作台",
  "productEyebrow": "01 / 工作台",
  "productTitle": "在地图上划定研究区，<br>审核并导出成果。",
  "productIntro": "选定区域后，在原始影像上分割或识别。跨图幅合并结果，逐一核对地貌目标。",
  "tabAnnotate": "成果审核",
  "tabTrain": "模型设置",
  "tabPredict": "批量识别",
  "annotateTitle": "对照原图，逐一核实。",
  "annotateDescription": "选择候选目标，检查轮廓，按 A 确认、D 排除、R 恢复待审核。只导出已确认的目标。",
  "annotateNote": "示例工程 · 模拟结果",
  "trainTitle": "设置常用模型和设备。",
  "trainDescription": "选择默认计算设备和识别模型规格。分割训练可使用纯光学影像，或加入覆盖 4 倍边长的 DEM。",
  "trainNote": "用于新建配置",
  "predictTitle": "先试一幅，再跑整批。",
  "predictDescription": "预览识别结果、查看队列进度，单独重试失败的影像。合并后可直接进入成果审核。",
  "predictNote": "示例工程 · 模拟结果",
  "cap1Title": "先看眼前的区域",
  "cap1": "浏览 CTX 和大幅 TIFF 时，先加载当前视野，再展开周围图幅。移动视野后，加载顺序跟着更新。",
  "cap2Title": "实测地形，按需加入",
  "cap2": "可选光学窗口边长 4 倍范围的 DEM 上下文，也可只用光学影像分割。",
  "cap3Title": "数据保留在本机",
  "cap3": "在自己的电脑上工作，保留项目文件。",
  "workflowEyebrow": "02 / 训练流程",
  "workflowTitle": "从影像标注<br>到模型训练。",
  "workflowDescription": "将影像和标签配对，训练 ECHO 模型，再用独立的验证影像检查结果。",
  "step1Title": "确定研究目标",
  "step1": "为一个研究目标建立工程，添加影像和标签。",
  "step2Title": "检查标签",
  "step2": "在标注画布上核对掩膜，修正目标边界。",
  "step3Title": "训练与验证",
  "step3": "在「开始训练」旁打开「数据增强」。方向探针会检查旋转影像对验证集 Dice 的影响。",
  "readManual": "阅读使用手册",
  "loopLabel": "ECHO / 训练",
  "visualCaption": "查看训练曲线和验证样例。",
  "exampleLabel": "早期训练界面 · 示例记录",
  "imageryEyebrow": "03 / 来自火星的视野",
  "imageryTitle": "从轨道，观测火星。",
  "imageryDescription": "Psyche 飞掠火星后拍摄的南极视野。<br>影像来自 NASA 任务，保留拍摄日期与原始来源。",
  "dawnDate": "火星南极 · PSYCHE 拍摄于 2026 年 5 月 15 日",
  "downloadEyebrow": "04 / 下载软件",
  "downloadDescription": "下载 Windows 版 Orbis，可选择安装包或便携包。",
  "releaseLabel": "最新正式发布",
  "downloadPanelTitle": "获取最新发布版本。",
  "releaseChecking": "正在检查最新发布版本…",
  "viewReleases": "查看发布下载",
  "allReleases": "所有版本与便携包",
  "runtimeLabel": "基础运行环境",
  "runtimeValue": "已包含，无需配置 Python。",
  "gpuLabel": "GPU 加速",
  "gpuValue": "在设置中按需下载。",
  "updatesLabel": "软件更新",
  "updatesValue": "通过 GitHub Releases 发布。",
  "downloadManual": "下载 PDF 使用手册",
  "releaseMissing": "安装包尚未在 GitHub Releases 正式发布。你可以先浏览工作台和使用手册；发布后这里会自动提供最新版下载。",
  "releaseError": "暂时无法读取下载信息，请刷新页面，或查看下方的所有版本。",
  "releaseReady": "最新正式版已就绪。选择安装包，或下载便携版。",
  "downloadInstaller": "下载 Windows 安装包",
  "downloadPortable": "下载便携版",
  "faqEyebrow": "使用前了解",
  "faqTitle": "几个常见问题。",
  "faq1Q": "必须有 GPU 吗？",
  "faq1A": "基础包可以使用 CPU。进行训练和推理时，兼容的 NVIDIA GPU 可以提升速度。GPU 运行库可在设置中下载和配置。",
  "faq2Q": "可以使用已有标签吗？",
  "faq2A": "可以打开 PNG mask 或 Shapefile 标签进行修改。在设置中选择保存格式，默认输出 PNG mask。",
  "faq3Q": "必须提供 DEM 吗？",
  "faq3A": "ECHO 的 DEM 输入是可选的。可以只使用光学影像；选择支持 DEM 的模型后，也可提供四倍边长范围的实测地形。ECHO 不生成超分或单目地形。",
  "faq4Q": "Orbis 与 NASA 有合作关系吗？",
  "faq4A": "Orbis 由南方科技大学行星与人工智能实验室（PAI）开发。首页 NASA 影像仅作为视觉背景，使用影像不代表 NASA 对本软件的认可或背书。",
  "lab": "南方科技大学 · 行星与人工智能实验室 PAI 开发",
  "manual": "使用手册",
  "credits": "影像来源",
  "footerNote": "行星地貌制图、分割与识别。",
  "screenshotTitle": "Orbis · 界面预览",
  "screenshotNote": "审核和识别示例使用模拟数据。",
  "echoCompatibility": "原影像和标签可继续使用。启用 ECHO 前的旧版分割模型需重新训练。",
  "navAbout": "关于 Orbis",
  "navManual": "使用手册",
  "paiShort": "行星与人工智能实验室 · PAI",
  "paiName": "行星与人工智能实验室 · PAI",
  "university": "南方科技大学",
  "tabProject": "模型库",
  "projectTitle": "按用途找模型。",
  "projectDescription": "用 ECHO 分割地貌边界，用 YOLO26-OBB 识别旋转框目标，或用 ACD 查找圆形撞击坑。",
  "projectNote": "YOLO 需先使用自己的标注训练。",
  "aboutEyebrow": "03 / ECHO 分割核心",
  "aboutTitle": "ECHO。<br>从影像出发。",
  "aboutDescription": "Orbis 现采用 ECHO（Elevation-Conditioned Hierarchical Optics）分割核心。MiT-B5 光学编码器与 U 形卷积解码器直接从影像中分割任务目标，实测地形可按需加入。",
  "aboutWorkbench": "影像、标签、模型与运行记录统一保存在工程中。",
  "pofFuture": "需要逐个定位目标时，可用识别标注绘制旋转框。",
  "aboutGuide": "了解模型与 DEM 的使用方式",
  "semanticTitle": "MiT-B5 光学编码器",
  "semanticDescription": "读取影像第一波段并归一化，提取四级分辨率的层次特征。",
  "detailTitle": "U 形卷积解码器",
  "detailDescription": "逐级恢复目标轮廓，便于在原始影像上检查像素级分割结果。",
  "terrainTitle": "实测 DEM · 可选",
  "terrainDescription": "读取光学窗口边长 4 倍范围的地形，将相对高程、坡度和有效区特征注入编码器最深的两级。",
  "outputTitle": "从概率到分割结果",
  "outputDescription": "默认提供预览、mask 和地理矢量。大体积 TIFF 按需保存，多幅结果可合并成一个 Shapefile。",
  "terrainNote": "4 倍指 DEM 覆盖范围，不是超分辨率；ECHO 不生成地形。尺度选择受训练采样与有效验证上下文限制，不保证未见尺度上的效果。",
  "scaleTitle": "让数据决定推理尺度。",
  "scaleDescription": "训练时采样不同大小的原图窗口，在独立验证区域比较单尺度与金字塔方案，将选定窗口和融合权重随模型保存，供推理直接使用。",
  "manualFeatureTitle": "图文使用手册",
  "manualFeatureDescription": "从安装、标注，到训练与推理，按模块查看操作说明。",
  "openTutorial": "查看教程",
  "navTutorial": "快速教程",
  "tutorialEyebrow": "快速教程 / 火星 CTX 影像",
  "tutorialTitle": "用火星方山练一遍。",
  "tutorialIntro": "以下为早期版本录制的操作示例，当前界面和操作请参考 Orbis 手册。",
  "tutorialPlay": "开始本章",
  "tutorialClose": "返回官网",
  "tutorialOpen": "打开完整教程",
  "tutorialNote": "录制流程演示 · 结果仅作示例 · 当前核心：ECHO",
  "lessonAnnotation": "标注",
  "lessonAnnotationDetail": "描出方山轮廓，保存为 mask。",
  "lessonTraining": "训练",
  "lessonTrainingDetail": "配对影像与标签，启动训练并查看曲线。",
  "lessonInference": "推理",
  "lessonInferenceDetail": "批量运行，检查分割结果和输出文件。",
  "releaseVerified": "已验证版本可用，可直接下载安装包或便携版。",
  "studyLabel": "内部基准测试 / 火星纯光学影像",
  "studyTitle": "<span>ECHO 在八款模型中</span><span>排名第一</span>",
  "studyMeaning": "七项地貌分割任务的平均 Dice。ECHO 在台地、坡纹、多边形地貌等五项任务中得分最高。",
  "studyRead": "查看评分方法",
  "studyRank": "排名",
  "studyModel": "模型",
  "studyDice": "平均 Dice"
};
const english = Object.fromEntries([...document.querySelectorAll('[data-i18n]')].map(el => [el.dataset.i18n, el.innerHTML]));
Object.assign(english, {
  "echoCompatibility": "Keep your original imagery and labels. Models trained before ECHO require retraining.",
  "trainTitle": "Choose your defaults.",
  "trainDescription": "Set the compute device and the default detector size. ECHO can use optical imagery alone or add elevation over a four-times wider area.",
  "trainNote": "Defaults for new configurations",
  "predictTitle": "Test one image first.",
  "predictDescription": "Preview detections, check the queue and retry failed images. Review the merged catalog before counting objects.",
  "predictNote": "Example project · simulated results",
  "releaseMissing": "The installer has not been published on GitHub Releases yet. Explore the workbench and manual for now; the latest download will appear here when a release is published.",
  "releaseError": "Download information is temporarily unavailable. Refresh this page or view all releases below.",
  "releaseReady": "The latest stable release is ready. Choose the installer or the portable package.",
  "downloadInstaller": "Download Windows installer",
  "downloadPortable": "Download portable edition",
  "navAbout": "About Orbis",
  "navManual": "User manual",
  "paiShort": "Planetary and Artificial Intelligence Laboratory · PAI",
  "pofDefinition": "Planetary mapping",
  "paiName": "Planetary and Artificial Intelligence Laboratory · PAI",
  "university": "Southern University of Science and Technology",
  "tabProject": "Models",
  "projectTitle": "Find the right model.",
  "projectDescription": "Filter by segmentation or detection. Choose ECHO for masks, YOLO26-OBB for rotated boxes or ACD for circular craters.",
  "projectNote": "Train a YOLO variant on your labels before prediction.",
  "exampleLabel": "Earlier training interface · example run",
  "screenshotNote": "The review and detection examples use simulated data.",
  "lab": "Developed by PAI · Southern University of Science and Technology",
  "pofFuture": "For individual objects, choose Detection and draw rotated boxes.",
  "faq4A": "Orbis is developed by the Planetary and Artificial Intelligence Laboratory (PAI) at Southern University of Science and Technology. NASA imagery is credited visual context; its use does not imply NASA endorsement.",
  "openTutorial": "Explore the tutorials",
  "navTutorial": "Tutorials",
  "tutorialEyebrow": "QUICK TUTORIALS / MARS CTX",
  "tutorialTitle": "Learn with Mesa.",
  "tutorialIntro": "These earlier recordings illustrate the workflow. See the Orbis manual for current controls.",
  "tutorialPlay": "Explore lesson",
  "tutorialClose": "Back to website",
  "tutorialOpen": "Open full walkthrough",
  "tutorialNote": "Recorded workflow demonstration · Illustrative results · Current core: ECHO",
  "lessonAnnotation": "Annotation",
  "lessonAnnotationDetail": "Outline a mesa and save a mask.",
  "lessonTraining": "Training",
  "lessonTrainingDetail": "Pair data, start training and read the curves.",
  "lessonInference": "Inference",
  "lessonInferenceDetail": "Run a batch and inspect segmentation masks.",
  "releaseVerified": "Verified release available. Download the installer or portable edition directly.",
  "faq3A": "DEM is optional in ECHO. Use optical imagery alone, or choose a DEM-capable model and provide measured elevation over a four-times wider footprint. ECHO does not generate super-resolution or monocular terrain.",
  "cap1Title": "See your current view first",
  "cap1": "Explore CTX and large TIFFs. The viewer loads the visible area first, then nearby tiles, and updates priorities as you pan.",
  "cap2Title": "Measured terrain, when available",
  "cap2": "Optional DEM context over 4× the optical window’s side length. Optical-only segmentation works without it.",
  "heroDescription": "Trace boundaries or detect individual objects.<br>Train on your imagery and review results on the map.",
  "productTitle": "From a map selection<br>to a reviewed catalog.",
  "productIntro": "Draw a study area on the global map. Run segmentation or detection on the original images, then review candidates across overlapping scenes.",
  "tabAnnotate": "Review",
  "tabTrain": "Settings",
  "tabPredict": "Detection",
  "annotateTitle": "Inspect each candidate.",
  "annotateDescription": "Check the original image and outline side by side with the candidate list. Accept or exclude objects before exporting a GeoPackage.",
  "annotateNote": "Example project · simulated results",
  "step1": "Create a project for one target and add your images.",
  "aboutWorkbench": "A project keeps your imagery, labels, models and run history together.",
  "footerNote": "Planetary mapping, segmentation and detection.",
  "downloadDescription": "Orbis for Windows. Install the desktop app or unpack the portable build."
});
let language = 'en';
try { if (localStorage.getItem('pof-site-language') === 'zh') language = 'zh'; } catch {}
let releaseState = 'checking';
let release = null;
let selectedView = 'annotate';
const byId = id => document.getElementById(id);
const text = key => (language === 'zh' ? zh[key] : english[key]) || english[key] || key;
function translate() {
 document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
 document.querySelectorAll('[data-i18n]').forEach(el => { el.innerHTML = text(el.dataset.i18n); });
 byId('language').textContent = language === 'zh' ? 'EN' : '中文';
 byId('language').setAttribute('aria-label', language === 'zh' ? 'Switch to English' : '切换为中文');
 document.querySelectorAll('[data-manual-link]').forEach(a => a.href = (language === 'zh' ? 'manual/index.html' : 'manual/en.html') + (a.dataset.manualAnchor ? `#${a.dataset.manualAnchor}` : ''));
  document.querySelectorAll('[data-manual-download]').forEach(a => a.href = `manual/Orbis-Manual-${language.toUpperCase()}.pdf`);
  document.title = language === 'zh' ? 'Orbis — 行星影像工作台' : 'Orbis — Planetary mapping, segmentation and detection';
 renderView(true); renderRelease(); renderTutorial();
}
byId('language').addEventListener('click', () => { language = language === 'en' ? 'zh' : 'en'; try { localStorage.setItem('pof-site-language', language); } catch {} translate(); });
const views = {
 annotate: { src:'assets/orbis-review.png', alt:'Orbis candidate review', number:'01' },
 project: { src:'assets/orbis-models.png', zh:'assets/orbis-models-zh.png', alt:'Orbis model library', number:'02' },
 train: { src:'assets/orbis-settings-en.png', zh:'assets/orbis-settings.png', alt:'Orbis model and compute settings', number:'03' },
 predict: { src:'assets/orbis-detection.png', alt:'Orbis detection queue', number:'04' }
};
let imageRequest = 0;
function renderView(changeImage = true) {
 const view = {...views[selectedView]};
 if (language === "zh" && view.zh) view.src = view.zh;
 if (changeImage) {
  const request = ++imageRequest;
  const target = byId('product-image');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { target.src = view.src; target.alt = view.alt; }
  else {
   const preload = new Image(); preload.src = view.src;
   byId('product-enlarge').setAttribute('aria-busy','true');
   preload.decode().then(() => {
    if (request !== imageRequest) return;
    target.getAnimations().forEach(a=>a.cancel());
    target.src = view.src; target.alt = view.alt;
    target.animate([{opacity:.25,transform:'translateY(12px) scale(.99)'},{opacity:1,transform:'translateY(0) scale(1)'}],{duration:450,easing:'cubic-bezier(.16,1,.3,1)'});
   }).catch(()=>{}).finally(()=>{if (request === imageRequest) byId('product-enlarge').removeAttribute('aria-busy');});
  }
 }
 document.querySelectorAll('[data-view]').forEach(button => { const active = button.dataset.view === selectedView; button.setAttribute('aria-selected', String(active)); button.tabIndex = active ? 0 : -1; });
 byId('product-panel').setAttribute('aria-labelledby', `tab-${selectedView}`);
 byId('view-title').textContent = text(`${selectedView}Title`);
 byId('view-description').textContent = text(`${selectedView}Description`);
 byId('view-note').textContent = text(`${selectedView}Note`);
 byId('stage-count').textContent = `${view.number} — 04`;
}
const tabButtons = [...document.querySelectorAll('[data-view]')];
tabButtons.forEach(button => {
 button.addEventListener('click', () => { selectedView = button.dataset.view; renderView(); });
 button.addEventListener('keydown', event => {
  let index = tabButtons.indexOf(button);
  if (event.key === 'ArrowRight') index = (index + 1) % tabButtons.length;
  else if (event.key === 'ArrowLeft') index = (index + tabButtons.length - 1) % tabButtons.length;
  else if (event.key === 'Home') index = 0;
  else if (event.key === 'End') index = tabButtons.length - 1;
  else return;
  event.preventDefault(); tabButtons[index].click(); tabButtons[index].focus();
 });
});
const dialog = byId('image-dialog');
byId('product-enlarge').addEventListener('click', () => { byId('dialog-image').src = byId('product-image').src; byId('dialog-image').alt = views[selectedView].alt; dialog.showModal(); });
document.querySelectorAll('[data-preview]').forEach(button => button.addEventListener('click',()=>{ byId('dialog-image').src=button.dataset.preview; byId('dialog-image').alt=button.querySelector('img').alt; dialog.showModal(); }));
byId('close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });

const menuButton = document.querySelector('.menu-button');
menuButton.addEventListener('click', () => { const open = menuButton.getAttribute('aria-expanded') === 'true'; menuButton.setAttribute('aria-expanded', String(!open)); byId('mobile-nav').hidden = open; });
byId('mobile-nav').querySelectorAll('a').forEach(link => link.addEventListener('click', () => { byId('mobile-nav').hidden = true; menuButton.setAttribute('aria-expanded','false'); }));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && !byId('mobile-nav').hidden) { byId('mobile-nav').hidden = true; menuButton.setAttribute('aria-expanded','false'); menuButton.focus(); } });
const header = document.querySelector('.site-header');
let scrollPending = false;
window.addEventListener('scroll', () => { if (!scrollPending) { scrollPending = true; requestAnimationFrame(() => { header.classList.toggle('is-fixed', scrollY > 70);
 if (!matchMedia('(prefers-reduced-motion: reduce)').matches && !byId('tutorial-dialog').open) {
  const poster = byId('tutorial-poster');
  const box = poster.getBoundingClientRect();
  if (box.bottom > 0 && box.top < innerHeight) {
   poster.style.setProperty('--poster-offset', `${Math.max(-14, Math.min(14, (innerHeight / 2 - box.top - box.height / 2) * .035))}px`);
  }
 } scrollPending = false; }); } }, { passive:true });
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
 document.documentElement.classList.add('motion-ready');
 const observer = new IntersectionObserver(entries => { entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }); }, { threshold:.08 });
 document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}
function renderRelease() {
 const statusKey = { checking:'releaseChecking',missing:'releaseMissing',error:'releaseError',ready:'releaseReady',snapshot:'releaseVerified' }[releaseState];
 byId('release-status').textContent = text(statusKey);
 byId('release-version').textContent = release?.version || 'GitHub Releases';
 byId('installer-label').textContent = text('downloadInstaller');
 const primary=release?.installer || release?.portable;
 document.querySelectorAll('[data-installer-link]').forEach(link=>{
  if(primary) {link.href=primary.browser_download_url;link.removeAttribute('aria-disabled');}
  else if(releaseState!=='checking') {link.removeAttribute('href');link.setAttribute('aria-disabled','true');}
 });
 if (primary) {
  byId('installer-label').textContent=text(release.installer?'downloadInstaller':'downloadPortable');
  const size = Number(primary.size);
  if (size > 0) byId('installer-label').textContent += ` · ${(size / 1048576).toFixed(0)} MB`;
 }
 if (release?.portable) { byId('portable-download').href = release.portable.browser_download_url; byId('portable-download').firstElementChild.textContent = text('downloadPortable'); }
}
const lessons = {
 annotation: { title:'lessonAnnotation', poster:'tutorial-annotation.webp' },
 training: { title:'lessonTraining', poster:'training.webp' },
 inference: { title:'lessonInference', poster:'tutorial-inference-mesa.webp' }
};
let currentLesson = 'annotation';
let tutorialFrame = null;
const chapterButtons = [...document.querySelectorAll('[data-lesson]')];
const tutorialPlay = byId('tutorial-play');
const tutorialPoster = byId('tutorial-poster');
const tutorialClose = byId('tutorial-close');
const tutorialScreen = byId('tutorial-screen');
const tutorialDialog = byId('tutorial-dialog');
const tutorialTheater = document.querySelector('.tutorial-theater');
const tutorialHome = tutorialTheater.parentElement;
const tutorialNextSibling = tutorialTheater.nextElementSibling;


function lessonURL(embedded = false) {
 const url = new URL('assets/tutorial/index.html', location.href);
 url.search = new URLSearchParams({chapter:currentLesson, lang:language, guided:'1', v:'workflows-0341'}).toString();
 if (embedded) {
  url.searchParams.set('embed', '1');
  url.searchParams.set('autoplay', '1');
 }
 return url.href;
}

function renderTutorial() {
 const lesson = lessons[currentLesson];
 const poster = byId('tutorial-image');
 const posterURL = `assets/${lesson.poster}`;
 if (poster.getAttribute('src') !== posterURL) poster.src = posterURL;
 poster.alt = text(lesson.title);
 byId('tutorial-dialog-title').textContent = text(lessons[currentLesson].title);
 byId('tutorial-dismiss').setAttribute('aria-label', language === 'zh' ? '关闭教程' : 'Close tutorial');
 document.querySelectorAll('[data-dialog-lesson]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.dialogLesson === currentLesson)));
 chapterButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lesson === currentLesson)));
 byId('tutorial-note').textContent = text('tutorialNote');
 tutorialPlay.href = byId('tutorial-open').href = lessonURL();
 if (tutorialFrame) {
  tutorialFrame.title = `Orbis · ${text(lesson.title)}`;
  if (tutorialFrame.src !== lessonURL(true)) tutorialFrame.src = lessonURL(true);
 }
}

function closeTutorial() {
 tutorialFrame?.remove();
 tutorialFrame = null;
 tutorialPoster.hidden = false;
 tutorialClose.hidden = true;
 if (tutorialDialog.open) tutorialDialog.close();
 tutorialHome.insertBefore(tutorialTheater, tutorialNextSibling);
}

tutorialPlay.addEventListener('click', event => {
 if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
 event.preventDefault();
 byId('tutorial-dialog-body').append(tutorialTheater);
 tutorialDialog.showModal();
 tutorialFrame = document.createElement('iframe');
 tutorialFrame.src = lessonURL(true);
 tutorialFrame.title = `Orbis · ${text(lessons[currentLesson].title)}`;
 tutorialFrame.allowFullscreen = true;
 tutorialScreen.append(tutorialFrame);
 tutorialPoster.hidden = true;
 tutorialClose.hidden = true;
 tutorialFrame.focus();
});
tutorialClose.addEventListener('click', () => {
 closeTutorial();
 tutorialPlay.focus();
});
window.addEventListener('message', event => {
 if (event.origin !== location.origin || event.source !== tutorialFrame?.contentWindow) return;
 if (event.data?.type === 'pof-tutorial-close') closeTutorial();
 if (event.data?.type === 'pof-tutorial-next-chapter') {
  const lessonOrder = Object.keys(lessons);
  const nextLesson = lessonOrder[lessonOrder.indexOf(currentLesson) + 1];
  if (nextLesson && event.data.chapter === nextLesson) {
   currentLesson = nextLesson;
   renderTutorial();
  }
 }
});
byId('tutorial-dismiss').addEventListener('click', closeTutorial);
tutorialDialog.addEventListener('close', () => {
 if (tutorialFrame) closeTutorial();
 tutorialPlay.focus();
});
document.querySelector('.tutorial-dialog-brand').addEventListener('click', event => {
 event.preventDefault();
 closeTutorial();
});
document.querySelectorAll('[data-dialog-lesson]').forEach(button => button.addEventListener('click', () => {
 if (currentLesson === button.dataset.dialogLesson) return;
 currentLesson = button.dataset.dialogLesson;
 renderTutorial();
}));
chapterButtons.forEach(button => button.addEventListener('click', () => {
 if (currentLesson === button.dataset.lesson) return;
 closeTutorial();
 currentLesson = button.dataset.lesson;
 renderTutorial();
}));
if ('IntersectionObserver' in window) {
 const visibility = new IntersectionObserver(([entry]) => {
  if (!entry.isIntersecting && !tutorialDialog.open) tutorialFrame?.contentWindow?.__POF_PREVIEW?.pause();
 });
 visibility.observe(tutorialScreen);
}

translate();
async function loadRelease() {
 const show=value=>{release=value;releaseState=value.source==='snapshot'?'snapshot':'ready';renderRelease();};
 const selected=await discoverRelease({onSnapshot:show});
 if(selected)show(selected);else releaseState='error';
 renderRelease();
}
loadRelease();

installMotion();

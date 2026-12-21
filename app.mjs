import { installMotion } from './motion.mjs';
import { discoverRelease } from './release.mjs';

const zh = {
  "guideDesc": "用示例工程学会圈定研究区、修正漏检、绘制剖面和核对精度。",
  "guide044": "打开 0.4.4 图文教程 →",
  "quickStart": "0.4.4 图文教程",
  "quickTrain": "训练指南",
  "quickCompare": "八款模型对比",
  "tutorialEntry": "操作教程",
  "tutorialHint": "新版图文指南与早期交互演示",
  "workflowEntry": "模型训练",
  "workflowHint": "准备数据、标注与验证",
  "aboutEntry": "ECHO 分割模型",
  "aboutHint": "模型结构与地形输入",
  "comparisonEntry": "模型对比",
  "comparisonHint": "8 款模型 · 7 项任务 · 平均 Dice",
  "faqEntry": "常见问题",
  "faqHint": "硬件与数据要求",
  "legacyManual": "POF 0.3.43 手册 · PDF",
  "skip": "跳到正文",
  "navProduct": "工作台",
  "navWorkflow": "模型训练",
  "navImagery": "火星影像",
  "navDownload": "下载",
  "heroEyebrow": "行星影像分析",
  "pofDefinition": "行星遥感  /  0.4.4 预览",
  "heroTitle1": "Orbis",
  "heroDescription": "标注轨道影像，绘制行星地貌图。",
  "heroCta": "下载 Windows 版",
  "explore": "预览工作台",
  "productEyebrow": "界面预览  /  0.4.4",
  "productTitle": "工作台预览",
  "productIntro": "在全球地图上圈出研究区，批量识别地貌，逐一核对结果。",
  "tabAnnotate": "成果审核",
  "tabTrain": "模型设置",
  "tabPredict": "批量识别",
  "annotateTitle": "成果审核",
  "annotateDescription": "在全球地图上圈出研究区，批量识别地貌。逐一核对边界后，将确认的目标导出为 GeoPackage。",
  "annotateNote": "示例工程 · 模拟结果",
  "trainTitle": "模型与计算",
  "trainDescription": "选择默认计算设备和识别模型规格。分割训练可使用纯光学影像，或加入覆盖 4 倍边长的 DEM。",
  "trainNote": "用于新建配置",
  "predictTitle": "批量识别",
  "predictDescription": "预览识别结果、查看队列进度，单独重试失败的影像。合并后可直接进入成果审核。",
  "predictNote": "示例工程 · 模拟结果",
  "cap1Title": "视野优先加载",
  "cap1": "浏览 CTX 和大幅 TIFF 时，先加载当前视野，再展开周围图幅。移动视野后，加载顺序跟着更新。",
  "cap2Title": "地形数据",
  "cap2": "可选光学窗口边长 4 倍范围的 DEM 上下文，也可只用光学影像分割。",
  "cap3Title": "本地计算",
  "cap3": "在自己的电脑上工作，保留项目文件。",
  "workflowEyebrow": "分割工作流程",
  "workflowTitle": "分割模型训练",
  "workflowDescription": "训练 ECHO 需要光学影像和对应的标注。高程数据可选。",
  "step1Title": "新建工程",
  "step1": "为一个研究目标建立工程，添加影像和标签。",
  "step2Title": "检查标注",
  "step2": "在标注画布上核对掩膜，修正目标边界。",
  "step3Title": "训练与验证",
  "step3": "用未参加训练的影像检查边界和 Dice。开启数据增强后，方向探针会测试旋转对验证结果的影响。",
  "readManual": "阅读使用手册",
  "loopLabel": "ECHO / 训练",
  "visualCaption": "查看训练曲线和验证样例。",
  "exampleLabel": "早期训练界面 · 示例记录",
  "dawnDate": "火星南极 · PSYCHE 拍摄于 2026 年 5 月 15 日",
  "downloadEyebrow": "下载与文档",
  "downloadDescription": "当前公开下载为 POF Workbench 0.3.43。下方教程演示 Orbis 0.4.4 测试版，包含新版识别、区域审核和科研分析。",
  "releaseLabel": "最新正式发布",
  "downloadPanelTitle": "POF Workbench",
  "releaseChecking": "正在检查正式版…",
  "viewReleases": "查看发布下载",
  "allReleases": "版本记录",
  "runtimeLabel": "基础运行环境",
  "runtimeValue": "已包含，无需配置 Python。",
  "gpuLabel": "GPU 加速",
  "gpuValue": "在设置中按需下载。",
  "updatesLabel": "软件更新",
  "updatesValue": "通过 GitHub Releases 发布。",
  "downloadManual": "Orbis 0.4.1 手册 · PDF",
  "releaseMissing": "安装包尚未在 GitHub Releases 正式发布。你可以先浏览工作台和使用手册；发布后这里会自动提供最新版下载。",
  "releaseError": "暂时无法读取下载信息，请刷新页面，或查看下方的所有版本。",
  "releaseReady": "选择安装包，或解压便携版直接运行。",
  "downloadInstaller": "下载安装包",
  "downloadPortable": "下载便携版",
  "faqEyebrow": "使用帮助",
  "faqTitle": "常见问题",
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
  "footerNote": "行星遥感工作台",
  "screenshotTitle": "Orbis · 界面预览",
  "screenshotNote": "审核和识别示例使用模拟数据。",
  "echoCompatibility": "旧版分割权重升级至 ECHO 后需要重新训练。影像与标注可以继续使用。",
  "navAbout": "ECHO 模型",
  "navManual": "使用手册",
  "paiShort": "行星与人工智能实验室 · PAI",
  "paiName": "行星与人工智能实验室 · PAI",
  "university": "南方科技大学",
  "tabProject": "模型库",
  "projectTitle": "模型库",
  "projectDescription": "用 ECHO 分割地貌边界，用 YOLO26-OBB 识别旋转框目标，或用 ACD 查找圆形撞击坑。",
  "projectNote": "YOLO 需先使用自己的标注训练。",
  "aboutEyebrow": "分割模型",
  "aboutTitle": "ECHO",
  "aboutDescription": "ECHO 从光学影像提取地貌边界。如果有实测高程数据，还能利用目标周围的地形来辅助分割。",
  "aboutWorkbench": "训练时可以选择纯光学影像，或同时输入光学影像与 DEM。",
  "pofFuture": "需要统计独立目标时，可在新版中使用旋转框识别。",
  "aboutGuide": "了解模型与 DEM 的使用方式",
  "semanticTitle": "MiT-B5 光学编码器",
  "semanticDescription": "读取影像第一波段并归一化，提取四级分辨率的层次特征。",
  "detailTitle": "U 形卷积解码器",
  "detailDescription": "逐级恢复目标轮廓，便于在原始影像上检查像素级分割结果。",
  "terrainTitle": "实测 DEM · 可选",
  "terrainDescription": "读取光学窗口边长 4 倍范围的地形，将相对高程、坡度和有效区特征注入编码器最深的两级。",
  "outputTitle": "分割结果",
  "outputDescription": "默认提供预览、mask 和地理矢量。大体积 TIFF 按需保存，多幅结果可合并成一个 Shapefile。",
  "terrainNote": "4 倍指 DEM 覆盖范围，不是超分辨率；ECHO 不生成地形。尺度选择受训练采样与有效验证上下文限制，不保证未见尺度上的效果。",
  "scaleTitle": "让数据决定推理尺度。",
  "scaleDescription": "训练时采样不同大小的原图窗口，在独立验证区域比较单尺度与金字塔方案，将选定窗口和融合权重随模型保存，供推理直接使用。",
  "manualFeatureTitle": "Orbis 0.4.4 图文教程",
  "manualFeatureDescription": "18 个操作示例，配有中英文界面截图。",
  "openTutorial": "查看教程",
  "navTutorial": "教程",
  "tutorialEyebrow": "快速教程  /  火星 CTX",
  "tutorialTitle": "火星台地标注与分割",
  "tutorialIntro": "下方演示使用早期版本，练习火星台地标注、训练和推理。",
  "tutorialPlay": "开始本章",
  "tutorialClose": "返回官网",
  "tutorialOpen": "打开完整教程",
  "tutorialNote": "早期版本演示 · 火星 CTX",
  "lessonAnnotation": "标注",
  "lessonAnnotationDetail": "描出方山轮廓，保存为 mask。",
  "lessonTraining": "训练",
  "lessonTrainingDetail": "配对影像与标签，启动训练并查看曲线。",
  "lessonInference": "推理",
  "lessonInferenceDetail": "批量运行，检查分割结果和输出文件。",
  "releaseVerified": "可下载安装包，或解压便携版直接运行。",
  "studyLabel": "内部对比  /  火星纯光学影像",
  "studyTitle": "ECHO 平均 Dice 排名第一",
  "studyMeaning": "8 款模型在 7 项地貌分割任务上的平均 Dice。ECHO 在台地、坡纹、多边形地貌等 5 项任务中得分最高。",
  "studyRead": "查看评分方法",
  "studyRank": "排名",
  "studyModel": "模型",
  "studyDice": "平均 Dice",
  "downloadTitle": "下载 Windows 版"
};
const english = Object.fromEntries([...document.querySelectorAll('[data-i18n]')].map(el => [el.dataset.i18n, el.innerHTML]));
Object.assign(english, {
  "echoCompatibility": "Keep your original imagery and labels. Models trained before ECHO require retraining.",
  "trainTitle": "Models and compute",
  "trainDescription": "Set the compute device and the default detector size. ECHO can use optical imagery alone or add elevation over a four-times wider area.",
  "trainNote": "Defaults for new configurations",
  "predictTitle": "Batch detection",
  "predictDescription": "Preview detections, check the queue and retry failed images. Review the merged catalog before counting objects.",
  "predictNote": "Example project · simulated results",
  "releaseMissing": "The installer has not been published on GitHub Releases yet. Explore the workbench and manual for now; the latest download will appear here when a release is published.",
  "releaseError": "Download information is temporarily unavailable. Refresh this page or view all releases below.",
  "releaseReady": "Run the installer or unzip the portable edition.",
  "downloadInstaller": "Download installer",
  "downloadPortable": "Portable edition",
  "navAbout": "ECHO model",
  "navManual": "User manual",
  "paiShort": "Planetary and Artificial Intelligence Laboratory · PAI",
  "pofDefinition": "Planetary mapping  /  0.4.4 preview",
  "paiName": "Planetary and Artificial Intelligence Laboratory · PAI",
  "university": "Southern University of Science and Technology",
  "tabProject": "Models",
  "projectTitle": "Model library",
  "projectDescription": "Filter by segmentation or detection. Choose ECHO for masks, YOLO26-OBB for rotated boxes or ACD for circular craters.",
  "projectNote": "Train a YOLO variant on your labels before prediction.",
  "exampleLabel": "Earlier training interface · example run",
  "screenshotNote": "The review and detection examples use simulated data.",
  "lab": "Developed by PAI · Southern University of Science and Technology",
  "pofFuture": "In the preview, use rotated boxes to locate individual objects.",
  "faq4A": "Orbis is developed by the Planetary and Artificial Intelligence Laboratory (PAI) at Southern University of Science and Technology. NASA imagery is credited visual context; its use does not imply NASA endorsement.",
  "openTutorial": "Explore the tutorials",
  "navTutorial": "Tutorials",
  "tutorialEyebrow": "Quick tutorials  /  Mars CTX",
  "tutorialTitle": "Mapping Martian mesas",
  "tutorialIntro": "Practice mapping Martian mesas in the earlier interface below.",
  "tutorialPlay": "Explore lesson",
  "tutorialClose": "Back to website",
  "tutorialOpen": "Open full walkthrough",
  "tutorialNote": "Earlier version · Mars CTX",
  "lessonAnnotation": "Annotation",
  "lessonAnnotationDetail": "Outline a mesa and save a mask.",
  "lessonTraining": "Training",
  "lessonTrainingDetail": "Pair data, start training and read the curves.",
  "lessonInference": "Inference",
  "lessonInferenceDetail": "Run a batch and inspect segmentation masks.",
  "releaseVerified": "Run the installer or unzip the portable edition.",
  "faq3A": "DEM is optional in ECHO. Use optical imagery alone, or choose a DEM-capable model and provide measured elevation over a four-times wider footprint. ECHO does not generate super-resolution or monocular terrain.",
  "cap1Title": "See your current view first",
  "cap1": "Explore CTX and large TIFFs. The viewer loads the visible area first, then nearby tiles, and updates priorities as you pan.",
  "cap2Title": "Measured terrain, when available",
  "cap2": "Optional DEM context over 4× the optical window’s side length. Optical-only segmentation works without it.",
  "heroDescription": "Annotate orbital images and map planetary landforms.",
  "productTitle": "Workspace preview",
  "productIntro": "Draw a rectangle or polygon on the global map. Orbis crops the original images to your selection and merges predictions across scenes.",
  "tabAnnotate": "Review",
  "tabTrain": "Settings",
  "tabPredict": "Detection",
  "annotateTitle": "Candidate review",
  "annotateDescription": "Draw a study area on the global map, run detection and review each outline. Export confirmed features to a GeoPackage.",
  "annotateNote": "Example project · simulated results",
  "step1": "Create a project for one target and add your images.",
  "aboutWorkbench": "Train on optical imagery alone or pair it with a digital elevation model (DEM).",
  "footerNote": "Planetary mapping for Windows",
  "downloadDescription": "The public download is POF Workbench 0.3.43. The guide previews detection, regional review and survey tools in the Orbis 0.4.4 test build.",
  "productEyebrow": "Workspace  /  0.4.4 preview",
  "workflowEyebrow": "Segmentation workflow",
  "workflowTitle": "Segmentation training",
  "workflowDescription": "Train ECHO on optical images and matching labels. Elevation data is optional.",
  "aboutEyebrow": "About Orbis  /  Segmentation",
  "aboutTitle": "ECHO",
  "aboutDescription": "ECHO learns terrain boundaries from optical images. Measured elevation can help the model interpret the landscape surrounding each target.",
  "studyTitle": "ECHO ranks first by mean Dice",
  "studyLabel": "Internal benchmark  /  Mars optical imagery",
  "studyMeaning": "Eight models were tested on seven segmentation tasks. ECHO led on five, including mesas, slope streaks and polygons.",
  "downloadTitle": "Windows downloads",
  "downloadPanelTitle": "POF Workbench",
  "downloadEyebrow": "Downloads & documentation",
  "manualFeatureTitle": "Orbis 0.4.4 field guide",
  "manualFeatureDescription": "18 worked examples with screenshots in English and Chinese.",
  "downloadManual": "Orbis 0.4.1 manual · PDF",
  "releaseChecking": "Windows installer · v0.3.43",
  "allReleases": "Release history",
  "faqEyebrow": "Support",
  "faqTitle": "Common questions",
  "step3Title": "Validate on new images",
  "step3": "Check boundaries and Dice on held-out images. With augmentation enabled, the orientation probe tests how rotation affects validation Dice.",
  "heroTitle1": "Orbis",
  "outputTitle": "Segmentation outputs"
});
let language = navigator.language.startsWith('zh') ? 'zh' : 'en';
try { const saved = localStorage.getItem('pof-site-language'); if (['en','zh'].includes(saved)) language=saved; } catch {}
let releaseState = 'checking';
let release = null;
let selectedView = 'annotate';
const byId = id => document.getElementById(id);
const text = key => (language === 'zh' ? zh[key] : english[key]) || english[key] || key;
function translate() {
 document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
 document.querySelectorAll('[data-i18n]').forEach(el => { el.innerHTML = text(el.dataset.i18n); });
 const cn=language==='zh';
 byId('product-enlarge').setAttribute('aria-label',cn?'放大工作台截图':'Enlarge workspace screenshot');
 byId('close-dialog').setAttribute('aria-label',cn?'关闭预览':'Close preview');
 document.querySelector('.view-tabs').setAttribute('aria-label',cn?'工作台预览':'Product views');
 document.querySelector('.menu-button').setAttribute('aria-label',cn?'主菜单':'Main menu');
 byId('language').textContent = language === 'zh' ? 'EN' : '中文';
 byId('language').setAttribute('aria-label', language === 'zh' ? 'Switch to English' : '切换为中文');
 document.querySelectorAll('[data-field-guide]').forEach(a => a.href = 'manual/guide-' + language + '.html');
 document.querySelectorAll('[data-manual-link]').forEach(a => a.href = (language === 'zh' ? 'manual/index.html' : 'manual/en.html') + (a.dataset.manualAnchor ? `#${a.dataset.manualAnchor}` : ''));
 document.querySelectorAll('[data-legacy-download]').forEach(a => a.href = `manual/POF-Workbench-Manual-${language.toUpperCase()}.pdf`);
 document.querySelectorAll('[data-manual-download]').forEach(a => a.href = `manual/Orbis-Manual-${language.toUpperCase()}.pdf`);
  document.title = language === 'zh' ? 'Orbis — 行星影像工作台' : 'Orbis — Planetary mapping, segmentation and detection';
 renderView(true); renderRelease(); renderTutorial();
}
byId('language').addEventListener('click', () => { language = language === 'en' ? 'zh' : 'en'; try { localStorage.setItem('pof-site-language', language); } catch {} translate(); });
const views = {
 annotate: { src:'assets/orbis-review-en.png', zh:'assets/orbis-review.png', alt:'Orbis candidate review', number:'01' },
 project: { src:'assets/orbis-models.png', zh:'assets/orbis-models-zh.png', alt:'Orbis model library', number:'02' },
 train: { src:'assets/orbis-settings-en.png', zh:'assets/orbis-settings.png', alt:'Orbis model and compute settings', number:'03' },
 predict: { src:'assets/orbis-detection-en.png', zh:'assets/orbis-detection.png', alt:'Orbis detection queue', number:'04' }
};
let imageRequest = 0;
function renderView(changeImage = true) {
 const view = {...views[selectedView]};
 if (language === "zh" && view.zh) view.src = view.zh;
 if (changeImage) {
  const request = ++imageRequest;
  const target = byId('product-image');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { byId('product-enlarge').removeAttribute('aria-busy'); target.src = view.src; target.alt = text(selectedView + 'Title'); }
  else {
   const preload = new Image(); preload.src = view.src;
   byId('product-enlarge').setAttribute('aria-busy','true');
   preload.decode().then(() => {
    if (request !== imageRequest) return;
    target.getAnimations().forEach(a=>a.cancel());
    target.src = view.src; target.alt = text(selectedView + 'Title');
    target.animate([{opacity:.25,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0) scale(1)'}],{duration:220,easing:'cubic-bezier(.16,1,.3,1)'});
   }).catch(()=>{ if (request === imageRequest) { target.src = view.src; target.alt = text(selectedView + 'Title'); } }).finally(()=>{if (request === imageRequest) byId('product-enlarge').removeAttribute('aria-busy');});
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
byId('product-enlarge').addEventListener('click', () => { const view = views[selectedView]; byId('dialog-image').src = language === 'zh' ? view.zh || view.src : view.src; byId('dialog-image').alt = text(selectedView + 'Title'); dialog.showModal(); });
document.querySelectorAll('[data-preview]').forEach(button => button.addEventListener('click',()=>{ byId('dialog-image').src=button.dataset.preview; byId('dialog-image').alt=button.querySelector('img').alt; dialog.showModal(); }));
byId('close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });

const menuButton = document.querySelector('.menu-button');
menuButton.addEventListener('click', () => { const open = menuButton.getAttribute('aria-expanded') === 'true'; menuButton.setAttribute('aria-expanded', String(!open)); byId('mobile-nav').hidden = open; });
byId('mobile-nav').querySelectorAll('a').forEach(link => link.addEventListener('click', () => { byId('mobile-nav').hidden = true; menuButton.setAttribute('aria-expanded','false'); }));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && !byId('mobile-nav').hidden) { byId('mobile-nav').hidden = true; menuButton.setAttribute('aria-expanded','false'); menuButton.focus(); } });
// Open a linked chapter before scrolling so shared URLs also reveal the content.
function showChapter(hash) {
 const target = document.getElementById(hash.slice(1));
 if (!target?.matches('details.guide')) return;
 target.open = true;
 target.scrollIntoView({block:'start'});
}
window.addEventListener('hashchange', () => showChapter(location.hash));
document.querySelectorAll('a[href^="#"]').forEach(link => {
 link.addEventListener('click', event => {
  if (!event.defaultPrevented && link.hash === location.hash) showChapter(location.hash);
 });
});
const header = document.querySelector('.site-header');
function updateHeader() { header.classList.toggle('scrolled', scrollY > 12); }
window.addEventListener('scroll', updateHeader, {passive:true});
updateHeader();
function renderRelease() {
 const statusKey = { checking:'releaseChecking',missing:'releaseMissing',error:'releaseError',ready:'releaseReady',snapshot:'releaseVerified' }[releaseState];
 byId('release-status').textContent = text(statusKey);
 byId('release-version').textContent = release?.version || 'GitHub Releases';
 byId('installer-label').textContent = text('downloadInstaller');
 const newer=release?.installer?.name==='Orbis-Setup.exe';
 if(newer){
  byId('all-releases').href='https://github.com/Baozi-Pei/Orbis/releases';
  document.querySelector('[data-i18n="downloadPanelTitle"]').textContent='Orbis';
  document.querySelector('[data-i18n="downloadDescription"]').textContent=language==='zh'?'下载 Orbis 的最新 Windows 正式版。':'Download the latest public version of Orbis for Windows.';
 }
 byId('portable-download').hidden=Boolean(release && !release.portable);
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
showChapter(location.hash);
async function loadRelease() {
 const show=value=>{release=value;releaseState=value.source==='snapshot'?'snapshot':'ready';renderRelease();};
 const selected=await discoverRelease({onSnapshot:show});
 if(selected)show(selected);else releaseState='error';
 renderRelease();
}
loadRelease();

installMotion();

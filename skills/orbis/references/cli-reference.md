# Orbis CLI 0.4.10 · protocol 1.0

Use orbis-cli.exe GROUP ACTION --json --input request.json --wait --timeout 90. The input file is a UTF-8 JSON object of parameters only. Alternatively --input - reads stdin or --params accepts inline JSON. Avoid shell interpolation. --session, --window, --map, --project and --snapshot take IDs. --output writes a new response file. --verbose logs to stderr. --dry-run checks dispatch permission only. --version prints the application version.

Responses include ok, protocol_version, request_id, command, status, data, warnings, artifacts, elapsed_ms and error. Exit 1 on failure. Check partial results and readiness separately. Queued jobs return a task_id, poll task info with id. Do not retry mutations automatically. Research calls also require authorize=true. Some actions need a compatible local model, an open project, a map or an extension. Command discovery does not guarantee the resources are installed.

See [protocol.json](protocol.json) for envelope schema and parameter hints. Match the live system capabilities result. Parameters are hints, alternatives and examples, not a complete validation schema. Use JSON numbers, booleans, arrays and objects. Map positions are longitude then latitude in degrees. Bounds are west, south, east, north. Use layer IDs from the same map snapshot.


## agent

| Command | Mode | Job | Parameters |
|---|---|---|---|
| agent reply | read | direct | id from agent say; --wait to poll once per second |
| agent say | control | direct | text, optional listen_seconds=0..300 to accept one user reply |

## annotation

| Command | Mode | Job | Parameters |
|---|---|---|---|
| annotation draft | research | async | model=模型编号 layer=原图，生成待人工核验的独立草稿 |
| annotation export | read | async | 导出当前工程标注清单及待审状态，保留来源 |
| annotation handoff | read | direct | id from annotation open, --wait until human finishes or closes |
| annotation info | read | async | id=标注编号 查看影像、像素窗口和审核状态 |
| annotation inspect | read | async | id=标注编号 检查标注位置、框或掩膜编码 |
| annotation list | read | async | 当前工程框、草稿和配对掩膜，可选 limit=100 offset=0 |
| annotation locate | read | async | id=标注编号 返回定位中心及经纬度包络 |
| annotation open | control | direct | kind=seg\|detect, optional queue=task_id from annotation queue, index=0 in page |
| annotation queue | read | async | 当前工程影像队列。kind=detect\|seg offset=0 limit=100，返回 task_id 和本页 items |
| annotation review | read | async | 列出待审核、异常和待补标影像，按问题优先级排序 |
| annotation statistics | read | async | 统计当前工程标注、目标与审核状态 |
| annotation validate | read | async | 核验几何、重复、源影像版本及掩膜对齐 |

## attribute

| Command | Mode | Job | Parameters |
|---|---|---|---|
| attribute edit | control | async | layer, fids=[0], field=NOTE value=checked (new copy) |
| attribute export | read | async | layer, scope=filtered, format=gpkg\|csv\|shp |
| attribute fields | read | async | layer, search=Valley, field, value, where, sort, desc=true, offset=0 limit=100 |
| attribute filter | read | async | layer, search=Valley, field, value, where, sort, desc=true, offset=0 limit=100 |
| attribute query | read | async | layer, search=Valley, field, value, where, sort, desc=true, offset=0 limit=100 |
| attribute search | read | async | layer, search=Valley, field, value, where, sort, desc=true, offset=0 limit=100 |
| attribute sort | read | async | layer, search=Valley, field, value, where, sort, desc=true, offset=0 limit=100 |
| attribute statistics | read | async | layer, field=Type, scope=filtered |
| attribute unique | read | async | layer, field=Type, scope=filtered |

## coord

| Command | Mode | Job | Parameters |
|---|---|---|---|
| coord area | read | async | points=[[179,0],[-179,0],[-179,1]], optional a_m,b_m |
| coord bearing | read | async | points=[[179,0],[-179,0],[-179,1]], optional a_m,b_m |
| coord distance | read | async | points=[[179,0],[-179,0],[-179,1]], optional a_m,b_m |
| coord geo-to-image | read | async | layer, lon=12 lat=5 |
| coord geo-to-screen | read | direct | lon,lat |
| coord image-to-geo | read | async | layer, x=0 y=0 (pixel centres), file_index=0 |
| coord image-to-screen | read | async | layer,x,y |
| coord screen-to-geo | read | direct | x,y in canvas logical pixels |
| coord screen-to-image | read | async | layer,x,y |
| coord transform | read | async | x,y, source=geo target=layer, layer, west=false, latitude=centric\|graphic |

## dataset

| Command | Mode | Job | Parameters |
|---|---|---|---|
| dataset coverage | read | async | 导出标注窗口覆盖 GeoJSON，标记缺少地理参考的影像 |
| dataset info | read | async | 工程数据来源和版本，可选 kind=detect 或 seg |
| dataset split | read | async | kind=detect 或 seg，按来源、空间交叠、保留测试区分组并导出划分 |
| dataset statistics | read | async | 工程标注统计和配对情况 |
| dataset validate | read | async | 逐图检查标注及独立样区，可选 kind=detect 或 seg |

## detect

| Command | Mode | Job | Parameters |
|---|---|---|---|
| detect batch | research | async | model=acd:mars layer=影像目录，批量检测全部图幅，可选 reuse=true 校验并复用已完成图幅 |
| detect multiscale | research | async | model=已训练检测器 layer=原图，多尺度检测并去重 |
| detect region | research | async | model=acd:mars layer=原图，bounds=[西,南,东,北] 或 selection=true，默认当前视野 |
| detect results | read | async | 当前工程检测批次、计数和索引，可选 batch=批次名 |
| detect run | research | async | model=acd:mars layer=原图，可选 threshold、device=cpu、index=0 |

## evaluate

| Command | Mode | Job | Parameters |
|---|---|---|---|
| evaluate compare | read | async | layer=预测A other=预测B reference=人工参考，仅比较三图共同有效像素，编码参数同 evaluate run |
| evaluate errors | read | async | layer=预测 reference=人工参考，导出误检和漏检定位图 |
| evaluate report | read | async | layer=预测 reference=人工参考，输出统计和可复核报告 |
| evaluate run | read | async | layer=预测 reference=人工参考，栅格 threshold=0.5 foreground=1 ignore_value=255，0/255 参考掩膜设 foreground=255，预测另设 prediction_foreground，或矢量 iou=0.5 |

## extension

| Command | Mode | Job | Parameters |
|---|---|---|---|
| extension capabilities | read | async | 可选 extension=terrain，查看输入、操作和科学限制 |
| extension info | read | async | extension=crater 查看拓展清单及版本 |
| extension list | read | async | 拓展目录和安装校验状态 |
| extension run | research | async | extension=crater operation=score layer=光学 vector=坑位，或 batch=已有ACD批次名。terrain 用 operation=sr dem=高程 domain=ctx |
| extension status | read | async | 可选 extension=crater，核验本机安装包和文件摘要 |

## feature

| Command | Mode | Job | Parameters |
|---|---|---|---|
| feature geometry | read | async | layer, fid=0 or fids=[0,2], scope=raw\|filtered\|view\|selection\|selected\|search, bounds, sort, nth=1 |
| feature get | read | async | layer, fid=0 or fids=[0,2], scope=raw\|filtered\|view\|selection\|selected\|search, bounds, sort, nth=1 |
| feature identify | read | async | layer, lon,lat,radius_m=1000 |
| feature intersect | read | async | layer, fid=0 or fids=[0,2], scope=raw\|filtered\|view\|selection\|selected\|search, bounds, sort, nth=1 |
| feature list | read | async | layer, fid=0 or fids=[0,2], scope=raw\|filtered\|view\|selection\|selected\|search, bounds, sort, nth=1 |
| feature locate | control | async | layer, fid=0 or fids=[0,2], scope=raw\|filtered\|view\|selection\|selected\|search, bounds, sort, nth=1 |
| feature nearby | read | async | layer, lon,lat,radius_m=1000 |
| feature related | read | async | layer, other, predicate=intersects |
| feature select | control | async | layer, fid=0 or fids=[0,2], scope=raw\|filtered\|view\|selection\|selected\|search, bounds, sort, nth=1 |

## gis

| Command | Mode | Job | Parameters |
|---|---|---|---|
| gis area | read | async | layer, metres=500 (buffer), field (dissolve), target=geo (transform) |
| gis autocorrelation | read | async | layer, radius_m=5000, field (Moran I), min_samples=3 |
| gis buffer | read | async | layer, metres=500 (buffer), field (dissolve), target=geo (transform) |
| gis centroid | read | async | layer, metres=500 (buffer), field (dissolve), target=geo (transform) |
| gis clip | read | async | layer, other, predicate=intersects, bounds |
| gis cluster | read | async | layer, radius_m=5000, field (Moran I), min_samples=3 |
| gis density | read | async | layer, radius_m=5000, field (Moran I), min_samples=3 |
| gis difference | read | async | layer, other, predicate=intersects, bounds |
| gis dissolve | read | async | layer, metres=500 (buffer), field (dissolve), target=geo (transform) |
| gis distance | read | async | layer, other, predicate=intersects, bounds |
| gis duplicates | read | async | layer, metres=500 (buffer), field (dissolve), target=geo (transform) |
| gis intersect | read | async | layer, other, predicate=intersects, bounds |
| gis length | read | async | layer, metres=500 (buffer), field (dissolve), target=geo (transform) |
| gis merge | read | async | layer, other, predicate=intersects, bounds |
| gis nearest | read | async | layer, other, predicate=intersects, bounds |
| gis spatial-join | read | async | layer, other, predicate=intersects, bounds |
| gis transform | read | async | layer, metres=500 (buffer), field (dissolve), target=geo (transform) |
| gis union | read | async | layer, other, predicate=intersects, bounds |
| gis validate | read | async | layer, metres=500 (buffer), field (dissolve), target=geo (transform) |
| gis zonal-statistics | read | async | layer, dem, band=1, slope=false, fids=[0,1] |

## layer

| Command | Mode | Job | Parameters |
|---|---|---|---|
| layer activate | control | direct | layer |
| layer active | read | direct | {} |
| layer add | research | direct | path from a completed task, source_snapshot, authorize=true |
| layer filter | control | direct | layer,field,values=[...] or where expression. Omit field and where to reset |
| layer hide | control | direct | layer |
| layer info | read | direct | layer |
| layer isolate | control | direct | layer |
| layer labels | control | direct | layer,field (omit to reset) |
| layer list | read | direct | {} |
| layer locate | control | direct | layer |
| layer opacity | control | direct | layer,opacity=0..100 |
| layer order | control | direct | layer,direction=up\|down |
| layer refresh | control | direct | layer |
| layer restore | control | direct | restore view and layers |
| layer show | control | direct | layer |
| layer style | control | direct | layer,outline,fill,width,class_field |

## map

| Command | Mode | Job | Parameters |
|---|---|---|---|
| map bookmark | research | direct | name, authorize=true |
| map bookmarks | read | direct | {} |
| map capture | read | direct | mode=canvas\|window\|map |
| map capture-layer | read | async | layer, bounds or lon,lat, optional scales_m and pixels |
| map capture-raw | read | async | layer, bounds or lon,lat, optional scales_m and pixels |
| map capture-region | read | async | layer, bounds or lon,lat, optional scales_m and pixels |
| map center | read | direct | {} |
| map create | research | direct | name, authorize=true |
| map cursor | read | direct | {} |
| map extent | read | direct | {} |
| map fit | control | direct | {} |
| map goto | control | direct | lon,lat,optional mpp |
| map history | read | direct | {} |
| map identify | read | async | layer,lon,lat,radius_m=500 |
| map info | read | direct | {} |
| map list | read | direct | {} |
| map loading | read | direct | {} |
| map next | control | direct | {} |
| map observe | read | direct | mode=canvas\|window\|map |
| map observe-multiscale | read | async | layer, bounds or lon,lat, optional scales_m and pixels |
| map open | control | direct | name or id of saved workspace, omit for global map |
| map pan | control | direct | dx,dy logical screen pixels or dlon,dlat degrees |
| map previous | control | direct | {} |
| map prioritize | control | direct | lon,lat in current visible extent or omit for view centre |
| map projection | read | direct | {} |
| map resolution | read | direct | {} |
| map restore | control | direct | {} |
| map save-as | research | direct | name, authorize=true |
| map snapshot | read | direct | {} |
| map state | read | direct | {} |
| map wait-ready | read | direct | {} |
| map zoom-at | control | direct | factor=2, optional x,y or lon,lat |
| map zoom-extent | control | direct | bounds=[west,south,east,north] |
| map zoom-factor | control | direct | factor=2, optional x,y or lon,lat |
| map zoom-feature | control | async | layer,fid |
| map zoom-in | control | direct | factor=2, optional x,y or lon,lat |
| map zoom-layer | control | direct | layer |
| map zoom-native | control | async | layer |
| map zoom-out | control | direct | factor=2, optional x,y or lon,lat |
| map zoom-resolution | control | direct | mpp=200 |
| map zoom-selection | control | direct | {} |

## model

| Command | Mode | Job | Parameters |
|---|---|---|---|
| model capabilities | read | async | 可选 model=rtmdet，返回各模型的训练及推理能力 |
| model compare | read | async | models=["acd:mars","acd:moon"] 比较适用范围、指标及依赖 |
| model info | read | async | model=acd:mars 查询输入、版本、约束及输出 |
| model list | read | async | 已安装、缺失和项目模型。installed=true 仅列本机已具备文件的模型 |
| model validate | read | async | model=acd:mars，实际载入本地权重，检查运行环境。可选 layer、bounds、device |

## overlay

| Command | Mode | Job | Parameters |
|---|---|---|---|
| overlay arrow | control | direct | geometry (GeoJSON) or coordinates, label,color,reason |
| overlay circle | control | direct | lon,lat,radius_m,label |
| overlay clear | control | direct | id optional, color for style |
| overlay create | control | direct | geometry (GeoJSON) or coordinates, label,color,reason |
| overlay export | read | direct | {} |
| overlay focus | control | direct | id optional, color for style |
| overlay hide | control | direct | id optional, color for style |
| overlay highlight | control | direct | geometry (GeoJSON) or coordinates, label,color,reason |
| overlay line | control | direct | geometry (GeoJSON) or coordinates, label,color,reason |
| overlay list | read | direct | {} |
| overlay next | control | direct | id optional, color for style |
| overlay point | control | direct | lon,lat,label,color,evidence,reason,alternatives,uncertainty,layer,fid |
| overlay polygon | control | direct | geometry (GeoJSON) or coordinates, label,color,reason |
| overlay previous | control | direct | id optional, color for style |
| overlay rectangle | control | direct | bounds=[west,south,east,north],label |
| overlay show | control | direct | id optional, color for style |
| overlay style | control | direct | id optional, color for style |
| overlay text | control | direct | lon,lat,label,color,evidence,reason,alternatives,uncertainty,layer,fid |

## page

| Command | Mode | Job | Parameters |
|---|---|---|---|
| page current | read | direct | {} |
| page list | read | direct | {} |
| page open | control | direct | page=map\|project\|train\|models\|settings\|review\|analysis |

## predict

| Command | Mode | Job | Parameters |
|---|---|---|---|
| predict compare | read | async | layer=概率A reference=概率B，生成同网格概率分歧与不确定性图 |
| predict execute | research | async | model=模型编号 layer=原图，可选 bounds、selection、threshold、multiscale |
| predict plan | read | async | model=模型编号 layer=原图，检查数据、图幅、版本、范围、独立输出目录 |
| predict preview | read | async | model=模型编号 layer=原图，可选 bounds，核对原始窗口并生成预览 |

## project

| Command | Mode | Job | Parameters |
|---|---|---|---|
| project create | control | direct | open the native form for user completion |
| project current | read | direct | {} |
| project history | read | direct | {} |
| project info | read | direct | {} |
| project list | read | direct | {} |
| project open | research | direct | id=recent project id, authorize=true |
| project resources | read | direct | {} |

## pyramid

| Command | Mode | Job | Parameters |
|---|---|---|---|
| pyramid build | research | async | layer, authorize=true, factors=[2,4,8] (external sidecar in output only) |
| pyramid current | read | async | layer, lon,lat, full=false (sample validation) |
| pyramid info | read | async | layer, lon,lat, full=false (sample validation) |
| pyramid levels | read | async | layer, lon,lat, full=false (sample validation) |
| pyramid read | read | async | layer, level=1 (0 native), window=[0,0,128,128] in level pixels |
| pyramid validate | read | async | layer, lon,lat, full=false (sample validation) |

## raster

| Command | Mode | Job | Parameters |
|---|---|---|---|
| raster bands | read | async | layer, lon,lat or bounds, max_mpp=50 |
| raster compare | read | async | layer, other or layers, bounds, band=1 |
| raster coverage | read | async | layer, lon,lat or bounds, max_mpp=50 |
| raster crop | read | async | layer, window=[0,0,128,128] or bounds or geometry, bands=[1], resolution=50 (m), bins=32 |
| raster info | read | async | layer, lon,lat or bounds, max_mpp=50 |
| raster ingest | research | async | filename in output_root/incoming, sha256, source (public HTTPS without query), authorize=true; stage a planetary GeoTIFF |
| raster mask | read | async | layer, window=[0,0,128,128] or bounds or geometry, bands=[1], resolution=50 (m), bins=32 |
| raster mosaic | read | async | layer, other or layers, bounds, band=1 |
| raster pixel | read | async | layer, x,y or lon,lat or points=[[0,0],[1,2]], band=1 |
| raster read | read | async | layer, window=[0,0,128,128] or bounds or geometry, bands=[1], resolution=50 (m), bins=32 |
| raster resample | read | async | layer, window=[0,0,128,128] or bounds or geometry, bands=[1], resolution=50 (m), bins=32 |
| raster sample | read | async | layer, x,y or lon,lat or points=[[0,0],[1,2]], band=1 |
| raster sources | read | async | layer, lon,lat or bounds, max_mpp=50 |
| raster statistics | read | async | layer, window=[0,0,128,128] or bounds or geometry, bands=[1], resolution=50 (m), bins=32 |
| raster window | read | async | layer, window=[0,0,128,128] or bounds or geometry, bands=[1], resolution=50 (m), bins=32 |

## research

| Command | Mode | Job | Parameters |
|---|---|---|---|
| research artifacts | read | direct | {} |
| research create | control | direct | goal |
| research export | read | direct | {} |
| research history | read | direct | {} |
| research note | control | direct | text, optional script or parameters |
| research resume | control | direct | id |
| research status | read | direct | {} |

## segment

| Command | Mode | Job | Parameters |
|---|---|---|---|
| segment batch | research | async | model=分割模型编号 layer=影像目录，可选 multiscale=true |
| segment region | research | async | model=分割模型编号 layer=原图，支持 bounds 或 selection=true |
| segment results | read | async | 工程分割结果，含影像索引及报告 |
| segment run | research | async | model=模型编号 layer=原图。SlimSAM 需 rect=[左,顶,右,底] 原图像素 |

## selection

| Command | Mode | Job | Parameters |
|---|---|---|---|
| selection circle | control | direct | lon,lat,radius_m |
| selection clear | control | direct | {} |
| selection create | control | direct | coordinates=[[lon,lat],...] or geometry |
| selection export | read | direct | {} |
| selection features | control | async | layer,fids=[1,2] |
| selection get | read | direct | {} |
| selection info | read | direct | {} |
| selection polygon | control | direct | coordinates=[[lon,lat],...] or geometry |
| selection rectangle | control | direct | bounds=[west,south,east,north] |

## session

| Command | Mode | Job | Parameters |
|---|---|---|---|
| session attach | read | direct | {} |
| session current | read | direct | {} |
| session detach | read | direct | {} |
| session list | read | direct | {} |
| session permissions | read | direct | {} |

## survey

| Command | Mode | Job | Parameters |
|---|---|---|---|
| survey candidates | read | async | prior_task=survey task id, limit=20 |
| survey coverage | read | async | prior_task=survey task id, limit=20 |
| survey create | read | async | layer, bounds or vector+fids, cell_m=5000, overlap=0.1, max_cells=100, max_bytes, max_seconds, prior_task |
| survey export | read | async | prior_task=survey task id, limit=20 |
| survey grid | read | async | layer, bounds or vector+fids, cell_m=5000, overlap=0.1, max_cells=100, max_bytes, max_seconds, prior_task |
| survey pause | read | direct | id=task_id |
| survey plan | read | async | layer, bounds or vector+fids, cell_m=5000, overlap=0.1, max_cells=100, max_bytes, max_seconds, prior_task |
| survey results | read | async | prior_task=survey task id, limit=20 |
| survey resume | research | direct | id=task_id,authorize=true |
| survey start | research | async | layer, bounds or vector+fids, cell_m=5000, overlap=0.1, max_cells=100, max_bytes, max_seconds, prior_task |
| survey status | read | direct | id=task_id |
| survey stop | read | direct | id=task_id |

## system

| Command | Mode | Job | Parameters |
|---|---|---|---|
| system capabilities | read | direct | {} |
| system diagnostics | read | direct | {} |
| system events | read | direct | {} |
| system resources | read | direct | {} |
| system status | read | direct | {} |
| system version | read | direct | {} |

## task

| Command | Mode | Job | Parameters |
|---|---|---|---|
| task cancel | read | direct | id=task_id |
| task info | read | direct | id=task_id |
| task list | read | direct | {} |
| task logs | read | direct | id=task_id |
| task progress | read | direct | id=task_id |
| task results | read | direct | id=task_id |
| task resume | research | direct | id=task_id, authorize=true (new run) |
| task retry | research | direct | id=task_id, authorize=true (new run) |
| task status | read | direct | id=task_id |
| task wait | read | direct | id=task_id |

## terrain

| Command | Mode | Job | Parameters |
|---|---|---|---|
| terrain aspect | read | async | layer, bounds or selection, size=3, base_m, other (compare), unit=m. reconstruct interpolates gaps |
| terrain compare | read | async | layer, bounds or selection, size=3, base_m, other (compare), unit=m. reconstruct interpolates gaps |
| terrain elevation | read | async | layer (DEM), lon,lat or window=[0,0,128,128], unit=m |
| terrain export | read | async | layer (DEM), lon,lat or window=[0,0,128,128], unit=m |
| terrain info | read | async | layer (DEM), lon,lat or window=[0,0,128,128], unit=m |
| terrain measure | read | async | layer, bounds or selection, size=3, base_m, other (compare), unit=m. reconstruct interpolates gaps |
| terrain profile | read | async | layer, points=[[0,0],[1,1]] or radial=8 radius_m=5000, samples=100, parallel=1 spacing_m=100 |
| terrain reconstruct | read | async | layer, bounds or selection, size=3, base_m, other (compare), unit=m. reconstruct interpolates gaps |
| terrain relief | read | async | layer, bounds or selection, size=3, base_m, other (compare), unit=m. reconstruct interpolates gaps |
| terrain roughness | read | async | layer, bounds or selection, size=3, base_m, other (compare), unit=m. reconstruct interpolates gaps |
| terrain slope | read | async | layer, bounds or selection, size=3, base_m, other (compare), unit=m. reconstruct interpolates gaps |
| terrain surface | read | async | layer, bounds or selection, size=3, base_m, other (compare), unit=m. reconstruct interpolates gaps |
| terrain volume | read | async | layer, bounds or selection, size=3, base_m, other (compare), unit=m. reconstruct interpolates gaps |

## train

| Command | Mode | Job | Parameters |
|---|---|---|---|
| train config | read | async | 训练配置，默认 model=rtmdet variant=tiny size=320 epochs=1 |
| train history | read | async | 列出当前工程训练历史与最佳模型 |
| train metrics | read | async | 可选 run=实验目录名，读取损失和验证指标 |
| train plan | read | async | model=rtmdet 或已安装的训练模型编号，预检独立样区、样本和参数 |
| train resume | research | async | authorize=true model=rtmdet，按相同划分从最佳合格权重继续微调。ECHO 使用可恢复模型编号 |
| train start | research | async | 经用户授权后 authorize=true model=rtmdet epochs=1，独立目录训练 |
| train status | read | async | 工程训练记录和完成状态。实时进度使用 task status |
| train stop | read | direct | id=task_id |

## window

| Command | Mode | Job | Parameters |
|---|---|---|---|
| window current | read | direct | {} |
| window focus | control | direct | --window ID |
| window list | read | direct | {} |

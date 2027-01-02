# Observe the map

For “这里” prefer the explicit selection or a named feature, then a recent marked point, cursor (only if known to be on the canvas), view centre and recent study. Verify body, longitude direction/domain, frame, projection, viewport, visible and hidden layers, filters and timestamp. Disambiguate when a choice changes the study area. Never infer location from a filename alone.

~~~powershell
$ready = & $call map wait-ready -Timeout 120 | ConvertFrom-Json
if (!$ready.ok) { throw 'Inspect map loading and failed tiles' }
$r = & $call map observe @{mode='canvas'} | ConvertFrom-Json
if (!$r.ok) { throw $r.error.message }
$r.data | Select-Object center,mpp,source_mpp,coverage,layers
$r.data.artifacts
$target = @{Session=$r.session_id; Window=$r.data.window_id; Map=$r.data.map_id; Snapshot=$r.data.snapshot_id}
~~~

Open the PNG in an image tool. Review graticule, image seams, illumination, overlays and nodata. Distinguish canvas capture from raw source reads. Pixel coordinates in logical canvas units may differ from PNG pixels. Check scaling and use coord screen-to-geo, geo-to-screen, image-to-geo and geo-to-image for conversions. Verify round trips and source coverage.

Inspect regional context, local structure and native detail. Choose layer ID from the response. Call raster sources at the target, pyramid info, then map observe-multiscale @{layer=$layer;pixels=512} @target. Inspect each returned image and extent. Centre coverage never proves full coverage. Compare native spacing to display metres per pixel. No finer source means no new detail from zoom. If authorized use map zoom-feature @{layer=$vector;fid=$fid} or map goto with lon,lat,mpp. After each change wait, observe, read PNG and refresh target IDs. Use control marks only when authorized.

Use a temporary polygon for an irregular landform when the boundary is supported. Prefer an existing reviewed geometry or a registered mask, identifying its source. Otherwise trace visible breaks in slope at native detail. Check for shadows, use only supported vertices, simplify within the source resolution and verify the ring for self-intersections. Supply longitude, latitude pairs in the active map frame. Convert from pixels with coord image-to-geo or screen-to-geo and verify alignment. Split at the longitude seam. If parts are ambiguous, use separate line segments on supported edges and identify the gaps. Reserve circles for genuinely round targets or approximate locations.

For a verified ring, set $vertices to an array of at least three distinct coordinate pairs without repeating the start. For a partial trace use an ordered $segment of two or more positions. Choose one applicable command per fresh snapshot.

~~~powershell
& $call overlay polygon @{coordinates=$vertices;label='Candidate boundary';evidence=$evidence;uncertainty=$limits} @target
~~~

~~~powershell
& $call overlay line @{coordinates=$segment;label='Visible edge';evidence=$evidence;uncertainty=$limits} @target
~~~

For relief and origin questions, read [measurement](measurement.md) and [investigation](investigation.md). Check original DEM support, then compare multiple transects across the mapped landform at matched distances. Extract heights and compute slope using horizontal ground distances in metres. Report how endpoints were chosen, profile angles versus local slope, sampling, uncertainty and any regional trend. Neighbouring interpolated transects may share the same source cells. Use enhanced terrain for visualization only. Compare possible mechanisms with the literature and state what evidence could separate them. If elevations are unavailable, say which measurements are missing.

Verify the mark on a fresh PNG. A temporary mark is a hypothesis. Keep its ID and report the extent and uncertainty. Export via overlay export only on request. Cross-check valleys against relief and connected drainage. Contrast crater rims against shadows, pits and circular albedo features. Test mesa edges for relief, plateau continuity and illumination bias. Consider seams, projection distortion, interpolation, season, registration and sensor artifacts before interpreting processes.

## Loading priority and a local exchange

Use map prioritize @{lon=$lon;lat=$lat} on a visible target, or omit both for the centre. Read load_priority, wait-ready and observe again. This schedules pending visible imagery only. It cannot create new coverage, force native detail in overview mode or interrupt an active disk read. The last navigation or priority request wins. Yield during a user's gesture. Never keep resetting the user's focus. For offscreen areas query bounded raw windows or ask before navigation.

For a user who wants to answer in the map, send a short question and actively poll for its answer. A notification alone has listen_seconds=0. Reopen a hidden message from the Agent menu. Use mode=map for capture without child panels.

~~~powershell
$q = & $call agent say @{text='要核查黄色圈内的坡度吗？';listen_seconds=60} @target | ConvertFrom-Json
if ($q.ok) {
  & $call agent reply @{id=$q.data.id} -Session $q.session_id -Window $q.data.window_id -Timeout 68
}
~~~

Inspect waiting and reply. The local panel is temporary, one question at a time. Changing maps, disconnecting or expiry invalidates a pending exchange. It cannot initiate a separate agent session. Do not display private paths or model reasoning.

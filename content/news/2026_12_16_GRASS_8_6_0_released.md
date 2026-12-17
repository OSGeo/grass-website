---
title: "GRASS 8.6.0 released"
date: 2026-12-16T12:00:00-05:00
layout: "news"
author: Corey White and Anna Petrasova
---

GRASS 8.6.0 is a feature release with more than **770 changes** since 8.5.0. Its two main themes are faster raster processing on multiple cores and a working setup for addons and for the conda package on Windows. The release also brings improvements to the GUI, JSON output in the temporal tools, and new tools for point pattern analysis and vector geometry.

A large part of this work was started this summer during the [GRASS Community Meeting](/news/2026_07_20_report_community_meeting_san_michele_2026/) in San Michele all'Adige in July and the two [Google Summer of Code projects](/news/2026_08_24_gsoc_2026_results/).

<div class="news-stats">
<div class="news-stats-logo">
<img src="/images/logos/grass-logo/grass-logo-gradient-transparent@2x.png" alt="GRASS logo">
</div>
<a class="news-stat" href="#more-highlights">
<span class="news-stat-icon"><i class="fa-solid fa-code-commit" aria-hidden="true"></i></span>
<span class="news-stat-value">770+</span>
<span class="news-stat-label">changes since 8.5.0</span>
</a>
<a class="news-stat" href="#faster-processing-on-multiple-cores">
<span class="news-stat-icon"><i class="fa-solid fa-gauge-high" aria-hidden="true"></i></span>
<span class="news-stat-value">8×</span>
<span class="news-stat-label">faster on 8 threads</span>
</a>
<a class="news-stat" href="#scaling-and-performance">
<span class="news-stat-icon"><i class="fa-solid fa-microchip" aria-hidden="true"></i></span>
<span class="news-stat-value">54×</span>
<span class="news-stat-label">speedup on 64 cores</span>
</a>
<a class="news-stat" href="#new-addon-tools">
<span class="news-stat-icon"><i class="fa-solid fa-puzzle-piece" aria-hidden="true"></i></span>
<span class="news-stat-value">40+</span>
<span class="news-stat-label">new addon tools</span>
</a>
<a class="news-stat" href="#contributors">
<span class="news-stat-icon"><i class="fa-solid fa-users" aria-hidden="true"></i></span>
<span class="news-stat-value">50+</span>
<span class="news-stat-label">contributors</span>
</a>
</div>

## Faster processing on multiple cores

**Faster than GRASS 8.5 on the same machine.** With 8 threads, the new version is up to 8 times faster than 8.5.0: [*r.param.scale*](/grass86/manuals/r.param.scale.html), [*r.sim.water*](/grass86/manuals/r.sim.water.html), and [*r.geomorphon*](/grass86/manuals/r.geomorphon.html) 7 to 8 times, [*r.resamp.stats*](/grass86/manuals/r.resamp.stats.html) 5 times, and *r.mapcalc* with `rand()` 3 times. More threads need very little extra memory, and peak memory stays well below the size of the input, also for a raster of 2 billion cells. *r.geomorphon* and *r.param.scale* were parallelized by Kaushik Raja in his Google Summer of Code project.

<a id="fig-benchmark"></a>

{{< figure
  src="/images/news/r_geomorphon_benchmark_threads.png"
  link="/images/news/r_geomorphon_benchmark_threads.png"
  alt="Three plots for r.geomorphon with search radii of 10, 25, and 50 cells: run time by number of threads, speedup over one thread, and peak memory. With a radius of 50 cells, the run time drops from 143 seconds on one thread to 3.5 seconds on 64 threads, a speedup of 41 times, with a peak memory of 224 MB."
  caption="Figure 1. Run time, speedup, and peak memory of r.geomorphon by number of threads"
  class="news-figure news-figure-wide"
>}}

<a id="scaling-and-performance"></a>

<div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 my-3">
<div class="col">
<div class="card h-100">
<h3 class="card-header text-bg-secondary h5 m-0">Scaling to many cores</h3>
<div class="card-body">

On a 64-core machine, the new [*v.ppa*](/grass86/manuals/v.ppa.html) runs up to 54 times faster with 64 threads than with one, *r.geomorphon* 41 times, and the reworked *r.sim.water* and *r.sim.sediment* about 30 times.

</div>
</div>
</div>
<div class="col">
<div class="card h-100">
<h3 class="card-header text-bg-secondary h5 m-0">Performance sections in the manual</h3>
<div class="card-body">

The manuals of *r.mapcalc*, *r.param.scale*, *r.resamp.stats*, *r.geomorphon*, *r.sim.water*, *v.geometry*, and *v.ppa* now have a Performance section with a figure of run time, speedup, and memory [(Figure 1)](#fig-benchmark), and each has a benchmark script in the source code which draws the same figure.

</div>
</div>
</div>
<div class="col">
<div class="card h-100">
<h3 class="card-header text-bg-secondary h5 m-0">One page on performance</h3>
<div class="card-body">

The new page [Performance and large data processing](/grass86/manuals/performance_large_data.html) explains the shared `nprocs` and `memory` options, how to set defaults for a session with `NPROCS` and `MEMORYMB`, and what happens when several tools run side by side.

</div>
</div>
</div>
<div class="col">
<div class="card h-100">
<h3 class="card-header text-bg-secondary h5 m-0">Random numbers</h3>
<div class="card-body">

Random number generation in the library was reworked. The generator is now safe to use from several threads, and tools can have random number states of their own, which give the same results for the same seed regardless of the number of threads. This work was done by Václav Petráš and Māris Nartišs.

</div>
</div>
</div>
<div class="col">
<div class="card h-100">
<h3 class="card-header text-bg-secondary h5 m-0">Reworked <em>r.sim.water</em> and <em>r.sim.sediment</em></h3>
<div class="card-body">

The parallel computation in both tools was reworked and corrected, and the computation of infiltration was fixed. A new `-p` flag prints a summary of the run, optionally as JSON.

</div>
</div>
</div>
<div class="col">
<div class="card h-100">
<h3 class="card-header text-bg-secondary h5 m-0">Less reading and faster import</h3>
<div class="card-body">

Rasters linked with *r.external* are read only in the columns of the computational region, and tiles of a virtual raster (VRT) are read only when needed. On Linux, importing *grass.lib* and *grass.temporal* in Python is faster.

</div>
</div>
</div>
</div>

## GRASS on Windows

**Addons for OSGeo4W.** The precompiled addons for GRASS from OSGeo4W are now built and distributed by the infrastructure of the project: the CI of the addons repository compiles them, and *g.extension* downloads them from grass.osgeo.org. This way, more developers can help maintain the distribution. Thank you to Martin Landa for the many years of maintaining the wingrass server, which provided the addons until now.

**Conda package on Windows.** The [conda-forge package](/news/2026_05_27_grass_on_conda_forge/) for Windows [(Figure 2)](#fig-conda-windows) is built with MSVC, and this build received many fixes. *r.in.pdal* reads point clouds correctly, the database drivers work, the tools which use OpenMP run in parallel, and *g.extension* installs addons compiled for the conda package. The MSVC build with the conda-forge libraries is now built and tested in CI with every change.

<a id="fig-conda-windows"></a>

{{< figure
  src="/images/news/grass_8_6_conda_windows.webp"
  link="/images/news/grass_8_6_conda_windows.webp"
  alt="GRASS GUI on Windows with a map of population density in Raleigh, roads, and lakes, and the Data Catalog and layers on the left"
  caption="Figure 2. GRASS installed from conda on Windows, showing population density in Raleigh, North Carolina"
  class="news-figure"
>}}

## GUI improvements

**Jupyter notebooks.** The GUI can now [start and manage Jupyter notebooks](/grass86/manuals/wxGUI.jupyter.html) for the current project, from the *File* menu or the toolbar. A notebook opens either in the web browser, with a panel in the GUI to control the Jupyter server, or directly in the GUI as a tab next to the map display [(Figure 3)](#fig-jupyter). In the tab, new notebooks are created with the GRASS imports and the session already set up, and existing notebooks can be imported and exported. An optional welcome notebook has examples to start from. Several notebook directories can be open at the same time, each in its own tab, and the Jupyter servers stop when GRASS exits. This work was led by Linda Karlovská with Tomáš Zigo, Edouard Choinière, Anna Petrášová, and Václav Petráš.

<a id="fig-jupyter"></a>

{{< figure
  src="/images/news/jupyter_integrated_mode.png"
  link="/images/news/jupyter_integrated_mode.png"
  alt="GRASS GUI with a Jupyter notebook open in a tab next to the map display"
  caption="Figure 3. Jupyter notebook running inside the GRASS GUI in integrated mode"
  class="news-figure"
>}}

**Time series in the Data Catalog.** Space-time datasets are now listed in the Data Catalog next to raster and vector maps, with the maps they contain listed under them [(Figure 4)](#fig-datacatalog). From the context menu, datasets can be created, renamed, updated, deleted, exported, and merged, maps can be registered and unregistered, and the temporal extent and metadata can be shown. A dataset can be displayed as an animation directly from the catalog, and the animation tool is now a tab in the main window. Mapsets with many datasets are also listed much faster than before. This is the Google Summer of Code project of Saket Kumar Mall.

<a id="fig-datacatalog"></a>

{{< figure
  src="/images/news/gsoc2026_datacatalog.webp"
  link="/images/news/gsoc2026_datacatalog.webp"
  alt="GRASS GUI with space-time datasets listed in the Data Catalog and their context menu open on Display animation, the Animation Tool docked as a tab next to Map Display, and the Timeline Tool showing the dataset's time steps"
  caption="Figure 4. Space-time datasets in the Data Catalog, with the Animation and Timeline tools"
  class="news-figure"
>}}
**More in the Data Catalog.** Databases can be given aliases, which helps with long paths, and the paths of databases and projects can be copied. The context menu shows the projection and region of a project, and a button in the status bar shows the EPSG code of the current project.

**From the GUI to a script.** The *Copy* button in tool dialogs can copy the tool call as a shell command, as Python code, or as JSON settings (Mykhailo Radchenko), and the Graphical Modeler can export models as Python scripts which use the *grass.tools* API (František Gurecký).

## More highlights

### New tools

Two tools were added to the core:

<div class="row row-cols-1 row-cols-md-2 g-4 my-3">
<div class="col">
<div class="card h-100">
<h3 class="card-header text-bg-secondary h5 m-0"><em>v.ppa</em></h3>
<div class="card-body">

Brings point pattern analysis to GRASS. It computes the G, F, K, and L summary functions, which describe whether and at which spatial scales a point pattern is clustered, random, or dispersed.

</div>
<div class="card-footer bg-transparent border-0 pt-0 pb-3">
<a class="btn btn-primary" href="/grass86/manuals/v.ppa.html">View documentation</a>
</div>
</div>
</div>
<div class="col">
<div class="card h-100">
<h3 class="card-header text-bg-secondary h5 m-0"><em>v.geometry</em></h3>
<div class="card-body">

Gives direct access to vector geometry measurements such as area, perimeter, length, and sinuosity. Several metrics can be computed at once, and the output is available as JSON, CSV, or plain text.

</div>
<div class="card-footer bg-transparent border-0 pt-0 pb-3">
<a class="btn btn-primary" href="/grass86/manuals/v.geometry.html">View documentation</a>
</div>
</div>
</div>
</div>

**Tool improvements.**

- [*r.in.pdal*](/grass86/manuals/r.in.pdal.html) reads Cloud Optimized Point Cloud (COPC) files and only reads the part of the file which falls into the computational region.
- [*r.profile*](/grass86/manuals/r.profile.html) accepts vector lines as input and computes a profile for each line.
- [*v.overlay*](/grass86/manuals/v.overlay.html) can remove small areas from its output with the new `minsize` option.
- [*r.neighbors*](/grass86/manuals/r.neighbors.html) has an `-n` flag to keep NULL cells from the input.
- [*r.reclass.area*](/grass86/manuals/r.reclass.area.html) has `lower` and `upper` options and an `-i` flag.
- [*i.albedo*](/grass86/manuals/i.albedo.html) supports Sentinel-2.
- [*d.legend*](/grass86/manuals/d.legend.html) draws logarithmic legends for ranges with non-positive values.
- [*i.group*](/grass86/manuals/i.group.html) finds groups in other mapsets.
- [*r.univar*](/grass86/manuals/r.univar.html) computes the correct variance and standard deviation for integer maps with large values.

**Coordinate reference systems and geodesy.** A new project can be created from any PROJ spatial reference ID, for example `grass -c ESRI:102022`. *r.in.gdal*, *r.external*, *v.in.ogr*, and *v.external* accept data with a compound or geographic 3D coordinate reference system when its horizontal part matches the project. Geodesic distances and areas are now computed with GeographicLib from PROJ.

**Temporal framework.** *t.list*, *t.info*, *t.rast.univar*, *t.vect.db.select*, and *t.connect* have new output formats including JSON. *t.list* can list several dataset types at once and select mapsets. Connections to the temporal database are more robust, especially for mapsets which are only read. Stefan Blumentrath and Saket Kumar Mall did most of this work.

**Python API.** *grass.script* has a new *create_mapset()* function. A new [migration guide](/grass86/manuals/migration_to_grass_tools_python_api.html) shows how to move from *run_command()* to *grass.tools*, and the example notebooks now use *grass.tools*. The Python API works with every multiprocessing start method, including forkserver, the default on Linux since Python 3.14. The minimum supported Python version is now 3.11.

**Documentation.** The transition to modern Markdown documentation is done. The man pages are now generated from the Markdown sources, the manual website is built with Zensical, and *g.manual* and the GUI show the new pages. The legacy HTML pages will be removed in the next release.

**CMake build is complete.** GRASS 8.5 introduced the CMake build alongside Autotools. With 8.6, it covers everything the Autotools build does: it also builds the documentation website and the man pages, and addons are built with CMake against an installed GRASS. The conda packages of GRASS are built with CMake. GRASS resources are no longer assumed to be in one directory, which prepares for installations following the Filesystem Hierarchy Standard. This work was led by Nicklas Larsson, Huidae Cho, Václav Petráš, and Edouard Choinière.

The full list of changes is available in the [detailed announcement on GitHub](https://github.com/OSGeo/grass/releases/tag/8.6.0).

## Sample data, tutorials, and addons

Besides the release itself, there are new sample datasets, tutorials, and addons since 8.5.0.

**Sample datasets.** Three new datasets are on the [sample data page](/download/data/):

- [Raleigh, North Carolina](/sampledata/raleigh_northcarolina_usa_epsg6542.zip) (33 MB), the new North Carolina sample dataset [(Figure 5)](#fig-raleigh), which several of the new tutorials use
- [Flagstaff, Arizona](/sampledata/flagstaff_az_usa_epsg6341.zip) (89 MB)
- [SECREF, Raleigh, North Carolina](/sampledata/secref_northcarolina_usa_epsg6542.zip) (24 MB), a high-resolution dataset for overland flow modeling with *r.sim.water* [(Figure 6)](#fig-secref)

The Raleigh and Flagstaff datasets can also be downloaded from the GUI.

<div class="row row-cols-1 row-cols-md-2 align-items-start">
<div class="col">

<a id="fig-raleigh"></a>

{{< figure
  src="/images/news/raleigh_dataset_hydrology.webp"
  link="/images/news/raleigh_dataset_hydrology.webp"
  alt="Elevation map of the Raleigh area in colors from green to brown with streams and lakes in blue and watershed boundaries as brown lines"
  caption="Figure 5. Streams, lakes, and watershed boundaries over elevation in the new Raleigh, North Carolina sample dataset"
  class="news-figure"
>}}

</div>
<div class="col">

<a id="fig-secref"></a>

{{< figure
  src="/images/news/r_sim_water_depth_secref.webp"
  link="/images/news/r_sim_water_depth_secref.webp"
  alt="Shaded relief map of fields and facilities with simulated water depth in shades of blue, showing water collecting along flow paths, in ponds, and behind a road"
  caption="Figure 6. Water depth simulated with r.sim.water at the SECREF site in Raleigh, NC, with infiltration estimated from soil survey data with r.soils.rosetta"
  class="news-figure news-figure-16x9"
>}}

</div>
</div>

**New tutorials** on [grass-tutorials.osgeo.org](https://grass-tutorials.osgeo.org/):

<div class="news-inline-links">

- Rajveer Bishnoi: [Basic Vector Data Analysis with GRASS](https://grass-tutorials.osgeo.org/content/tutorials/vector_analysis/vector_analysis.html), [Visibility Analysis with GRASS: Fire Lookout Towers](https://grass-tutorials.osgeo.org/content/tutorials/viewshed/visibility_analysis.html), and [Use GRASS tools in QGIS](https://grass-tutorials.osgeo.org/content/tutorials/grass_tools_in_qgis/grass_tools_in_qgis.html)
- Anna Petrášová: [Getting data into GRASS: building the North Carolina sample dataset](https://grass-tutorials.osgeo.org/content/tutorials/import_data/import_data.html)
- Corey White: [Estimating infiltration from soil survey data for overland flow modeling](https://grass-tutorials.osgeo.org/content/tutorials/soil_hydrology/soil_informed_overland_flow.html)
- Brendan Harmon: [Getting started with GRASS for Conda](https://grass-tutorials.osgeo.org/content/tutorials/conda/conda-quickstart.html)
- Eunice Villaseñor Iribe and Michael Barton: Spanish translations of the tutorials on [terrain](https://grass-tutorials.osgeo.org/content/tutorials/terrain_and_DEMs/GRASS_terrain_es.html), [thematic maps](https://grass-tutorials.osgeo.org/content/tutorials/thematic_maps/thematic_maps_es.html), [movement](https://grass-tutorials.osgeo.org/content/tutorials/modeling_movement/GRASS_movement_es.html), and [remote sensing](https://grass-tutorials.osgeo.org/content/tutorials/remote_sensing_visualization/GRASS_remotesensing_es.html)

</div>

<a id="new-addon-tools"></a>

**New addon tools.** More than 40 tools were added to the [addons](/grass86/manuals/addons/), which are installed with *g.extension*. By topic:

<div class="row row-cols-1 row-cols-md-2 row-cols-xl-4 g-4 my-3">
<div class="col">
<div class="card h-100">
<h3 class="card-header text-bg-secondary h5 m-0"><i class="fa-solid fa-layer-group me-2" aria-hidden="true"></i>Soils</h3>
<div class="card-body">

[*r.in.ssurgo*](/grass86/manuals/addons/r.in.ssurgo.html) downloads and imports SSURGO soil survey data, and [*r.soils.rosetta*](/grass86/manuals/addons/r.soils.rosetta.html) estimates soil hydraulic parameters from soil texture.

</div>
</div>
</div>
<div class="col">
<div class="card h-100">
<h3 class="card-header text-bg-secondary h5 m-0"><i class="fa-solid fa-mountain me-2" aria-hidden="true"></i>Geomorphometry</h3>
<div class="card-body">

The [*r.dem*](/grass86/manuals/addons/r.dem.html) toolset for DEM co-registration, differencing, and topographic change analysis, the [*r.richdem*](/grass86/manuals/addons/r.richdem.html) toolset for depression filling and breaching, flow accumulation, and terrain attributes with RichDEM, [*r.upflowlength*](/grass86/manuals/addons/r.upflowlength.html), and [*r.surf.volcano*](/grass86/manuals/addons/r.surf.volcano.html) for artificial surfaces shaped like a cone volcano or seamount.

</div>
</div>
</div>
<div class="col">
<div class="card h-100">
<h3 class="card-header text-bg-secondary h5 m-0"><i class="fa-solid fa-cloud-sun me-2" aria-hidden="true"></i>Climate and time series</h3>
<div class="card-body">

[*t.rast.climatologies*](/grass86/manuals/addons/t.rast.climatologies.html), [*t.rast.aggregate.seasons*](/grass86/manuals/addons/t.rast.aggregate.seasons.html), the [*t.rast.trend*](/grass86/manuals/addons/t.rast.trend.html) toolset ([*t.rast.stl*](/grass86/manuals/addons/t.rast.stl.html) and [*t.rast.stl.zonal*](/grass86/manuals/addons/t.rast.stl.zonal.html)) for seasonal and trend decomposition of time series, and [*r.noaa.atlas14*](/grass86/manuals/addons/r.noaa.atlas14.html) for NOAA precipitation-frequency data.

</div>
</div>
</div>
<div class="col">
<div class="card h-100">
<h3 class="card-header text-bg-secondary h5 m-0"><i class="fa-solid fa-satellite me-2" aria-hidden="true"></i>Remote sensing</h3>
<div class="card-body">

[*i.omnicloudmask*](/grass86/manuals/addons/i.omnicloudmask.html) for cloud and cloud shadow masks, [*i.sentinel3.import*](/grass86/manuals/addons/i.sentinel3.import.html), [*t.rast.vi*](/grass86/manuals/addons/t.rast.vi.html) for vegetation indices of time series, and [*v.photo.geometry*](/grass86/manuals/addons/v.photo.geometry.html) for camera positions, image footprints, and overlap of aerial photos, for example from UAV flights.

</div>
</div>
</div>
<div class="col">
<div class="card h-100">
<h3 class="card-header text-bg-secondary h5 m-0"><i class="fa-solid fa-rainbow me-2" aria-hidden="true"></i>Hyperspectral data</h3>
<div class="card-body">

[*i.hyper.atcorr*](/grass86/manuals/addons/i.hyper.atcorr.html) for atmospheric correction, [*i.hyper.specresamp*](/grass86/manuals/addons/i.hyper.specresamp.html) for spectral resampling, and [*i.hyper.metadata*](/grass86/manuals/addons/i.hyper.metadata.html).

</div>
</div>
</div>
<div class="col">
<div class="card h-100">
<h3 class="card-header text-bg-secondary h5 m-0"><i class="fa-solid fa-chart-column me-2" aria-hidden="true"></i>Visualization</h3>
<div class="card-body">

[*r.barplot*](/grass86/manuals/addons/r.barplot.html) and [*r.histogram*](/grass86/manuals/addons/r.histogram.html) for plots of raster values, and [*r.anim.morph*](/grass86/manuals/addons/r.anim.morph.html) for animation frames between two rasters [(Figure 7)](#fig-anim-morph) (see the [tutorial on animating the Falls Lake drawdown](https://learning.openplains.com/content/blog/animating_water_level_change_with_r_anim_morph.html)).

</div>
</div>
</div>
<div class="col">
<div class="card h-100">
<h3 class="card-header text-bg-secondary h5 m-0"><i class="fa-solid fa-brain me-2" aria-hidden="true"></i>Machine learning</h3>
<div class="card-body">

[*r.learn.assembly*](/grass86/manuals/addons/r.learn.assembly.html) trains voting and stacking ensembles of scikit-learn models, and [*r.learn.report*](/grass86/manuals/addons/r.learn.report.html) builds a readable report about a trained model.

</div>
</div>
</div>
<div class="col">
<div class="card h-100">
<h3 class="card-header text-bg-secondary h5 m-0"><i class="fa-solid fa-right-left me-2" aria-hidden="true"></i>Data import and export</h3>
<div class="card-body">

[*r.in.ahn.laz*](/grass86/manuals/addons/r.in.ahn.laz.html) downloads lidar tiles of the Netherlands (AHN), [*v.in.ags*](/grass86/manuals/addons/v.in.ags.html) downloads features from an ArcGIS Server, and [*r.out.3mf*](/grass86/manuals/addons/r.out.3mf.html) exports terrain for 3D printing.

</div>
</div>
</div>
</div>

<figure id="fig-anim-morph" class="news-figure news-figure-sm">
<video src="https://learning.openplains.com/content/blog/images/falls_lake_whole_anim_morph.mp4"
  autoplay loop muted playsinline controls
  aria-label="Animation of satellite images of Falls Lake, North Carolina, in which the water recedes and the lake bed is exposed along the shores"
  title="Falls Lake, North Carolina, between July 2025 and July 2026, animated with r.anim.morph from Sentinel-2 images">
</video>
<figcaption>Figure 7. Falls Lake drawdown animated with <em>r.anim.morph</em>. Video by <a href="https://openplains.com/">OpenPlains Inc.</a></figcaption>
</figure>

Most of the new tools were written by Corey White, Paulo van Breugel, and Andy Wickert. Luca Delucchi, Alen Mangafić, Tomaž Žagar, Stefan Blumentrath, Huidae Cho, and Hamish Bowman contributed the others.

## Contributors

Over **50 people** contributed commits to the main repository for this release, and about thirty of them did so for the first time.

The top code contributors, by commit count, were Václav Petráš, Edouard Choinière, Anna Petrášová, Saket Kumar Mall, Nicklas Larsson, Rajveer Bishnoi, Corey White, Stefan Blumentrath, Markus Neteler, and Bhuvan Somisetty.

<a id="fig-release-meeting"></a>

{{< figure
  src="/images/news/grass_8_6_release_meeting.webp"
  link="/images/news/grass_8_6_release_meeting.webp"
  alt="Five people smiling in the windows of a video call"
  caption="Figure 8. GRASS 8.6.0 release meeting: Markus Neteler, Václav Petráš, Anna Petrášová, Nicklas Larsson, and Edouard Choinière"
  class="news-figure"
>}}

Commit counts do not show the work of reviewers. Every change in GRASS is reviewed by another person before it is merged. Reviewers read and test the code, find problems before they reach users, and guide new contributors through their first changes, which takes time they could spend on their own work. In this release cycle, many reviews were assisted by AI tools, which reviewers used to examine changes more thoroughly, while the judgment and the decision to merge remained with the reviewer. Most reviews for this release were done by Edouard Choinière, Anna Petrášová, Václav Petráš, Nicklas Larsson, and Stefan Blumentrath.

The website changed a lot since 8.5.0 too. It now uses Bootstrap 5 and no longer needs jQuery, the [download](/download/) and [learn](/learn/) pages were redesigned, and a [community map](/about/community-map/) was added. Mobile layout and accessibility were improved. Most contributions to the website were made by Corey White, Anna Petrášová, Václav Petráš, Edouard Choinière, Markus Neteler, and Verónica Andreo.

Translations continue in [Weblate](https://weblate.osgeo.org/projects/grass-gis/), which automatically opens pull requests with translated chunks. Thank you to the translators in every language for your ongoing contributions.

## Support the project

<div id="fig-community-meeting" class="row">
<div class="col-md-7">

Many of the people behind this release contribute to GRASS without any dedicated financial support. Donations and sponsorships help sustain that work and bring contributors together in person, as at this year's Community Meeting [(Figure 9)](#fig-community-meeting).

Thank you to everyone who supported GRASS financially during this release cycle, from individual donors to corporate and institutional sponsors.

GRASS is a [NumFOCUS Fiscally Sponsored Project](https://numfocus.org/sponsored-projects) and an OSGeo Project. If you would like to help, you can [**donate to GRASS through NumFOCUS**](https://numfocus.org/donate-to-grass) or learn about other ways to contribute on our [sponsoring page](/contribute/sponsoring/).

{{< support-button text="Donate to GRASS" >}}

</div>
<div class="col-md-5">

{{< figure
  src="/images/news/grass_community_meeting_20260715.webp"
  link="/images/news/grass_community_meeting_20260715.webp"
  alt="Thirteen GRASS contributors, most in GRASS t-shirts, standing and sitting on a low stone wall in front of vineyards and green hills"
  caption="Figure 9. GRASS Community Meeting in San Michele all'Adige, July 2026"
  class="news-figure mt-0"
>}}

</div>
</div>

## Software download

**Packages and installers**

<div class="news-links">
<a class="news-stat" href="/download/#windows">
<span class="news-stat-icon"><i class="fa-brands fa-windows" aria-hidden="true"></i></span>
<span class="news-link-title">Windows</span>
<span class="news-stat-label">OSGeo4W installer</span>
</a>
<a class="news-stat" href="/download/#mac">
<span class="news-stat-icon"><i class="fa-brands fa-apple" aria-hidden="true"></i></span>
<span class="news-link-title">macOS</span>
<span class="news-stat-label">Installers and MacPorts</span>
</a>
<a class="news-stat" href="/download/#linux">
<span class="news-stat-icon"><i class="fa-brands fa-linux" aria-hidden="true"></i></span>
<span class="news-link-title">Linux</span>
<span class="news-stat-label">Packages for your distribution</span>
</a>
<a class="news-stat" href="/download/#conda">
<span class="news-stat-icon"><i class="fa-solid fa-cube" aria-hidden="true"></i></span>
<span class="news-link-title">conda</span>
<span class="news-stat-label">Windows, macOS, and Linux</span>
</a>
</div>

**Source code and more**

<ul class="list-unstyled ms-0 news-inline-links news-icon-list">
<li><i class="fa-brands fa-github fa-fw me-2 grass-green-dark" aria-hidden="true"></i>Source code on <a href="https://github.com/OSGeo/grass/releases/tag/8.6.0">GitHub</a> or <a href="/grass86/source/">grass.osgeo.org</a></li>
<li><i class="fa-solid fa-rocket fa-fw me-2 grass-green-dark" aria-hidden="true"></i><a href="https://mybinder.org/v2/gh/OSGeo/grass/8.6.0?urlpath=lab%2Ftree%2Fdoc%2Fexamples%2Fnotebooks%2Fjupyter_example.ipynb">Explore and try in Binder</a></li>
<li><i class="fa-solid fa-quote-right fa-fw me-2 grass-green-dark" aria-hidden="true"></i>Cite this release: DOI <a href="https://doi.org/10.5281/zenodo.25308621">10.5281/zenodo.25308621</a></li>
<li><i class="fa-solid fa-comments fa-fw me-2 grass-green-dark" aria-hidden="true"></i><a href="/about/community/">Get in touch with us</a></li>
</ul>

---

*This post was prepared by Corey White and Anna Petrasova on behalf of the GRASS community. The release itself is the work of a broad community of contributors, many of them acknowledged above, and many more visible on [GitHub](https://github.com/OSGeo/grass/graphs/contributors?from=5%2F8%2F2026&to=12%2F16%2F2026) and other places.*

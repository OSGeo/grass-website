---
title: "GRASS Annual Report 2026"
date: 2026-12-23T00:00:00-05:00
layout: "news"
author: Anna Petrášová
---

<!-- TODO: Set the date back to 2026-12-31 before merging. -->

2026 was the year of two feature releases. GRASS 8.5.0 in May brought the new Python API, JSON output, and the rewritten documentation, and GRASS 8.6.0 in December made raster processing faster on multiple cores. In between, GRASS arrived on conda-forge for every major platform, contributors met for a week in the Italian Alps, two Google Summer of Code projects finished, and the community elected a new Project Steering Committee.

Let's take a look back at what our community accomplished.

{{< figure
  src="/images/news/grass_community_meeting_20260715_group.webp"
  link="/images/news/grass_community_meeting_20260715.webp"
  alt="Thirteen GRASS contributors, most in GRASS t-shirts, standing and sitting on a low stone wall in front of vineyards and green hills"
  caption="GRASS Community Meeting in San Michele all'Adige, July 2026"
  class="news-figure news-figure-wide"
>}}

## Two feature releases

**GRASS 8.5.0.** After two years of development, [GRASS 8.5.0](/news/2026_05_08_grass_8_5_0_released/) was released on May 8 with more than 2570 changes. It was the first release under the new GRASS name and branding. The new [*grass.tools*](/grass86/manuals/python_intro.html) API presents GRASS tools as Python functions, dozens of tools gained JSON output, and the whole documentation was rewritten in Markdown, with Command line and Python examples on every manual page. The release also brought full CMake and MSVC build support and parallelized *r.mapcalc*.

**GRASS 8.6.0.** Seven months later, [GRASS 8.6.0](/news/2026_12_16_grass_8_6_0_released/) followed with more than 770 changes. Several raster tools now run up to 8 times faster with 8 threads, the GUI can run Jupyter notebooks and list time series in the Data Catalog, and addons and the conda package work on Windows. The CMake build now covers everything the Autotools build does.

The releases were prepared by Markus Neteler, Václav Petráš, Anna Petrášová, Nicklas Larsson, and Edouard Choinière.

<div class="row row-cols-1 row-cols-md-2 align-items-start">
<div class="col">

{{< figure
  src="/images/news/grass_8_5_doc_tabs.png"
  link="/images/news/grass_8_5_doc_tabs.png"
  alt="v.overlay page in the new GRASS documentation, showing tabs for Command line, Python (grass.tools), and Python (grass.script) usage"
  caption="Manual pages show each example for the command line and Python since GRASS 8.5.0"
  class="news-figure"
>}}

</div>
<div class="col">

{{< figure
  src="/images/news/grass_8_6_conda_windows.webp"
  link="/images/news/grass_8_6_conda_windows.webp"
  alt="GRASS GUI on Windows with a map of population density in Raleigh, roads, and lakes, and the Data Catalog and layers on the left"
  caption="GRASS installed from conda on Windows"
  class="news-figure"
>}}

</div>
</div>

**GRASS on conda-forge.** Since May, GRASS can be [installed with conda](/news/2026_05_27_grass_on_conda_forge/) on Windows, macOS, and Linux with `conda install -c conda-forge grass`. The package includes the GUI, and with GRASS 8.6.0, addons can be installed with *g.extension* also on Windows. This completes a major item of our [roadmap](/about/roadmap/). The work was led by Huidae Cho and Václav Petráš.

## Community Meeting in Italy

The [GRASS Community Meeting 2026](/news/2026_07_20_report_community_meeting_san_michele_2026/) took place July 11–19 at [Fondazione Edmund Mach](https://fmach.it/) in San Michele all'Adige, Trentino, Italy, a campus among vineyards and the foothills of the Dolomites.

The group reviewed and merged or closed more than 140 pull requests across the four main GRASS repositories, and five new contributors joined. The Jupyter integration in the GUI was merged during the week, new addons were added, and work started on building addons for Windows in CI.

Work on the website also started at the meeting and continued in the following months. The site moved to Bootstrap 5, the [download](/download/) and [learn](/learn/) pages were redesigned, a [community map](/about/community-map/) was added, and mobile layout and accessibility were improved. Most of this work was done by Corey White and Markus Neteler.

The meeting was supported by OSGeo, Bohannan Huston, Inc., and FOSSGIS e.V., and by the companies and institutions which donated the time of their employees.

{{< figure
  src="/images/news/grass_community_meeting_20260717_work.webp"
  link="/images/news/grass_community_meeting_20260717_work.webp"
  alt="GRASS contributors working on laptops at tables arranged in a U shape in a meeting room, listening to a presentation on i.hyper.export shown on a screen"
  caption="Working and presenting at the Community Meeting"
  class="news-figure"
>}}

## Google Summer of Code

[Both GRASS projects](/news/2026_08_24_gsoc_2026_results/) in this year's Google Summer of Code finished successfully, and both are part of GRASS 8.6.0.

**Faster raster processing on multiple cores.** Kaushik Raja parallelized *r.param.scale* and *r.geomorphon* and made good progress on parallel *r.proj*. Mentors: Huidae Cho, Anna Petrášová, and Václav Petráš.

**Time series in the Data Catalog.** Saket Kumar Mall brought space-time datasets into the Data Catalog of the GUI, with tools to create, manage, and animate them. Mentors: Anna Petrášová and Stefan Blumentrath.

{{< figure
  src="/images/news/r_geomorphon_benchmark_threads.png"
  link="/images/news/r_geomorphon_benchmark_threads.png"
  alt="Three plots for r.geomorphon with search radii of 10, 25, and 50 cells: run time by number of threads, speedup over one thread, and peak memory. With a radius of 50 cells, the run time drops from 143 seconds on one thread to 3.5 seconds on 64 threads."
  caption="Run time, speedup, and peak memory of r.geomorphon by number of threads"
  class="news-figure"
>}}

## Governance

In the [PSC elections](/news/2026_11_19_psc_election_results/) in November, 79 of 206 eligible voters elected five of the nine members of the Project Steering Committee. Corey White joined the PSC, and Verónica Andreo, Huidae Cho, Václav Petráš, and Anna Petrášová were re-elected. At its first meeting, the new PSC elected Anna Petrášová as its chair, taking over from Verónica Andreo, who had chaired the PSC since 2021.

Markus Neteler decided not to stand for re-election and left the PSC, which he had been part of since it was founded in 2006 and which he chaired until 2020. Markus remains active in the project. Thank you, Markus, for twenty years on the PSC, and thank you, Vero! Thanks also go to Hernán De Angelis, who once again served as the Chief Returning Officer of the elections.

The PSC also reviewed write access to the repositories: 15 members approved by the PSC have write access, and legacy accounts moved to the triage role.

{{< figure
  src="/images/news/2026_11_13_new_psc_meeting.webp"
  link="/images/news/2026_11_13_new_psc_meeting.webp"
  alt="The new GRASS PSC at its first meeting on November 13, 2026, in a video call"
  caption="First meeting of the new PSC, November 13, 2026"
  class="news-figure"
>}}

## New tools

**In GRASS.** Two tools were added to the core and are part of GRASS 8.6.0: [*v.ppa*](/grass86/manuals/v.ppa.html) for point pattern analysis, which computes the G, F, K, and L summary functions (Corey White), and [*v.geometry*](/grass86/manuals/v.geometry.html) for vector geometry measurements such as area, perimeter, length, and sinuosity (Anna Petrášová). GRASS 8.5.0 also brought two tools developed in the previous years to users: [*r.smooth.edgepreserve*](/grass86/manuals/r.smooth.edgepreserve.html) for edge-preserving smoothing of rasters (Māris Nartišs) and [*r.mask.status*](/grass86/manuals/r.mask.status.html), which reports whether a raster mask is active (Václav Petráš).

**In the addons.** About 40 tools were added to the [addons](/grass86/manuals/addons/), which are installed with *g.extension*. By topic:

- **Soils:** [*r.in.ssurgo*](/grass86/manuals/addons/r.in.ssurgo.html) downloads and imports SSURGO soil survey data, and [*r.soils.rosetta*](/grass86/manuals/addons/r.soils.rosetta.html) estimates soil hydraulic parameters (Corey White).
- **Hydrology and geomorphometry:** the [*r.dem*](/grass86/manuals/addons/r.dem.html) toolset for DEM co-registration, differencing, and topographic change analysis and [*r.noaa.atlas14*](/grass86/manuals/addons/r.noaa.atlas14.html) for NOAA precipitation-frequency data (Corey White), the [*r.richdem*](/grass86/manuals/addons/r.richdem.html) toolset for depression filling and breaching, flow accumulation, and terrain attributes (Andy Wickert), [*r.upflowlength*](/grass86/manuals/addons/r.upflowlength.html) (Huidae Cho), [*r.manning*](/grass86/manuals/addons/r.manning.html) (Anna Petrášová), and [*r.surf.volcano*](/grass86/manuals/addons/r.surf.volcano.html) (Hamish Bowman).
- **Climate and time series:** [*t.rast.climatologies*](/grass86/manuals/addons/t.rast.climatologies.html) and [*t.rast.aggregate.seasons*](/grass86/manuals/addons/t.rast.aggregate.seasons.html) (Luca Delucchi), and the [*t.rast.trend*](/grass86/manuals/addons/t.rast.trend.html) toolset for seasonal and trend decomposition (Paulo van Breugel).
- **Remote sensing:** the *i.hyper* tools [*i.hyper.atcorr*](/grass86/manuals/addons/i.hyper.atcorr.html), [*i.hyper.specresamp*](/grass86/manuals/addons/i.hyper.specresamp.html), and [*i.hyper.metadata*](/grass86/manuals/addons/i.hyper.metadata.html) for hyperspectral data (Alen Mangafić and Tomaž Žagar), [*i.omnicloudmask*](/grass86/manuals/addons/i.omnicloudmask.html) for cloud masks (Paulo van Breugel), [*i.sentinel3.import*](/grass86/manuals/addons/i.sentinel3.import.html) (Stefan Blumentrath), [*t.rast.vi*](/grass86/manuals/addons/t.rast.vi.html) for vegetation indices (Luca Delucchi), and [*v.photo.geometry*](/grass86/manuals/addons/v.photo.geometry.html) for aerial photos (Corey White).
- **Visualization:** [*r.barplot*](/grass86/manuals/addons/r.barplot.html), [*r.histogram*](/grass86/manuals/addons/r.histogram.html), and [*r.colors.qml*](/grass86/manuals/addons/r.colors.qml.html) and [*r.colors.toqml*](/grass86/manuals/addons/r.colors.toqml.html) to exchange color tables with QGIS (Paulo van Breugel), and [*r.anim.morph*](/grass86/manuals/addons/r.anim.morph.html) (Corey White).
- **Statistics and machine learning:** [*r.learn.assembly*](/grass86/manuals/addons/r.learn.assembly.html) and [*r.learn.report*](/grass86/manuals/addons/r.learn.report.html) for ensembles of scikit-learn models (Paulo van Breugel), and [*v.mgwr*](/grass86/manuals/addons/v.mgwr.html) for multiscale geographically weighted regression (Yuhang Zhang).
- **Data import and export:** [*r.in.ahn.laz*](/grass86/manuals/addons/r.in.ahn.laz.html) (Paulo van Breugel), and [*v.in.ags*](/grass86/manuals/addons/v.in.ags.html) for ArcGIS Server and [*r.out.3mf*](/grass86/manuals/addons/r.out.3mf.html) for 3D printing of terrain (Corey White).

{{< figure
  src="/images/news/i_hyper_import_prisma.webp"
  link="/grass86/manuals/addons/i.hyper.import.html"
  alt="False-color composite of a coastal plain with fields in green and pink, a river in dark blue, and a lagoon with barrier islands along the sea"
  caption="PRISMA SWIR-geology composite generated with i.hyper.import, part of the i.hyper toolset. Data: PRISMA Product © Italian Space Agency (ASI), used under ASI License to Use"
  class="news-figure"
>}}

The addons also got a pytest setup in CI, a guide for writing tests, a policy requiring tests for new addons, and a nightly build of addons for Windows.

## Tutorials and sample data

<div class="row">
<div class="col-md-7">

Our [tutorial platform](https://grass-tutorials.osgeo.org/) grew by **16 tutorials and translations**:

- Rajveer Bishnoi: [Basic Vector Data Analysis](https://grass-tutorials.osgeo.org/content/tutorials/vector_analysis/vector_analysis.html), [Visibility Analysis: Fire Lookout Towers](https://grass-tutorials.osgeo.org/content/tutorials/viewshed/visibility_analysis.html), and [Use GRASS tools in QGIS](https://grass-tutorials.osgeo.org/content/tutorials/grass_tools_in_qgis/grass_tools_in_qgis.html)
- Anna Petrášová: [Getting data into GRASS: building the North Carolina sample dataset](https://grass-tutorials.osgeo.org/content/tutorials/import_data/import_data.html)
- Corey White: [Estimating infiltration from soil survey data for overland flow modeling](https://grass-tutorials.osgeo.org/content/tutorials/soil_hydrology/soil_informed_overland_flow.html)
- Brendan Harmon: [Getting started with GRASS for Conda](https://grass-tutorials.osgeo.org/content/tutorials/conda/conda-quickstart.html)
- Adam B. Smith: [fasterRaster: Faster Raster Processing in R Using GRASS](https://grass-tutorials.osgeo.org/content/tutorials/fasterRaster/fasterRaster.html)
- Michael Barton: translations of his tutorials into Spanish with Eunice Villaseñor Iribe, on [terrain](https://grass-tutorials.osgeo.org/content/tutorials/terrain_and_DEMs/GRASS_terrain_es.html), [thematic maps](https://grass-tutorials.osgeo.org/content/tutorials/thematic_maps/thematic_maps_es.html), [movement](https://grass-tutorials.osgeo.org/content/tutorials/modeling_movement/GRASS_movement_es.html), and [remote sensing](https://grass-tutorials.osgeo.org/content/tutorials/remote_sensing_visualization/GRASS_remotesensing_es.html), and into Portuguese with Letícia Correa, on [remote sensing](https://grass-tutorials.osgeo.org/content/tutorials/remote_sensing_visualization/GRASS_remotesensing_pt.html)

The platform also links to tutorials hosted elsewhere:

- Corey White: [Geohazard Change Detection for Emergency Management](https://grass-tutorials.osgeo.org/content/tutorials/external/geohazards_workshop.html), a workshop from FOSS4G North America
- Giuseppe Amatulli: [Spatial Ecology: Geocomputation with GRASS](https://spatial-ecology.net/), in English and Spanish
- Benny Istanto, OSGeo Indonesia: [Drought and rainy-season analysis with GRASS and Python](https://osgeo.id/pygrass-climate-analysis/en/)

Giuseppe Amatulli also recorded six online training videos with English and Spanish subtitles, which reached about 120 people.

**New sample datasets.** Three new datasets are on the [sample data page](/download/data/): [Raleigh, North Carolina](/sampledata/raleigh_northcarolina_usa_epsg6542.zip), the new North Carolina sample dataset, [Flagstaff, Arizona](/sampledata/flagstaff_az_usa_epsg6341.zip), and [SECREF, Raleigh, North Carolina](/sampledata/secref_northcarolina_usa_epsg6542.zip), a high-resolution dataset for overland flow modeling. Raleigh and Flagstaff can also be downloaded directly from the GUI.

</div>
<div class="col-md-5">

{{< figure
  src="/images/news/flagstaff_high_slope.webp"
  link="https://grass-tutorials.osgeo.org/content/tutorials/terrain_and_DEMs/GRASS_terrain.html"
  alt="Shaded relief of the Flagstaff, Arizona area in gray with steep slopes of the volcanic cones, canyons, and mountains highlighted in blue and magenta"
  caption="Steep slopes in the new Flagstaff, Arizona sample dataset, from the terrain tutorial by Michael Barton"
  class="news-figure mt-0"
>}}

</div>
</div>

## Workshops, talks, and webinars

**Workshops**

- *Beyond the GIS Map: Open Source Tools for Geospatial Research* by Michael Barton and Eunice Villaseñor Iribe at Arizona State University in April, and in English and Portuguese by Michael Barton and Letícia Correa at the University of São Paulo in May.
- [*Point-Cloud Acrobatics: From Raw LiDAR to Stunning 3D Visuals*](https://github.com/mazingaro/pcacrobatics) by Alen Mangafić and Tomaž Žagar at FOSS4G 2026 in Japan in August.
- [*Geohazard Change Detection for Emergency Management with GRASS*](https://github.com/ncsu-geoforall-lab/geohazards-workshop) by Corey White at FOSS4G North America in November.
- [*Geospatial Modeling, Machine Learning, and an LLM Walk into a Bar: Mapping Stream Banks from Lidar*](https://github.com/ncsu-geoforall-lab/gis-week-2026) by Anna Petrášová at NC State GIS Week in November.

**Talks**

- At FOSS4G Italy in Trento in July, Verónica Andreo, then chair of the GRASS PSC, was interviewed in a [keynote](https://talks.osgeo.org/foss4g-it-2026/talk/DTRYYS/), and Luca Delucchi, Verónica Andreo, and Markus Neteler presented an [update on GRASS](https://talks.osgeo.org/foss4g-it-2026/talk/CUCGZP/).
- At FOSS4G 2026 in September, Alen Mangafić presented the [State of GRASS](https://talks.osgeo.org/foss4g-2026/talk/KUY9QP/), and Alen Mangafić, Tomaž Žagar, and Yann Chemin presented [hyperspectral imagery processing with *i.hyper*](https://talks.osgeo.org/foss4g-2026/talk/DRUBLN/). Markus Neteler was one of the keynote speakers [looking back on more than 20 years](https://talks.osgeo.org/foss4g-2026/talk/HNWCSE/) of the OSGeo community.
- At FOSS4G North America in November, Corey White presented the [State of GRASS](https://talks.osgeo.org/foss4g-na-2026/talk/8RDHTX/).

**Webinars**

- Corey White: [*Geomorphometry with GRASS*](https://www.youtube.com/watch?v=4la_zOc6OG8), a coffee talk for the International Society for Geomorphometry in April, and [*GRASS for Geomorphometry*](https://www.youtube.com/watch?v=ZAgQcL7FHqw) at the Carolina GIS Coffee Break in August
- Václav Petráš: [*GRASS as a Python Library*](https://www.youtube.com/watch?v=aHn1Ak4ctZA) at the Carolina GIS Coffee Break in October

## Publications

**Geomorphometry book.** The second edition of [*Geomorphometry: Concepts, Software, Applications*](https://shop.elsevier.com/books/geomorphometry/reuter/978-0-443-33376-7), edited by Hannes I. Reuter, Carlos H. Grohmann, and Vincent Lecours, has a chapter on [Geomorphometry in GRASS](https://doi.org/10.1016/B978-0-44-333376-7.00023-9) by Corey White, Helena Mitasova, Markus Neteler, Anna Petrášová, and Jaroslav Hofierka, with [code and data](https://github.com/geomorphometry/geomorphometrybook/tree/main/CH12) for its examples.

**Papers.** Several papers this year describe new GRASS tools or rely on them:

- Brendan A. Harmon, Anna Petrášová, and Václav Petráš: [*r.earthworks: a GRASS tool for terrain modeling*](https://doi.org/10.21105/joss.09270), Journal of Open Source Software
- Alen Mangafić and Tomaž Žagar: [*i.hyper: processing hyperspectral imagery in GRASS*](https://doi.org/10.5194/isprs-archives-xlviii-4-w20-2025-53-2026), ISPRS Archives
- Massimiliano Alvioli, Martina Burnelli, and Laura Melelli: [*Towards a comprehensive geodiversity assessment with a versatile GRASS GIS module: r.geodiversity*](https://doi.org/10.1016/j.ecoinf.2026.103849), Ecological Informatics
- Corey T. White, Pratikshya Regmi, William Reckling, and Helena Mitasova: [*Volumetric Change Detection with SfM Photogrammetry from Rapid-Response Aerial Imagery After Hurricane Helene*](https://doi.org/10.3390/rs18213766), Remote Sensing

{{< figure
  src="/images/news/r_earthworks_levees.webp"
  link="https://grass-tutorials.osgeo.org/content/tutorials/earthworks/levees.html"
  alt="Shaded relief of a coastal landscape in blue and green, with a long levee and a restored ridge modeled along a channel, and a legend of elevation change from -3.0 to 5.5"
  caption="Levee improvement and ridge restoration modeled with r.earthworks, from the tutorial on coastal infrastructure by Brendan Harmon"
  class="news-figure"
>}}

GRASS keeps being used and cited in research. GRASS' [Google Scholar](https://scholar.google.com/citations?user=gJ0ZB0cAAAAJ) profile, which tracks publications using GRASS, now counts more than **64,000 citations**, up from 51,000 last year.

## Contributors

More than **60 people** contributed commits to the [main repository](https://github.com/OSGeo/grass/graphs/contributors?from=1%2F1%2F2026&to=12%2F31%2F2026) this year. The top five, by commit count, were Václav Petráš, Edouard Choinière, Anna Petrášová, Saket Kumar Mall, and Nicklas Larsson. Most addons were written by Corey White and Paulo van Breugel.

Every change in GRASS is reviewed by another person before it is merged. Most reviews this year were done by Edouard Choinière, Anna Petrášová, Václav Petráš, Nicklas Larsson, and Stefan Blumentrath. Thank you to all the contributors, reviewers, translators, and everyone who answered questions, reported bugs, and taught GRASS to others.

## Looking ahead

Work on the next feature release, GRASS 8.7.0, is already underway. We also look forward to the 2027 Community Meeting, to Google Summer of Code, and to welcoming new contributors.

Much of the work on GRASS is done without dedicated funding. If GRASS is useful to you, please [support the project](/contribute/sponsoring/).

{{< support-button text="Donate to GRASS" >}}

Congratulations everyone on a great year!

---

*With input from the community, this report was prepared by Anna Petrášová (North Carolina State University).*

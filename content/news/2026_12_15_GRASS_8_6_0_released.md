---
title: "GRASS 8.6.0 released"
date: 2026-12-15T12:00:00-05:00
layout: "news"
author: Corey White
---

<a href="/images/logos/grass-logo/grass-logo-gradient-transparent@2x.png">
<img src="/images/logos/grass-logo/grass-logo-gradient-transparent@2x.png"
  alt="GRASS logo"
  title="Gradient version of the GRASS logo"
  width="30%" style="float:right;padding-left:25px;padding-bottom:25px">
</a>

## Seven months after 8.5

GRASS 8.6.0 is here. This feature release contains more than **770 changes** since 8.5.0, and it arrives seven months after it. Where 8.5.0 brought a new Python API, JSON output, and rewritten documentation all at once, 8.6.0 builds on that foundation: notebooks arrive in the desktop GUI, more tools run in parallel, the temporal tools speak JSON, and there are new tools for point pattern analysis and vector geometry.

## Notebooks meet the desktop

<a href="/grass86/manuals/jupyter_integrated_mode.png">
<img src="/grass86/manuals/jupyter_integrated_mode.png"
  alt="GRASS GUI with a Jupyter notebook open in a tab next to the map display"
  title="Jupyter notebook running inside the GRASS GUI in integrated mode"
  width="45%" style="float:left;padding-right:25px;padding-top:20px">
</a>

The biggest story in 8.6.0 is how much closer the GUI and Python have moved to each other.

**Jupyter in the GUI.** The GUI can now [start and manage Jupyter notebooks](/grass86/manuals/wxGUI.jupyter.html) for the current project, either in your web browser or embedded in the GUI as a tab. The work was led by Linda Karlovská with Tomáš Zigo, Edouard Choinière, Anna Petrášová, and Václav Petráš.

**Copy in Python.** Every tool dialog has a new *Copy in Python* button next to the existing *Copy* button. Fill in the dialog, click, and paste a working Python call into your script or notebook. This was contributed by Mykhailo Radchenko.

**Graphical Modeler and *grass.tools*.** Models can now be exported as Python scripts which use the *grass.tools* API introduced in 8.5, thanks to František Gurecký.

**More in the Data Catalog.** Space-time datasets are listed in the Data Catalog and can be displayed as an animation from there, the animation tool is now a tab in the main window, databases can be given aliases, and a status bar button shows the EPSG code of the current project. Much of this work came from Saket Kumar Mall.

The net effect: you can explore data in the GUI, copy what you did as Python, and continue in a notebook without leaving GRASS.

## More highlights

**New tools.** [*v.ppa*](/grass86/manuals/v.ppa.html) brings point pattern analysis to GRASS, and [*v.geometry*](/grass86/manuals/v.geometry.html) gives direct access to vector geometry measurements such as area, length, and perimeter.

**Parallelization.** *r.geomorphon*, *r.param.scale*, and *r.resamp.stats* gained OpenMP support. *r.mapcalc* now evaluates expressions with `rand()` in parallel and gives the same result for the same seed regardless of the number of threads. Parallel computation in *r.sim.water* and *r.sim.sediment* was reworked. *r.sun*, *r.sim*, and *v.surf.rst* now use the standard `nprocs` option, and *grass.script* has new *available_cpus()* and *resolve_nprocs()* functions.

**Point clouds and profiles.** *r.in.pdal* reads Cloud Optimized Point Cloud (COPC) files and only reads the part of the file which falls into the computational region. *r.profile* accepts vector lines as input and computes a profile for each line.

**Temporal framework.** *t.list*, *t.info*, *t.rast.univar*, *t.vect.db.select*, and *t.connect* have new output formats including JSON. *t.list* can list several dataset types at once and select mapsets. Connections to the temporal database are more robust, especially for mapsets which are only read. Stefan Blumentrath and Saket Kumar Mall did most of this work.

**More tool improvements.** *v.overlay* can remove small areas from its output with the new `minsize` option, *r.neighbors* has an `-n` flag to keep NULL cells from the input, *r.reclass.area* has `lower` and `upper` options and an `-i` flag, *i.albedo* supports Sentinel-2, *d.legend* draws logarithmic legends for ranges with non-positive values, and *i.group* finds groups in other mapsets.

**Starting and installing.** `grass -c` accepts any PROJ spatial reference ID, for example `grass -c ESRI:102022`. Two new sample datasets, Raleigh, NC and Flagstaff, AZ, can be downloaded from the GUI. *g.extension* no longer asks for a C compiler to install Python addons, and addons for Windows are now downloaded from grass.osgeo.org.

**New addon tools:** *i.hyper.atcorr*, *i.hyper.metadata*, *i.hyper.specresamp*, *i.omnicloudmask*, *i.sentinel3.import*, *r.anim.morph*, *r.barplot*, the *r.dem* toolset, *r.histogram*, *r.in.ahn.laz*, *r.in.ssurgo*, *r.noaa.atlas14*, *r.out.3mf*, *r.richdem*, *r.soils.rosetta*, *r.surf.volcano*, *r.upflowlength*, *t.rast.aggregate.seasons*, *t.rast.climatologies*, *t.rast.stl*, *t.rast.trend*, *t.rast.vi*, *v.in.ags*, and *v.photo.geometry*.

**Build systems.** The CMake build now produces the documentation and man pages and builds addons against an installed GRASS. Building with MSVC on Windows continued to improve. GRASS resources are no longer assumed to be in one directory, which prepares for installations following the Filesystem Hierarchy Standard. This work was led by Nicklas Larsson, Huidae Cho, Václav Petráš, and Edouard Choinière.

**Changes to check in your scripts.** In *r.sim.water* and *r.sim.sediment*, `niterations` was renamed to `duration` and `random_seed` to `seed`. *v.surf.rst* now uses one thread by default. The `-w` flag of *v.in.pdal* is deprecated.

The full list of changes is available in the [detailed announcement on GitHub](https://github.com/OSGeo/grass/releases/tag/8.6.0).

## Many hands

Over **50 people** contributed commits to the main repository for this release, and about thirty of them did so for the first time.

The top code contributors, by commit count, were Václav Petráš, Edouard Choinière, Anna Petrášová, Saket Kumar Mall, Nicklas Larsson, Corey White, Stefan Blumentrath, Rajveer Bishnoi, Bhuvan Somisetty, and Markus Neteler.

Translations continue in [Weblate](https://weblate.osgeo.org/projects/grass-gis/), which automatically opens pull requests with translated chunks. Thank you to the translators in every language for your ongoing contributions.

## Support the project

GRASS is a [NumFOCUS Fiscally Sponsored Project](https://numfocus.org/sponsored-projects) and an OSGeo Project. Many people contribute to GRASS without any dedicated financial support.

If you would like to help sustain this work, you can [**donate to GRASS through NumFOCUS**](https://numfocus.org/donate-to-grass) or learn more on our [sponsoring page](/contribute/sponsoring/).

## Software download

**Packages and installers**

- [Windows](/download/#windows)
- [macOS](/download/#mac)
- [Linux](/download/#linux)
- [conda](/download/#conda)

Packaging for these platforms is underway.

**Source code and extras**

- From [GitHub](https://github.com/OSGeo/grass/releases/tag/8.6.0) or [grass.osgeo.org](/grass86/source/)
- [Explore and try in Binder](https://mybinder.org/v2/gh/OSGeo/grass/8.6.0?urlpath=lab%2Ftree%2Fdoc%2Fexamples%2Fnotebooks%2Fjupyter_example.ipynb)
- DOI: [10.5281/zenodo.5176030](https://doi.org/10.5281/zenodo.5176030)

## More about GRASS

- Explore our [tutorials](https://grass-tutorials.osgeo.org/), covering both introductory material and advanced topics.
- See the [tool manual pages](/grass86/manuals/) for details and examples.
- [Get in touch with us.](/about/community/)
- Feel like supporting the project? [Donate](https://numfocus.org/donate-to-grass) or [sponsor us](/contribute/sponsoring/)!

Congratulations everyone on the release.

---

*This post was prepared by Corey White on behalf of the GRASS community. The release itself is the work of a broad community of contributors, many of them acknowledged above, and many more visible on [GitHub](https://github.com/OSGeo/grass/graphs/contributors?from=5%2F8%2F2026&to=12%2F15%2F2026) and other places.*

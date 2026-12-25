(() => {
  const guides = [
    {id:"bed",slug:"first-layer-not-sticking",title:"First layer won't stick",desc:"The print lifts, slides, or gets dragged around.",icon:"▱",tags:"bed adhesion first layer plate not sticking"},
    {id:"stringing",slug:"stringing",title:"Stringing and wisps",desc:"Fine plastic hairs stretch between separate parts.",icon:"〰",tags:"string oozing hairs wisps"},
    {id:"spaghetti",slug:"spaghetti",title:"Spaghetti / print came loose",desc:"The printer keeps going, but the part is no longer attached.",icon:"⌁",tags:"spaghetti detached failed loose print"},
    {id:"warping",slug:"warping",title:"Warping and lifted corners",desc:"Corners curl upward or the bottom edge pulls away.",icon:"⌒",tags:"warping curling corners lift bed"},
    {id:"shift",slug:"layer-shift",title:"Layer shift",desc:"Upper layers suddenly move sideways from the lower ones.",icon:"⇆",tags:"layer shift offset"},
    {id:"under",slug:"under-extrusion",title:"Under-extrusion",desc:"Gaps, weak walls, or missing lines appear in the print.",icon:"⋯",tags:"under extrusion gaps weak walls"},
    {id:"blobs",slug:"blobs-and-zits",title:"Blobs and zits",desc:"Small bumps appear on the outside of the model.",icon:"●",tags:"blobs zits bumps seam"},
    {id:"elephant",slug:"elephants-foot",title:"Elephant's foot",desc:"The bottom few layers bulge wider than the rest.",icon:"⬟",tags:"elephant foot first layer bulge"},
    {id:"clog",slug:"clogged-nozzle",title:"Possible clogged nozzle",desc:"Filament output becomes weak, uneven, or stops.",icon:"⊘",tags:"clogged nozzle blockage extrusion"},
  ];

  const guideContent = {
    bed:{heading:"Start with the plate and first layer",checks:[
      "Confirm the physical build plate is the one selected in your slicer. A mismatched plate profile can change the print settings.",
      "Clean and dry the plate using the plate maker's instructions. Skin oils and residue can affect adhesion.",
      "Run the printer's normal bed-leveling or first-layer calibration procedure if the manufacturer recommends it.",
      "Watch a small test print. Look for lines that are evenly placed and joined without being scraped flat.",
      "For a small or narrow model footprint, check whether a brim is appropriate in your slicer."
    ],material:{
      PLA:"Use the plate and filament combination recommended by the printer maker. Do not assume every surface needs glue.",
      PETG:"PETG can bond very strongly to some smooth PEI surfaces. Check the plate maker's release guidance before printing.",
      ABS:"Use the printer and filament maker's instructions for the correct plate and enclosure conditions.",
      TPU:"Follow the specific TPU profile and plate guidance; flexible materials can behave differently from PLA.",
      unsure:"Look up the plate compatibility table for the exact filament and build-plate surfaces."
    }},
    stringing:{heading:"Start with filament condition and the approved profile",checks:[
      "Check whether the filament has been exposed to moisture. Follow the filament maker's drying instructions for that material.",
      "Load the correct material profile in your slicer and verify that it matches the spool.",
      "Print a small stringing test before changing the profile used for a full-size model.",
      "If the test still strings, adjust only one variable at a time—temperature or retraction—within the printer and filament maker's guidance.",
      "Compare the result after each change. Avoid copying retraction values from a different printer or extruder."
    ],material:{
      PLA:"Start with the spool's recommended temperature range and a known-good PLA profile.",
      PETG:"PETG can be more prone to wisps. Filament condition and the correct profile are worth checking first.",
      ABS:"Use an ABS profile made for your printer; do not copy PLA retraction values.",
      TPU:"TPU is flexible and may need a material-specific profile. Avoid large retraction changes.",
      unsure:"Identify the material and check its recommended temperature and drying guidance first."
    }},
    spaghetti:{heading:"Stop the failed print safely, then find why it detached",checks:[
      "Stop the print using the printer's normal controls. Do not reach into a machine while the bed or toolhead is moving.",
      "Wait for hot surfaces to cool before touching or clearing the printer.",
      "Check whether the part lost bed adhesion, a tall section was knocked over, or an overhang had no support.",
      "For the next attempt, inspect the first layer and consider a brim or supports if the model needs more stability.",
      "Watch the first few layers of the next print so you can stop early if the same failure returns."
    ],material:{
      PLA:"Check the plate selection, plate cleanliness, and first layer before changing other settings.",
      PETG:"Check that the selected plate is approved for PETG and that the print can be released safely.",
      ABS:"Use the printer maker's recommended ABS setup; large parts can be more sensitive to cooling.",
      TPU:"Use the material-specific profile and watch whether the part is stable from the first layer.",
      unsure:"Verify the filament type and plate compatibility before starting another print."
    }},
    warping:{heading:"Improve the first layer before changing temperatures",checks:[
      "Clean the plate as directed by its manufacturer and confirm it is fully dry.",
      "Check that the selected plate type matches the actual surface installed on the printer.",
      "Look at the first layer: it should be consistent across the part, not thin in one area and loose in another.",
      "Consider a brim for a wide part or sharp corners if the slicer and model allow it.",
      "Keep the printer away from unexpected drafts and follow the material maker's enclosure guidance."
    ],material:{
      PLA:"PLA is often less prone to shrink-related warping, so start by checking plate cleanliness and first-layer quality.",
      PETG:"Use a plate surface recommended for PETG and check the maker's release instructions.",
      ABS:"ABS is more sensitive to uneven cooling; follow the printer maker's enclosure and ventilation guidance.",
      TPU:"Use the specific TPU profile and a plate surface approved for that material.",
      unsure:"Check the filament's recommended plate, temperature, and enclosure guidance before adjusting settings."
    }},
    shift:{heading:"Look for a collision or obstruction first",checks:[
      "Check whether a curled edge, loose part, or blob could have been struck by the moving toolhead.",
      "Make sure the printer was not bumped and that nothing can obstruct the bed or toolhead travel.",
      "Look for tangled cables, scraps, or objects near the printer's moving path—but only inspect after it has stopped.",
      "Try the printer maker's standard profile or a small test at a more conservative speed if the profile allows it.",
      "If the shift repeats, use the manufacturer's service guide for belt or motion-system checks. Do not guess at belt tension."
    ],material:{
      PLA:"A curled edge or loose part can be enough to cause a collision; review the first layer and model stability.",
      PETG:"Check for blobs or curled edges that the nozzle could catch.",
      ABS:"Check for warping first, since raised corners can interfere with the toolhead.",
      TPU:"Use the printer maker's TPU speed and profile recommendations.",
      unsure:"Start by checking for obstructions and anything the nozzle may have hit."
    }},
    under:{heading:"Check the filament path before changing flow settings",checks:[
      "Confirm the spool can turn freely and the filament is not crossed, tangled, or caught.",
      "Verify that the slicer profile matches the exact filament type and nozzle fitted to the printer.",
      "Check whether the problem began after a spool, nozzle, or profile change.",
      "If the printer has a built-in unload/reload or inspection procedure, follow the manufacturer instructions.",
      "Only use the official nozzle-clearing procedure for your exact printer. If it requires hot-end work or disassembly, use qualified support."
    ],material:{
      PLA:"Check the PLA profile and spool path first. Do not raise temperature outside the spool maker's range.",
      PETG:"Check for filament moisture and verify the profile is for the correct PETG.",
      ABS:"Use the printer maker's ABS profile and temperature range.",
      TPU:"Check the filament path carefully; flexible material needs a compatible feed path and profile.",
      unsure:"Identify the material first, then compare its profile with the spool label."
    }},
    blobs:{heading:"Find out whether the bumps follow the layer seam",checks:[
      "Look closely at where the bumps appear. A repeated vertical line can point to the layer seam.",
      "Check that the correct material profile is selected and that the filament is in good condition.",
      "Try a small test with the seam placed on a less visible edge if your slicer offers that option.",
      "If the profile is already correct, use a small test to adjust one setting at a time within the manufacturer's range.",
      "Avoid sanding or heating a finished model until you know the material and the safe finishing method."
    ],material:{
      PLA:"Start by checking seam placement and the approved PLA profile.",
      PETG:"Check for nozzle oozing and filament condition before making retraction changes.",
      ABS:"Stay within the ABS profile and use the recommended enclosure setup.",
      TPU:"Use a TPU-specific profile; avoid borrowing retraction values from rigid materials.",
      unsure:"Confirm the material before changing temperature or retraction."
    }},
    elephant:{heading:"Check the first layer and bottom-layer settings",checks:[
      "Inspect the bottom edge: elephant's foot is a flare on the lowest layers, not a bulge halfway up the model.",
      "Check whether the first layer looks overly flattened or pushed outward.",
      "Verify that the selected plate and material profile match the hardware and spool.",
      "Look for an elephant's-foot compensation setting in your slicer and read its help text before changing it.",
      "Make a small test after one adjustment. Do not randomly change the printer's Z offset."
    ],material:{
      PLA:"Start from the maker's standard PLA profile and inspect first-layer compression.",
      PETG:"Check the plate/material combination first; adhesion and release differ from PLA.",
      ABS:"Use the recommended ABS profile and verify the lower layers are not staying too soft.",
      TPU:"Follow the exact TPU profile; do not apply rigid-filament settings blindly.",
      unsure:"Identify the filament and check the slicer's profile before adjusting compensation."
    }},
    clog:{heading:"Treat a clog as a printer-specific maintenance issue",checks:[
      "Stop the print using the printer's controls if extrusion is inconsistent or has stopped.",
      "Check the filament spool and feed path for a snag before assuming the nozzle is blocked.",
      "Confirm the slicer profile matches the installed nozzle size and filament type.",
      "Use only the built-in maintenance or nozzle-clearing procedure documented for your exact printer model.",
      "If clearing the nozzle requires hot-end disassembly, special tools, or force, stop and use manufacturer support or a qualified repairer."
    ],material:{
      PLA:"Check for a tangled spool and verify that the profile matches your nozzle and filament.",
      PETG:"Check the feed path and use the manufacturer's PETG maintenance instructions.",
      ABS:"Use the correct ABS profile and official maintenance process.",
      TPU:"Flexible filament can be difficult to feed; verify that your printer supports the chosen material.",
      unsure:"Identify the material and nozzle first, then follow the printer's own maintenance instructions."
    }}
  };

  const form = document.getElementById("diagnostic-form");
  const result = document.getElementById("diagnostic-result");
  if (form && result) {
    const params = new URLSearchParams(window.location.search);
    const issue = params.get("issue");
    if (issue && form.querySelector('[name="symptom"][value="' + CSS.escape(issue) + '"]')) {
      form.querySelector('[name="symptom"][value="' + CSS.escape(issue) + '"]').checked = true;
    }
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const id = data.get("symptom");
      const material = data.get("material") || "unsure";
      const printer = data.get("printer") || "other";
      const recent = data.get("recent") || "nothing";
      const chosen = guides.find(g => g.id === id);
      const content = guideContent[id];
      if (!chosen || !content) return;
      const items = content.checks.map((text, index) => '<li>' + text + '</li>').join("");
      const materialNote = content.material[material] || content.material.unsure;
      const printerNote = printer === "bambu"
        ? "For Bambu printers, double-check that the selected plate and filament profiles match the hardware actually installed. Menu names vary by model and Bambu Studio version."
        : printer === "prusa"
        ? "For Prusa printers, use the profile and maintenance instructions for your exact model and sheet type."
        : printer === "creality"
        ? "For Creality printers, menu names and calibration steps vary by model. Use the model-specific manual before changing hardware settings."
        : "Printer controls and menu names vary. Use the manual for your exact model before changing machine settings.";
      const recentNote = recent === "filament" ? "Because you changed filament recently, first verify the material type, spool condition, and matching slicer profile."
        : recent === "plate" ? "Because the plate or nozzle changed recently, verify the installed part and its matching slicer/profile selection."
        : recent === "moved" ? "Because the printer was moved, check that it is stable and that nothing is obstructing its movement."
        : recent === "settings" ? "Because slicer settings changed recently, return to a known-good manufacturer profile and compare one change at a time."
        : "Start with the basic checks below, changing only one thing between test prints.";
      result.innerHTML =
        '<div class="result-top"><div><span class="kicker">YOUR STARTING POINT</span><h3>' + chosen.title + '</h3><p>' + recentNote + '</p></div><span class="guide-label">Triage guide</span></div>' +
        '<div class="result-columns"><div><h4>Check these in order</h4><ol class="result-list">' + items + '</ol></div>' +
        '<div class="result-side"><strong>Material note · ' + material.toUpperCase() + '</strong><p>' + materialNote + '</p><br><strong>Printer note</strong><p>' + printerNote + '</p></div></div>' +
        '<div class="result-actions"><a class="button button-dark" href="guides/' + chosen.slug + '.html">Open full guide ↗</a><button class="button button-outline button-small" type="button" id="copy-checklist">Copy checklist</button></div>' +
        '<p class="form-note" style="margin-top:13px">These are general triage steps, not machine-specific repair instructions. Follow your printer and filament manufacturers' + "'" + ' guidance.</p>';
      result.hidden = false;
      result.scrollIntoView({behavior:"smooth",block:"nearest"});
      const copy = document.getElementById("copy-checklist");
      if (copy) copy.addEventListener("click", async () => {
        const text = chosen.title + "\n" + recentNote + "\n\n" + content.checks.map((v,i)=>(i+1)+". "+v).join("\n") + "\n\nMaterial: "+materialNote+"\n"+printerNote;
        try { await navigator.clipboard.writeText(text); copy.textContent = "Copied"; }
        catch { copy.textContent = "Copy unavailable"; }
      });
      const url = new URL(window.location.href);
      url.searchParams.set("issue", id);
      history.replaceState({}, "", url);
    });
  }

  const search = document.getElementById("guide-search");
  const cards = Array.from(document.querySelectorAll(".guide-card"));
  const count = document.getElementById("guide-count");
  const noResults = document.getElementById("no-results");
  if (search && cards.length) {
    search.addEventListener("input", () => {
      const term = search.value.trim().toLowerCase();
      let visible = 0;
      cards.forEach(card => {
        const match = (card.dataset.search + " " + card.textContent).toLowerCase().includes(term);
        card.hidden = !match;
        if (match) visible++;
      });
      if (count) count.textContent = visible + (visible === 1 ? " guide" : " guides");
      if (noResults) noResults.hidden = visible !== 0;
    });
  }
})();
(() => {
  "use strict";
  // Load the original generated defect-photo sprite from same-site text chunks.
  // Keeping it as text avoids binary upload tooling; it is decoded only in the visitor's browser.
  const scriptUrl = document.currentScript && document.currentScript.src;
  if (scriptUrl && typeof fetch === "function" && typeof URL !== "undefined") {
    const assetBase = new URL(".", scriptUrl);
    Promise.all(["defects.1.b64","defects.2.b64","defects.3.b64"].map(name =>
      fetch(new URL(name, assetBase)).then(response => {
        if (!response.ok) throw new Error("Photo asset unavailable");
        return response.text();
      })
    )).then(parts => {
      const encoded = parts.join("").replace(/\\s/g, "");
      if (!/^[A-Za-z0-9+/]+={0,2}$/.test(encoded)) throw new Error("Invalid photo data");
      document.documentElement.style.setProperty("--defect-sprite",
        'url("data:image/webp;base64,' + encoded + '")');
    }).catch(() => {
      document.documentElement.style.setProperty("--defect-sprite", "none");
    });
  }

  const issues = [
    {
      id:"bed", slug:"first-layer-not-sticking", title:"First layer won't stick",
      photo:"photo--bed", short:"The print lifts, slides, or gets dragged around.",
      question:"What does the first layer look like?",
      choices:[
        {value:"separate",label:"The lines sit apart or look round",cause:"First-layer setup or plate-profile mismatch",why:"Separate or rounded lines suggest the first layer may not be placed consistently, or the selected plate profile may not match the surface installed.",checks:["Compare the physical build plate with the plate selected in the slicer.","Clean and fully dry the plate using its manufacturer's instructions.","Run the printer's normal first-layer or bed-calibration procedure.","Watch a small first-layer test before retrying the full model."]},
        {value:"lift",label:"Corners or edges start peeling up",cause:"Plate grip, surface condition, or cooling",why:"An edge that lifts during printing points toward adhesion or uneven cooling before it points toward a complicated machine fault.",checks:["Clean the plate using the plate maker's approved method.","Confirm the filament and plate surface are compatible.","Keep the printer away from unexpected drafts, following its manual.","Consider a brim for a small footprint or sharp corners."]},
        {value:"scrape",label:"The nozzle drags or scrapes across the layer",cause:"First-layer calibration may be too close or uneven",why:"Scraping is a reason to stop and check calibration rather than keep running the print.",checks:["Stop the print using the printer's normal controls if the nozzle is scraping.","Let moving and hot parts reach a safe state before inspection.","Check the model-specific first-layer calibration instructions.","Inspect the build plate for marks before running another test."]},
        {value:"release",label:"The print sticks at first, then comes loose later",cause:"Part stability or adhesion during the print",why:"A part that starts attached but later releases may have too little contact area, lifted corners, or a collision during printing.",checks:["Check whether the base is narrow or the model is tall and easy to knock over.","Inspect the first layer and plate condition.","Use a brim when the model's footprint needs more support.","Check whether a curled edge or loose support could have been struck."]}
      ]
    },
    {
      id:"stringing", slug:"stringing", title:"Stringing and wisps",
      photo:"photo--stringing", short:"Fine plastic hairs stretch between separate parts.",
      question:"What do the strands look like?",
      choices:[
        {value:"fine",label:"Very fine hairs between separate parts",cause:"Filament condition or travel/retraction profile",why:"Fine wisps can be related to moisture, temperature, or retraction. The right first check is the material and printer profile, not a copied setting.",checks:["Check the spool's storage history and the filament maker's drying guidance.","Confirm the slicer profile matches the exact filament and printer.","Run a small stringing test with the existing profile.","If needed, adjust one temperature or retraction variable within manufacturer guidance."]},
        {value:"thick",label:"Thicker strings or blobs of plastic",cause:"Oozing or an unsuitable material profile",why:"Heavier strings can point to excess oozing or a profile that does not suit the filament.",checks:["Confirm the material profile and nozzle selection.","Check the spool label for its recommended range.","Try a small test before changing a large print's settings.","Change only one setting at a time and compare the result."]},
        {value:"rough",label:"The surface looks rough and the filament pops",cause:"Moisture in the filament is worth checking",why:"A rough surface and popping sounds can be clues of moisture, although they are not proof by themselves.",checks:["Check the spool's storage conditions.","Use only the filament maker's drying instructions for that material.","Keep the spool dry after any approved drying process.","Retest using the normal material profile before changing retraction."]},
        {value:"new-spool",label:"It started with a new spool",cause:"The new spool or its profile may not match",why:"The timing makes the new filament, its condition, or the selected material profile a useful first place to look.",checks:["Check the exact material printed on the spool label.","Select a matching manufacturer or filament profile.","Check whether the spool has been stored in a damp environment.","Run a small test with no other settings changed."]}
      ]
    },
    {
      id:"spaghetti", slug:"spaghetti", title:"Spaghetti / print came loose",
      photo:"photo--spaghetti", short:"The printer keeps going, but the part is no longer attached.",
      question:"What happened just before the loose filament appeared?",
      choices:[
        {value:"part-loose",label:"The whole part lifted off the plate",cause:"The part lost bed adhesion",why:"When the entire part detaches, plate condition, first-layer quality, and the model's contact area are the first clues.",checks:["Stop the failed job using the normal controls.","Wait for hot surfaces and moving parts to become safe before clearing anything.","Check plate compatibility and cleanliness.","Review the first layer and consider a brim if the model has a small footprint."]},
        {value:"support",label:"A support or thin section failed",cause:"The model may need better support or stability",why:"If a thin feature or support fails first, the model may need a different orientation or more suitable support.",checks:["Stop the failed job and allow the printer to cool before inspection.","Preview the model in the slicer to locate unsupported areas.","Check support placement and the model orientation.","Try a small test section before rerunning the entire model."]},
        {value:"collision",label:"The nozzle seemed to hit the model",cause:"A raised edge, blob, or loose part may have caused a collision",why:"A collision can knock a print loose and leave the printer extruding into empty space.",checks:["Stop the printer with its normal controls.","Check for curled edges, blobs, or detached supports after the machine is idle.","Look for obstructions around the printer's movement path.","If a collision repeats, consult the exact model's service guide."]},
        {value:"unknown",label:"I'm not sure what happened",cause:"Start by checking the point where the print first failed",why:"A failed print is easier to diagnose when you identify whether the base, supports, or a later feature failed first.",checks:["Stop the failed job and wait for safe cooldown.","Check whether the model detached, tipped over, or failed at a support.","Review the first layer and the slicer's support preview.","Watch the first layers of the next small test."]}
      ]
    },
    {
      id:"warping", slug:"warping", title:"Warping and lifted corners",
      photo:"photo--warping", short:"Corners curl upward or the bottom edge pulls away.",
      question:"Where do you see the warping?",
      choices:[
        {value:"bottom-corners",label:"One or more bottom corners curl upward",cause:"Cooling shrinkage combined with weak edge adhesion",why:"Curling corners often show up when the part contracts as it cools or the edges do not grip the plate evenly.",checks:["Clean and dry the plate as its maker recommends.","Confirm the selected plate profile matches the installed surface.","Consider a brim for wide flat parts or sharp corners.","Keep the printer away from drafts and follow enclosure guidance for the material."]},
        {value:"whole-base",label:"The whole base starts lifting",cause:"Build-plate preparation or material/plate compatibility",why:"A whole base lifting points toward the plate, first layer, or material profile before advanced settings.",checks:["Check the physical plate and slicer plate selection.","Clean the surface using the maker's instructions.","Confirm that the filament is approved for that surface.","Check the first layer across the full footprint."]},
        {value:"higher",label:"Layers split or curl higher up the model",cause:"The upper print may be cooling or bonding unevenly",why:"A split higher in the part is different from corners curling off the bed; material profile and surrounding airflow are useful clues.",checks:["Confirm the material profile matches the spool.","Check the printer maker's enclosure and airflow guidance for the filament.","Inspect the slicer preview for thin walls or abrupt geometry changes.","Run a small test before changing temperature or fan settings."]},
        {value:"not-sure",label:"I'm not sure where it starts",cause:"Start by checking the base and first layer",why:"The first distinction is whether the print is lifting from the plate or splitting higher in the model.",checks:["Inspect the base and identify the first area that lifts.","Check plate cleanliness and selected plate type.","Confirm the material profile.","Change one variable at a time on a small test."]}
      ]
    },
    {
      id:"shift", slug:"layer-shift", title:"Layer shift",
      photo:"photo--shift", short:"Upper layers suddenly move sideways from the lower ones.",
      question:"How does the shift appear?",
      choices:[
        {value:"single-step",label:"One sharp sideways step, then it continues normally",cause:"A collision or movement obstruction is a likely first check",why:"A sudden, clean offset can happen after the toolhead or bed meets an obstruction or the printer is bumped.",checks:["Stop and let the printer become idle before inspecting it.","Check for a curled edge, blob, or loose support that could have been struck.","Look for objects or cables in the printer's movement path.","Use the manufacturer's model-specific service guidance if the shift repeats."]},
        {value:"repeated",label:"The print gradually drifts or shifts more than once",cause:"Motion or setup issue needs model-specific inspection",why:"Repeated shifts deserve a check of the printer's movement system using the exact service instructions.",checks:["Check that the printer is stable and has not been bumped.","Look for obvious obstructions only when the printer is idle.","Try a small test with a known-good manufacturer profile.","If it repeats, use the model-specific motion-system service guide."]},
        {value:"after-collision",label:"It happened after the nozzle hit a raised area",cause:"The nozzle may have struck a curled edge or loose feature",why:"The timing makes a collision the most useful clue to follow first.",checks:["Stop the print if it is still running.","Inspect the model for curled edges, loose supports, or blobs once safe.","Check the build plate and first layer before retrying.","Use a small test and monitor the early layers."]},
        {value:"unknown",label:"I'm not sure",cause:"Check for a collision or obstruction first",why:"A visible offset can have more than one cause, so start with safe visual checks before considering repairs.",checks:["Check whether the printer was bumped.","Look for obvious objects or tangled cables in the movement path when idle.","Try a known-good profile and a small test.","Do not guess at belt tension or disassemble the machine."]}
      ]
    },
    {
      id:"under", slug:"under-extrusion", title:"Under-extrusion",
      photo:"photo--under", short:"Gaps, weak walls, or missing lines appear in the print.",
      question:"What do the missing lines look like?",
      choices:[
        {value:"gaps",label:"Gaps appear across walls or top surfaces",cause:"Filament feed, profile, or flow mismatch",why:"Gaps can come from an interrupted feed or a profile that does not match the nozzle and material.",checks:["Check that the spool turns freely and the filament is not tangled.","Verify the slicer profile matches the material and installed nozzle.","Think about whether the issue began after a spool, nozzle, or profile change.","Use the printer's documented reload procedure if needed."]},
        {value:"mid-print",label:"It starts normally, then extrusion becomes weak",cause:"A feed interruption or partial obstruction may be developing",why:"A print that begins normally and later loses flow points toward something changing during the job, such as the feed path or an obstruction.",checks:["Stop the failed print using the normal controls.","Check for a spool snag once the printer is idle.","Confirm the selected filament and nozzle profile.","Use only the official maintenance procedure for the exact printer model."]},
        {value:"clicking",label:"The extruder clicks or filament stops moving",cause:"The filament path or nozzle may need manufacturer-guided inspection",why:"Clicking with weak extrusion can happen when the filament cannot feed as expected. The cause needs a model-specific check.",checks:["Stop the print rather than letting it continue without extrusion.","Check the spool for a snag or tangled filament.","Confirm the material and nozzle profile are correct.","Follow the printer maker's reload and maintenance guidance."]},
        {value:"rough",label:"The walls look thin, rough, or inconsistent",cause:"Material profile or filament condition is worth checking",why:"Uneven wall quality can be caused by an unsuitable profile or filament condition as well as feed problems.",checks:["Confirm the active material profile matches the spool.","Check the filament's storage and drying guidance.","Check the spool path for drag or tangles.","Run a small test before adjusting flow settings."]}
      ]
    },
    {
      id:"blobs", slug:"blobs-and-zits", title:"Blobs and zits",
      photo:"photo--blobs", short:"Small bumps appear on the outside of the model.",
      question:"Where do the bumps appear?",
      choices:[
        {value:"vertical-line",label:"They form a vertical line on one side",cause:"The layer seam is a strong first clue",why:"Bumps that repeat in one vertical line can line up with the layer start/stop seam.",checks:["Preview the seam position in your slicer.","Try moving the seam to a less visible edge on a small test.","Confirm the correct material profile is selected.","Only then test one small setting change if the profile guide suggests it."]},
        {value:"random",label:"They appear randomly across the surface",cause:"Oozing or filament condition may be involved",why:"Random bumps are less likely to be explained by seam position alone.",checks:["Check the filament's storage and drying guidance.","Confirm the material profile matches the spool.","Use a small test to compare results.","Change only one supported setting at a time."]},
        {value:"travel",label:"They appear near travel moves or where a new section starts",cause:"Oozing or seam behaviour is worth checking",why:"The pattern near starts and travel moves can help separate seam marks from random surface defects.",checks:["Inspect seam placement in the slicer preview.","Check the active filament and printer profile.","Run a small test with the seam moved if appropriate.","Compare one change at a time."]},
        {value:"unknown",label:"I'm not sure",cause:"Look for a repeated seam pattern first",why:"A vertical pattern is a useful clue because it may point to the layer seam, while random bumps suggest a wider set of causes.",checks:["Look at the model from several sides.","Check whether bumps line up vertically.","Confirm the filament profile.","Use a small test before changing settings."]}
      ]
    },
    {
      id:"elephant", slug:"elephants-foot", title:"Elephant's foot",
      photo:"photo--elephant", short:"The bottom few layers bulge wider than the rest.",
      question:"How much of the print is wider?",
      choices:[
        {value:"bottom-only",label:"Only the first few layers flare outward",cause:"First-layer compression or elephant's-foot compensation",why:"A flare limited to the bottom edge is consistent with first-layer compression or slicer compensation.",checks:["Inspect whether the first layer looks excessively squashed.","Confirm the correct plate and material profile are selected.","Look for elephant's-foot compensation in the slicer and read its help text.","Make one small test change; do not guess at Z-offset."]},
        {value:"whole-model",label:"The entire model is wider than expected",cause:"Model scale or slicer dimensions may be the issue",why:"If the whole part is oversized, it is less likely to be the classic first-layer elephant's-foot effect.",checks:["Check the model dimensions in the slicer preview.","Confirm that the model was not scaled accidentally.","Check the selected printer and extrusion profile.","Print a small dimensional test before adjusting machine calibration."]},
        {value:"rough-base",label:"The bottom edge is rough and over-squashed",cause:"First-layer calibration is worth checking",why:"A rough, over-compressed base can indicate a first-layer setup issue.",checks:["Stop if the nozzle scrapes the plate.","Use the printer's standard first-layer calibration process.","Confirm the physical plate matches the selected profile.","Avoid arbitrary Z-offset changes."]},
        {value:"unknown",label:"I'm not sure",cause:"Compare the base width with the upper walls",why:"The key clue is whether the flare is limited to the first layers or continues through the whole object.",checks:["Compare the bottom edge with the walls above it.","Check model scale and slicer dimensions.","Inspect first-layer quality.","Use the printer's calibration guide if the base is over-compressed."]}
      ]
    },
    {
      id:"clog", slug:"clogged-nozzle", title:"Possible clogged nozzle",
      photo:"photo--clog", short:"Filament output becomes weak, uneven, or stops.",
      question:"What happens when the printer tries to extrude?",
      choices:[
        {value:"none",label:"No filament comes out",cause:"Feed path or nozzle obstruction needs checking",why:"No output can have several causes, including a spool snag or an obstruction. Start with checks that do not involve disassembly.",checks:["Stop the print using the normal controls.","Check for an obvious spool snag when the printer is idle.","Verify the selected material and nozzle profile.","Follow the printer maker's official maintenance procedure."]},
        {value:"intermittent",label:"Filament comes out, but in weak or uneven spurts",cause:"A partial obstruction or feed issue may be present",why:"Uneven output suggests the filament is not being delivered consistently.",checks:["Stop the print if extrusion remains inconsistent.","Check the spool path for drag or tangles.","Confirm the selected filament and nozzle profile.","Use only the manufacturer's nozzle inspection or clearing procedure."]},
        {value:"clicks",label:"The extruder clicks or struggles to feed",cause:"The filament path may be resisting or the hotend may need service",why:"Clicking is a clue that the feed is not proceeding normally, but it does not prove the nozzle is clogged.",checks:["Stop the print rather than forcing more filament through.","Check for a visible spool tangle when the machine is idle.","Verify the filament and nozzle profile.","Escalate to the model-specific maintenance guide if needed."]},
        {value:"after-change",label:"It started after changing filament or nozzle",cause:"The recent hardware or material change is the first clue",why:"The timing suggests checking the installed nozzle, filament path, and matching slicer profile before other changes.",checks:["Confirm the installed nozzle size and slicer selection match.","Confirm the filament is loaded according to the printer manual.","Use the documented unload/reload routine if needed.","Do not disassemble a hotend using generic instructions."]}
      ]
    }
  ];

  const materials = [
    ["PLA","PLA"],["PETG","PETG"],["ABS / ASA","ABS / ASA"],["TPU","TPU / flexible"],["Other","Other / composite"],["Not sure","Not sure"]
  ];
  const changes = [
    ["none","Nothing obvious / not sure"],
    ["filament","Changed to a new filament spool"],
    ["plate","Changed the build plate or nozzle"],
    ["profile","Changed slicer settings or print profile"],
    ["moved","Moved the printer or did maintenance"],
    ["model","Only this model or file fails"]
  ];
  const machineNotes = {
    "Bambu Lab":"Check the selected printer, plate, nozzle, and filament profiles in Bambu Studio or the printer interface. The exact menu names vary by model.",
    "Creality":"Use the material, nozzle, and calibration instructions for your exact Creality model; menus and hardware differ across the range.",
    "Prusa":"Confirm the printer profile and sheet type match your exact Prusa model and installed build sheet.",
    "Anycubic":"Confirm the selected machine and material profiles match the exact Anycubic printer and hardware.",
    "Elegoo":"Check the slicer profile and maintenance guide for the exact Elegoo model.",
    "Other / not sure":"Use the manual for the exact printer model before changing calibration or hardware settings."
  };
  const materialNotes = {
    "PLA":"Use the spool maker's PLA range and the printer's approved plate profile. Start with a known-good PLA profile.",
    "PETG":"PETG can bond very strongly to some smooth surfaces. Check the build-plate maker's release guidance before printing.",
    "ABS / ASA":"Follow the printer maker's enclosure, ventilation, and material guidance for ABS/ASA.",
    "TPU / flexible":"Use a TPU-specific profile and verify that your printer supports the chosen flexible filament.",
    "Other / composite":"Check the exact filament maker's profile and hardware compatibility guidance.",
    "Not sure":"Read the spool label and identify the material before changing temperatures or extrusion settings."
  };
  const changeFindings = {
    filament:{title:"The new filament or its profile",reason:"The issue began after a spool change, so material identity, spool condition, and the matching profile should be checked before changing printer hardware.",checks:["Read the exact material from the spool label.","Select the matching printer/filament profile.","Check the spool's storage condition and maker's drying guidance."]},
    plate:{title:"The changed plate or nozzle setup",reason:"A plate or nozzle change can make the slicer profile no longer match the installed hardware.",checks:["Compare the installed plate/nozzle with the slicer selection.","Confirm the selected printer and plate profile.","Use the hardware maker's setup or calibration instructions."]},
    profile:{title:"A changed slicer setting",reason:"A recently changed profile gives you a useful comparison point. Returning to a known-good baseline can isolate the cause.",checks:["Save the current project so changes are reversible.","Compare against a known-good manufacturer profile.","Change one setting at a time and keep a small test print."]},
    moved:{title:"A changed printer position or setup",reason:"A moved printer or recent maintenance can introduce a new obstruction or setup difference.",checks:["Check that the printer is stable and nothing obstructs movement.","Inspect only when the machine is idle and safe to touch.","Use the manufacturer's model-specific service instructions if something looks wrong."]},
    model:{title:"The model or slicer preview",reason:"If only one model fails, the geometry, supports, orientation, or sliced file may be more relevant than the printer itself.",checks:["Preview the sliced model layer by layer.","Check thin features, unsupported areas, and contact with the plate.","Try a known-good small test model to compare."]}
  };
  const cautionByIssue = {
    bed:"If the nozzle is scraping the plate, stop the print. Do not keep running it or guess at a Z-offset.",
    spaghetti:"Stop a failed job using the normal controls. Let the printer cool before clearing filament, and keep hands away from moving parts.",
    shift:"Do not guess at belt tension or disassemble the motion system. Repeated shifts need the exact model's service instructions.",
    under:"Do not poke or disassemble a hot nozzle based on generic advice. Use the printer's documented maintenance procedure.",
    clog:"Hot ends can cause burns. Do not use improvised tools or force; follow the manufacturer's exact nozzle-clearing procedure."
  };

  const wizard = document.getElementById("diagnostic-wizard");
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

  if (!wizard) return;
  const state = {step:0,issue:"",brand:"Other / not sure",model:"",material:"",detail:"",recent:"none",photo:null,photoUrl:""};
  const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const getIssue = () => issues.find(x => x.id === state.issue);
  const progress = () => '<div class="wizard-progress"><div class="wizard-progress-track"><span style="width:'+(((state.step+1)/5)*100)+'%"></span></div><span>STEP '+(state.step+1)+' OF 5</span></div>';
  const backButton = () => state.step===0 ? "" : '<button class="button button-outline" type="button" data-back>← Back</button>';

  function renderStep() {
    let body = "";
    if (state.step===0) {
      body = '<span class="kicker">QUESTION 1</span><h3>What went wrong?</h3><p class="wizard-intro">Choose the picture and description that come closest to your print.</p><div class="wizard-issue-grid">'+issues.map(x =>
        '<label class="wizard-issue"><input type="radio" name="issue" value="'+x.id+'" '+(state.issue===x.id?"checked":"")+'><span class="wizard-choice"><span class="wizard-choice-photo '+x.photo+'" role="img" aria-label="Illustrative photo: '+escapeHtml(x.title)+'"></span><strong>'+escapeHtml(x.title)+'</strong><small>'+escapeHtml(x.short)+'</small></span></label>'
      ).join("")+'</div>';
    } else if (state.step===1) {
      const brands=["Bambu Lab","Creality","Prusa","Anycubic","Elegoo","Other / not sure"];
      body = '<span class="kicker">QUESTION 2</span><h3>Which printer are you using?</h3><p class="wizard-intro">The exact model helps us avoid suggesting the wrong menu or maintenance steps. You can skip the model if you do not know it.</p><div class="wizard-field"><label for="brand">Printer brand</label><select id="brand" name="brand">'+brands.map(x=>'<option value="'+x+'" '+(state.brand===x?"selected":"")+'>'+x+'</option>').join("")+'</select></div><div class="wizard-field"><label for="model">Model <span class="optional">(optional)</span></label><input id="model" name="model" maxlength="60" placeholder="Example: P1S, Ender-3 V3 SE, MK4S" value="'+escapeHtml(state.model)+'"></div><p class="wizard-hint">This is used only to tailor the wording of your guide. We will not assume a repair procedure from the brand alone.</p>';
    } else if (state.step===2) {
      body = '<span class="kicker">QUESTION 3</span><h3>What filament are you printing with?</h3><p class="wizard-intro">Choose the material printed on the spool label. Different materials need different profiles and plate guidance.</p><div class="wizard-material-grid">'+materials.map(x=>
        '<label class="wizard-radio"><input type="radio" name="material" value="'+x[0]+'" '+(state.material===x[0]?"checked":"")+'><span>'+x[1]+'</span></label>'
      ).join("")+'</div>';
    } else if (state.step===3) {
      const issue=getIssue();
      body = '<span class="kicker">QUESTION 4</span><h3>'+escapeHtml(issue.question)+'</h3><p class="wizard-intro">This answer helps us choose the most relevant first checks for this particular failure.</p><div class="wizard-answer-list">'+issue.choices.map(x=>
        '<label class="wizard-answer"><input type="radio" name="detail" value="'+x.value+'" '+(state.detail===x.value?"checked":"")+'><span>'+escapeHtml(x.label)+'</span></label>'
      ).join("")+'</div>';
    } else if (state.step===4) {
      body = '<span class="kicker">QUESTION 5</span><h3>Did anything change before this print?</h3><p class="wizard-intro">A recent change is often a useful clue. Pick the closest answer, or leave it as “nothing obvious”.</p><div class="wizard-answer-list">'+changes.map(x=>
        '<label class="wizard-answer"><input type="radio" name="recent" value="'+x[0]+'" '+(state.recent===x[0]?"checked":"")+'><span>'+x[1]+'</span></label>'
      ).join("")+'</div><div class="photo-input-block"><label for="photo-file">Add a photo (optional)</label><input type="file" id="photo-file" accept="image/jpeg,image/png,image/webp"><small>Photo preview only: this version does not send or AI-analyze your image. Maximum 5 MB. Your photo stays in this browser.</small>'+(state.photoUrl?'<div class="photo-preview"><img src="'+state.photoUrl+'" alt="Your uploaded print photo preview"><span>'+escapeHtml(state.photo.name)+' · stored in this tab only</span></div>':"")+'</div>';
    }
    const final = state.step===4;
    wizard.innerHTML = progress()+
      '<div class="wizard-step">'+body+'</div>'+
      '<div class="wizard-controls">'+backButton()+
      (final?'<button class="button button-dark" type="button" data-generate>Build my troubleshooting plan ↗</button>':'<button class="button button-dark" type="button" data-next>Continue →</button>')+
      '</div><p class="wizard-error" id="wizard-error" role="alert" hidden></p>';
  }

  function selectedChoice() {
    const issue=getIssue();
    return issue ? issue.choices.find(x=>x.value===state.detail) : null;
  }

  function makeReport() {
    const issue=getIssue();
    const choice=selectedChoice();
    const primary=choice || issue.choices[issue.choices.length-1];
    const context=changeFindings[state.recent];
    const firstChecks=primary.checks.slice();
    if (context) context.checks.forEach(x=>{if(!firstChecks.includes(x)&&firstChecks.length<6)firstChecks.push(x);});
    const materialNote=materialNotes[state.material] || materialNotes["Not sure"];
    const machineNote=machineNotes[state.brand] || machineNotes["Other / not sure"];
    const caution=cautionByIssue[state.issue] || "Follow the instructions for your exact printer and material. Stop if the machine behaves unusually.";
    const machine=(state.brand && state.brand!=="Other / not sure" ? state.brand : "")+(state.model ? (state.brand && state.brand!=="Other / not sure"?" ":"")+state.model : "");
    return {issue,choice:primary,context,checks:firstChecks.slice(0,6),materialNote,machineNote,caution,machine:machine||"Printer not specified",material:state.material||"Not sure"};
  }

  function renderReport() {
    const r=makeReport();
    const reportText=[
      "LayerAid troubleshooting plan",
      "Problem: "+r.issue.title,
      "Printer: "+r.machine,
      "Filament: "+r.material,
      "Visible clue: "+r.choice.label,
      "Most relevant starting point: "+r.choice.cause,
      "Why: "+r.choice.why,
      "",
      "Checks:",
      ...r.checks.map((x,i)=>(i+1)+". "+x),
      "",
      "Material note: "+r.materialNote,
      "Printer note: "+r.machineNote,
      "Safety: "+r.caution,
      "This is a starting hypothesis, not a guaranteed diagnosis."
    ].join("\\n");
    wizard.innerHTML = '<div class="diagnosis-result">'+
      '<div class="result-banner"><span class="kicker">YOUR PERSONALIZED STARTING PLAN</span><h3>'+escapeHtml(r.issue.title)+'</h3><p>Ranked using your printer brand, filament, visible clue, and recent changes.</p></div>'+
      '<div class="result-meta"><span><b>Printer</b>'+escapeHtml(r.machine)+'</span><span><b>Filament</b>'+escapeHtml(r.material)+'</span><span><b>Clue</b>'+escapeHtml(r.choice.label)+'</span></div>'+
      '<section class="result-reason"><span class="kicker">MOST RELEVANT STARTING POINT</span><h4>'+escapeHtml(r.choice.cause)+'</h4><p>'+escapeHtml(r.choice.why)+'</p></section>'+
      (r.context?'<section class="result-reason context-reason"><span class="kicker">SECOND CLUE FROM YOUR ANSWERS</span><h4>'+escapeHtml(r.context.title)+'</h4><p>'+escapeHtml(r.context.reason)+'</p></section>':"")+
      '<section class="result-checks"><h4>Check these in order</h4><ol>'+r.checks.map(x=>'<li>'+escapeHtml(x)+'</li>').join("")+'</ol></section>'+
      '<div class="result-notes"><section><strong>Filament note · '+escapeHtml(r.material)+'</strong><p>'+escapeHtml(r.materialNote)+'</p></section><section><strong>Printer note</strong><p>'+escapeHtml(r.machineNote)+'</p></section></div>'+
      '<div class="safety-note"><strong>Important</strong><p>'+escapeHtml(r.caution)+'</p></div>'+
      (state.photoUrl?'<div class="result-photo"><img src="'+state.photoUrl+'" alt="Your photo, kept locally in this browser"><span>Your photo is attached to this result locally. It was not uploaded or analyzed.</span></div>':"")+
      '<p class="result-disclaimer">This is a ranked starting point, not a guaranteed diagnosis. Your model name is shown for reference; model-specific repair steps still need the manual for that exact machine. Change one thing at a time.</p>'+
      '<div class="result-actions"><a class="button button-dark" href="guides/'+r.issue.slug+'.html">Read the full '+escapeHtml(r.issue.title)+' guide ↗</a><button class="button button-outline" type="button" data-copy>Copy my plan</button><button class="button button-outline" type="button" data-restart>Start over</button></div>'+
      '</div>';
    const copy=wizard.querySelector("[data-copy]");
    if(copy)copy.addEventListener("click",async()=>{
      try{await navigator.clipboard.writeText(reportText);copy.textContent="Copied";}catch{copy.textContent="Copy unavailable";}
    });
    wizard.scrollIntoView({behavior:"smooth",block:"start"});
  }

  wizard.addEventListener("change", event=>{
    const target=event.target;
    if(target.name==="issue"){state.issue=target.value;state.detail="";}
    if(target.name==="brand")state.brand=target.value;
    if(target.name==="material")state.material=target.value;
    if(target.name==="detail")state.detail=target.value;
    if(target.name==="recent")state.recent=target.value;
    if(target.id==="photo-file"){
      const file=target.files && target.files[0];
      const error=wizard.querySelector("#wizard-error");
      if(!file){state.photo=null;state.photoUrl="";return;}
      if(!["image/jpeg","image/png","image/webp"].includes(file.type)||file.size>5*1024*1024){
        state.photo=null;state.photoUrl="";
        if(error){error.hidden=false;error.textContent="Choose a JPG, PNG, or WEBP image smaller than 5 MB.";}
        target.value="";
        return;
      }
      if(state.photoUrl)URL.revokeObjectURL(state.photoUrl);
      state.photo=file;state.photoUrl=URL.createObjectURL(file);
      renderStep();
    }
  });
  wizard.addEventListener("input",event=>{
    if(event.target.name==="model")state.model=event.target.value.slice(0,60);
  });
  wizard.addEventListener("click",event=>{
    const next=event.target.closest("[data-next]");
    const back=event.target.closest("[data-back]");
    const generate=event.target.closest("[data-generate]");
    const restart=event.target.closest("[data-restart]");
    if(next){
      const error=wizard.querySelector("#wizard-error");
      if(state.step===0&&!state.issue){error.hidden=false;error.textContent="Choose the problem that looks closest to your print.";return;}
      if(state.step===2&&!state.material){error.hidden=false;error.textContent="Choose the filament type, or select Not sure.";return;}
      if(state.step===3&&!state.detail){error.hidden=false;error.textContent="Choose the description that best matches what you see.";return;}
      state.step=Math.min(4,state.step+1);renderStep();
    }
    if(back){state.step=Math.max(0,state.step-1);renderStep();}
    if(generate)renderReport();
    if(restart){
      if(state.photoUrl)URL.revokeObjectURL(state.photoUrl);
      Object.assign(state,{step:0,issue:"",brand:"",model:"",material:"",detail:"",recent:"none",photo:null,photoUrl:""});
      renderStep();
      wizard.scrollIntoView({behavior:"smooth",block:"start"});
    }
  });

  renderStep();
})();
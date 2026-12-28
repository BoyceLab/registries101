const DATA = {
 "cases": [
  {
   "topic": "Family history",
   "title": "Parkinson’s (mother)",
   "chapter": 5,
   "evidence": "H01 asks about any biological relative. The participant left Parkinson’s unmarked and wrote “Parkinson’s (mother)” in Other. The form has a separate No option.",
   "question": "How should the registry count this response?",
   "choices": [
    {
     "text": "Change the original checkbox to Yes.",
     "feedback": "That would make a later reviewer think the participant selected the box."
    },
    {
     "text": "Keep the checkbox unmarked and derive a family Yes.",
     "feedback": "The mother is in scope. The write-in supports a positive family report, and the original selection stays visible."
    },
    {
     "text": "Count only the marked boxes.",
     "feedback": "That answers a question about form use and misses a family report."
    }
   ],
   "answer": 1,
   "note": "H01 met rule FH1 through the write-in alone. Retained UNMARKED and counted one reported family history of Parkinson’s."
  },
  {
   "topic": "Family history",
   "title": "Two names in one box",
   "chapter": 5,
   "evidence": "H02 says “Parkisons, Alzheimers” under family conditions. Two reviewers accepted both spelling variants under the coding guide. The form allows several answers.",
   "question": "Which detail can you safely derive?",
   "choices": [
    {
     "text": "One relative had both conditions.",
     "feedback": "The two names share a text box. Nothing identifies the relative or relatives."
    },
    {
     "text": "Each condition affected a different relative.",
     "feedback": "Two condition mentions cannot establish how many people were affected."
    },
    {
     "text": "Two family categories are positive. The relatives are unknown.",
     "feedback": "Separate mentions support separate categories. Both can link back to one answer."
    }
   ],
   "answer": 2,
   "note": "H02 yielded two reviewed mentions under FH1. Recorded Yes for each family category and left the relatives unspecified."
  },
  {
   "topic": "Family history",
   "title": "Dad had dementia",
   "chapter": 5,
   "evidence": "H03 has Parkinson’s selected and “Dad had dementia” in Other. The participant left Alzheimer’s unmarked.",
   "question": "What belongs in the derived record?",
   "choices": [
    {
     "text": "Keep Parkinson’s and record dementia of unspecified type.",
     "feedback": "The selection and the write-in supply different evidence. Only the dementia mention identifies Dad."
    },
    {
     "text": "Use Alzheimer’s disease for the dementia entry.",
     "feedback": "The write-in gives no subtype. Keep the broader term unless further evidence is available."
    },
    {
     "text": "Assign both conditions to the father.",
     "feedback": "The Parkinson’s selection refers to the family as a whole. It does not identify the father."
    }
   ],
   "answer": 0,
   "note": "H03 supports a Parkinson’s family report and a separate report of dementia in the father. Alzheimer’s remains unknown."
  },
  {
   "topic": "Family history",
   "title": "An explicit No",
   "chapter": 5,
   "evidence": "H04 says No to Parkinson’s and reports “Parkinson’s in an uncle” under Other. Both prompts cover the same relatives and time period, including this uncle.",
   "question": "What should a reviewer do next?",
   "choices": [
    {
     "text": "Give the structured No priority.",
     "feedback": "The form gives no reason to treat the checkbox as more reliable than the write-in."
    },
    {
     "text": "Record a conflict and check whether clarification is permitted.",
     "feedback": "This is an explicit denial. Preserve both statements and leave the binary answer unresolved."
    },
    {
     "text": "Count the more detailed response as Yes.",
     "feedback": "Naming a relative adds detail but cannot resolve the contradiction on its own."
    }
   ],
   "answer": 1,
   "note": "H04 remains in conflict under FH1. Retained both sources and referred the question for a contact permission check."
  },
  {
   "topic": "Surveys",
   "title": "A weight of 9,000 pounds",
   "chapter": 2,
   "evidence": "F01 shows 9,000 lb on an intake form. The coordinator can still reach the participant through an approved channel. No second weight is available.",
   "question": "What should happen before using the weight?",
   "choices": [
    {
     "text": "Check the form and ask what number and unit were intended.",
     "feedback": "A neutral question leaves room for a unit mix-up, an entry error or a problem with the form."
    },
    {
     "text": "Move the decimal to obtain 90 lb.",
     "feedback": "The new value may look familiar. Nothing establishes where a decimal belonged."
    },
    {
     "text": "Treat 9,000 as grams and convert to pounds.",
     "feedback": "That assumes a unit the participant has yet to confirm."
    }
   ],
   "answer": 0,
   "note": "Flagged F01 and withheld the weight from summaries pending clarification. Retained the original answer and routed the question to the coordinator."
  },
  {
   "topic": "Surveys",
   "title": "An onset date in 2099",
   "chapter": 3,
   "evidence": "F02 was submitted in 2026. It shows 2099 for first symptoms. A test account reproduces that year when the question is left blank. F02 has no entry log.",
   "question": "What does the test establish?",
   "choices": [
    {
     "text": "The participant skipped the question.",
     "feedback": "The test proves one way the date can arise. The original form history is still unknown."
    },
    {
     "text": "The participant meant to enter 1999.",
     "feedback": "A plausible year is still a guess. There is no evidence for a particular replacement."
    },
    {
     "text": "The form needs a repair. F02 still needs review.",
     "feedback": "Fix and retest the default. Earlier answers need their own evidence before reclassification."
    }
   ],
   "answer": 2,
   "note": "Reproduced a future default on the same form version. Kept F02 unresolved and requested tests of untouched, cleared and valid dates."
  },
  {
   "topic": "Surveys",
   "title": "Two blanks and a zero",
   "chapter": 3,
   "evidence": "Eight forms remain after test accounts are excluded. F06 hid the travel question. F07 displayed it and saved a blank. The other six displayed it and saved numbers, including one zero.",
   "question": "Among people shown the question, how many left it unanswered?",
   "choices": [
    {
     "text": "Two of eight.",
     "feedback": "This counts both blank cells, including the question that never appeared."
    },
    {
     "text": "One of seven.",
     "feedback": "Seven people saw it. The zero is a recorded answer, leaving only F07 blank."
    },
    {
     "text": "Two of seven.",
     "feedback": "The displayed group is right. Zero minutes is a permitted response."
    }
   ],
   "answer": 1,
   "note": "Recorded one unanswered item among seven displayed, or 14.3%. Preserved the hidden item separately and retained zero minutes."
  },
  {
   "topic": "Clinical records",
   "title": "The missing hospital result",
   "chapter": 8,
   "evidence": "A hospital feed includes a test order. A family remembers a blood draw at an outside lab. The registry receives structured hospital results only, and none matches this order.",
   "question": "How should the registry describe the evidence?",
   "choices": [
    {
     "text": "The test was never performed.",
     "feedback": "The outside lab’s result may be missing from the hospital feed."
    },
    {
     "text": "The order confirms a completed test.",
     "feedback": "An order records a request. It cannot confirm a returned result."
    },
    {
     "text": "An order is present. The result is unavailable in this feed.",
     "feedback": "Keep the family’s report separately. Check whether the outside lab and scanned reports are covered."
    }
   ],
   "answer": 2,
   "note": "Retained the order and reported outside draw as separate evidence. No matching structured result was available in the hospital feed at this cut."
  },
  {
   "topic": "Clinical records",
   "title": "Two results that look identical",
   "chapter": 9,
   "evidence": "X01 and X02 both display 60. Verified source records show “greater than 60” for L01 and exactly 60 for L02. The export lost the comparison for X01.",
   "question": "What repair is supported?",
   "choices": [
    {
     "text": "Restore the greater-than operator on X01 alone.",
     "feedback": "The linked sources distinguish a lower bound from an exact value. One result is strictly above 60."
    },
    {
     "text": "Mark both values as greater than 60.",
     "feedback": "L02 supports an exact 60. A blanket change would introduce a new error."
    },
    {
     "text": "Enter 61 for X01 to preserve the ranking.",
     "feedback": "The lower bound gives no exact value. Substituting 61 would distort summaries."
    }
   ],
   "answer": 0,
   "note": "Restored the comparison for X01 and retained exact 60 for X02. Added both cases to the export tests."
  },
  {
   "topic": "Large files",
   "title": "Twenty-four tubes, twenty-four rows",
   "chapter": 10,
   "evidence": "The lab received a shipment list of 24 tubes. Its results contain 24 rows covering 23 distinct listed tube IDs. The run log confirms one repeat.",
   "question": "What can the team report about coverage?",
   "choices": [
    {
     "text": "All 24 tubes have results.",
     "feedback": "Counting rows hides the repeat. Match unique tube IDs to the shipment list."
    },
    {
     "text": "One tube failed laboratory testing.",
     "feedback": "The missing result could reflect a delay or an export omission. The lab needs to confirm what happened."
    },
    {
     "text": "Results cover 23 tubes. Ask about the missing ID and repeat.",
     "feedback": "Both attempts belong in the run log. The lab can explain the missing tube and recommend which attempt to use."
    }
   ],
   "answer": 2,
   "note": "Matched 23 of 24 shipped tubes and retained the repeat as a separate attempt. Requested the missing tube’s status and the lab’s recommendation."
  },
  {
   "topic": "Large files",
   "title": "A clock without an offset",
   "chapter": 11,
   "evidence": "S03 records five minutes of movement beginning at 10 a.m. local time. Its offset from Coordinated Universal Time (UTC) is missing. The investigator wants to match it to a diary timestamp.",
   "question": "What can the team use while waiting for the device log?",
   "choices": [
    {
     "text": "Borrow the offset from a nearby participant.",
     "feedback": "A nearby participant’s settings cannot establish which clock this device used."
    },
    {
     "text": "Keep the duration and defer the UTC match.",
     "feedback": "The duration is recorded independently. Matching clocks requires evidence about the offset at capture."
    },
    {
     "text": "Use the upload time as the recording time.",
     "feedback": "Uploads can be delayed. Delivery time describes a different event."
    }
   ],
   "answer": 1,
   "note": "Retained S03’s recorded duration and local time. Held UTC alignment pending device clock documentation."
  },
  {
   "topic": "Large files",
   "title": "A zero without a recording",
   "chapter": 11,
   "evidence": "A dashboard reports zero active minutes on Tuesday. The system fills in zero for missing files. The transfer log shows a failed upload and no received recording.",
   "question": "Which status belongs in the activity summary?",
   "choices": [
    {
     "text": "Recording unavailable. Leave derived activity missing.",
     "feedback": "A failed transfer explains the missing file. The team still lacks evidence of activity or wear."
    },
    {
     "text": "Zero minutes of activity.",
     "feedback": "The dashboard supplied the zero without a recording. It cannot establish inactivity."
    },
    {
     "text": "Device not worn.",
     "feedback": "A device can collect data and fail to upload them. Wear status needs separate evidence."
    }
   ],
   "answer": 0,
   "note": "Flagged a system-generated zero and left Tuesday’s activity unknown. Requested a transfer review and separate tests for observed zero, missing file and late arrival."
  }
 ],
 "handoff": {
  "common": [
   "Delivery ID, version, date, prior versions replaced and contact for corrections",
   "File inventory with formats, byte counts, checksum method and expected checksums",
   "Coded links between people, visits, samples or sessions and files, excluding identity keys",
   "Expected and received counts, missing items, repeats and reasons for exceptions",
   "Field definitions, units, processing history, quality flags and known limitations",
   "Approved uses, access restrictions, privacy review, transfer method and retention terms"
  ],
  "types": [
   {
    "name": "Registry surveys",
    "chapter": 3,
    "intro": "Trace one answer from the question a family saw to the field a researcher receives.",
    "items": [
     "Form version, language, exact wording, choices and dates in use",
     "Visit schedule, recall period and participant or proxy respondent role",
     "Eligibility, branching rules, default values and changes between versions",
     "Counts invited, started, shown each item and answered, with evidence of display",
     "Separate reasons for skipped, unknown, declined and unavailable responses",
     "Scoring instructions, write-in coding rules, decision history and unresolved conflicts"
    ],
    "caution": "A high response rate among people shown a question can conceal a routing error."
   },
   {
    "name": "Electronic health records",
    "chapter": 8,
    "intro": "Establish which parts of the health record the registry could actually receive.",
    "items": [
     "Contributing systems, record types, export format and version",
     "Requested periods, observed coverage, known gaps and last successful refresh",
     "Connection and transfer counts, failures and excluded record types",
     "Source event IDs, record status, corrections and duplicate handling",
     "Definitions of service, issue and import dates, precision and any date shifts",
     "Source codes, mapping rules, vocabulary releases and counts of unmapped records"
    ],
    "caution": "A missing record can reflect a gap in coverage even when the event occurred."
   },
   {
    "name": "Blood work and lab results",
    "chapter": 9,
    "intro": "Check that each result retains the context a reader would see on the laboratory report.",
    "items": [
     "Local test name and code, standard mapping, specimen type and method",
     "Coded specimen and accession IDs, collection time and reporting time",
     "Original result text, comparison sign, numeric part and units",
     "Applicable reference intervals, units and laboratory interpretation flags",
     "Preliminary, final or corrected status and reasons for unavailable results",
     "Verified conversion rules, evidence, reviewer and dates of applicability"
    ],
    "caution": "A result reported as greater than 60 does not supply an exact value of 60."
   },
   {
    "name": "DNA sequence files",
    "chapter": 10,
    "intro": "Identify which files belong to each specimen and what the recipient needs to read them.",
    "items": [
     "Specimen type, collection visit, handling history and coded aliquot ID",
     "Laboratory barcode, library ID, instrument, run and quality report",
     "File roles, including FASTQ reads and any BAM or CRAM alignments",
     "Read layout, companion file pairs and indexes",
     "Reference assembly, version and required reference files for aligned data",
     "Processing software, versions, filtering history and excluded samples"
    ],
    "caution": "Genomic files can reveal identifying information about participants and their relatives."
   },
   {
    "name": "Genetic variant files",
    "chapter": 10,
    "intro": "Document which regions the laboratory assessed and what each variant record represents.",
    "items": [
     "Specimen type, collection visit, laboratory sample labels and source run IDs",
     "Variant file format, version, complete header and associated index",
     "Reference genome assembly, version and coordinate conventions",
     "Assessed regions, coverage summary and gaps in reliable assessment",
     "Calling software, versions, quality filters and missing genotype codes",
     "Annotation sources, release dates and any separate interpretation reports"
    ],
    "caution": "An absent variant row alone cannot establish whether the laboratory adequately examined that region."
   },
   {
    "name": "RNA expression",
    "chapter": 10,
    "intro": "Make it possible to identify the sample and the meaning of each value in the expression matrix.",
    "items": [
     "Tissue or cell source, collection visit and handling history",
     "Coded specimen, library, run and batch identifiers",
     "Row and column definitions with sample and feature labels",
     "Gene or transcript identifiers and annotation release",
     "Count and transformed file labels, normalization method and filtering history",
     "Cell barcode links to libraries and specimens for single-cell files"
    ],
    "caution": "Counts and normalized quantities can look similar while supporting different calculations."
   },
   {
    "name": "Proteomics",
    "chapter": 10,
    "intro": "Determine which protein signals can be compared across visits, plates and panel versions.",
    "items": [
     "Specimen type, visit, aliquot, storage and freeze-thaw history",
     "Laboratory barcodes, plate, well, batch and run assignments",
     "Platform, panel version, assay IDs and matching target annotations",
     "Signal scale, physical units where applicable and normalization history",
     "Sample and assay warnings, detection limits, controls and repeat decisions",
     "Sample allocation by visit and evidence for comparisons across runs or versions"
    ],
    "caution": "When every visit falls on its own plate, changes over time can be inseparable from plate effects."
   },
   {
    "name": "Metabolomics",
    "chapter": 10,
    "intro": "Keep each measured feature connected to its compound annotation and processing history.",
    "items": [
     "Specimen type, visit, aliquot, shipment, storage and freeze-thaw history",
     "Laboratory barcodes, instrument method, batch, run order and controls",
     "Feature IDs, compound annotations, version and confidence in identification",
     "File or sheet names for peak areas and batch-adjusted values",
     "Normalization steps, quality warnings and repeat decisions",
     "Undetected, failed or excluded indicators and any missing value replacements"
    ],
    "caution": "An estimated replacement for an undetected value can look like an observed measurement."
   },
   {
    "name": "Wearables and activity",
    "chapter": 11,
    "intro": "Trace a daily summary back to the sensor, the recording interval and the rule that produced it.",
    "items": [
     "Coded device assignments, model, firmware, app version and update dates",
     "Wear schedule, body placement, side, orientation and accommodations",
     "Sensor units, axes, sampling frequency and time represented by each row",
     "Recording times, time zone, clock adjustments, gaps and upload times",
     "Wear detection, valid-day criteria, summary windows and algorithm version",
     "Battery and transfer errors, signal availability and vendor retention period"
    ],
    "caution": "A zero on a dashboard may reflect a missing upload or an activity the device cannot capture."
   },
   {
    "name": "Speech, audio and video",
    "chapter": 11,
    "intro": "Distinguish the recording, the transcript and the measures derived from each attempt.",
    "items": [
     "Task prompt, version, language, attempts, assistance and communication method",
     "Recording device, microphone or camera placement and background conditions",
     "Format, encoding, sample rate, channels, bit depth and compression",
     "Duration, missing segments, trimming and any noise suppression",
     "Video resolution, frame rate and synchronization with sound where relevant",
     "Transcription method, speaker labels, review status and rules for calculating measures"
    ],
    "caution": "A recording may disclose identities through a voice, a face or an incidental conversation."
   },
   {
    "name": "EEG and other waveforms",
    "chapter": 11,
    "intro": "Confirm whether the report, actual signal, event labels and synchronized video are available.",
    "items": [
     "Signal format, version, required reader, companion headers and marker files",
     "Channel labels, units, electrode layout and reference scheme",
     "Sampling rates, filters and any changes during recording",
     "Start time, duration, interruptions and video synchronization",
     "Event definitions, time origin, timing units and annotation duration",
     "Reviewed segments, reviewer roles, software assistance and disagreement resolution"
    ],
    "caution": "An unreviewed segment cannot support a conclusion that no events occurred."
   },
   {
    "name": "Medical imaging",
    "chapter": 11,
    "intro": "Check that each examination includes the series and supporting files required for the research question.",
    "items": [
     "Coded study and series IDs with expected and received instance counts",
     "Modality, body region, scanner details, acquisition protocol and version",
     "Required sequences, missing series, image quality and acquisition limitations",
     "Links among reports, original images, conversions and annotated regions",
     "Annotation labels, reference images, reviewer, software version and alignment checks",
     "Privacy checks for metadata, visible text in pixels and recognizable features"
    ],
    "caution": "Hundreds of image files can belong to one examination that lacks the requested sequence."
   }
  ]
 },
 "chapters": [
  "What is one usable answer?",
  "Tuesday morning at the registry",
  "The question nobody saw",
  "Count people, events and reports",
  "When Parkinson’s is in “Other”",
  "Build a crosswalk you can defend",
  "Check the checker",
  "Following an electronic health record",
  "Blood work, units and limits",
  "Receiving an omics delivery",
  "Digital biomarkers and other large files",
  "The second time should be easier",
  "Share a release someone can use",
  "The release meeting"
 ],
 "templates": [
  [
   "dictionary",
   "Define a field, the unit of a row and the meaning of a blank.",
   "table_name,field_name,row_meaning,row_key,field_definition,source,instrument_version,data_type,allowed_values,unit,required_when,blank_meaning,missing_reason_field,derivation,access_scope,steward,effective_from,origin\nfamily,pd_choice,One family history response,row_id,Was Parkinson’s disease reported in any relative?,Family questionnaire,FH1,text,YES / NO / UNMARKED,not applicable,History question displayed,Unexpected if displayed,display_status,Direct answer. Preserve UNMARKED as distinct from NO.,restricted,Registry coordinator,2026-01-01,SYNTHETIC\n"
  ],
  [
   "quality_rules",
   "Describe who qualifies for each check and what triggers it.",
   "rule_id,version,table_name,field_name,purpose,eligible_rows,trigger,count_unit,category,priority,action,owner,frequency,expected_test_case,effective_from,origin\nHISTORY,v1,family,other_text,Review every family write-in,Rows with nonblank Other text,No review or decision remains open,response,review,high,Route to family history reviewer,Registry coordinator,Each refresh,H04 remains flagged until resolved,2026-01-01,SYNTHETIC\n"
  ],
  [
   "flags",
   "Connect one finding to its record, rule, run and owner.",
   "flag_id,run_id,checked_on,release_id,rule_id,rule_version,table_name,row_key,field_name,participant_ref,category,status,evidence_ref,assigned_to,due_on,origin\nFLAG04,RUN02,2026-06-30,REL02,HISTORY,v1,family,H04,other_text,P04,review,OPEN,REVIEW04,Registry coordinator,2026-07-07,SYNTHETIC\n"
  ],
  [
   "decisions",
   "Log evidence, corrective action, review and superseded decisions.",
   "decision_id,flag_id,recorded_on,reviewer,source_stage,evidence_ref,finding,action,target_field,original_state,derived_state,rationale,policy_version,resolution_status,follow_up_ref,supersedes_id,origin\nD04,FLAG04,2026-06-30,Reviewer A,reported,REVIEW04,Checkbox conflicts with a family write-in,Retain response and withhold binary classification,pd_derived,NO,CONFLICT,Two sources in the same answer disagree,FH1,OPEN,Q04,,SYNTHETIC\n"
  ],
  [
   "participant_queries",
   "Track permission, follow-up and resolution without exporting contact details.",
   "query_id,flag_id,permission_status,permission_ref,approved_channel_ref,owner,opened_on,next_review_on,contact_status,outcome,restricted_response_ref,decision_id,origin\nQ04,FLAG04,PENDING,POLICY04,,Registry coordinator,2026-06-30,2026-07-07,NOT_SENT,Await permission review,,D04,SYNTHETIC\n"
  ],
  [
   "write_ins",
   "Capture multiple mentions, certainty, relationships and contradictions.",
   "mention_id,source_table,row_key,field_name,source_version,mention_number,restricted_text_ref,scope,relationship,assertion,certainty,local_label,structured_response,local_category,mapping_id,conflict,derived_field,derived_value,review_status,reviewer,reviewed_on,decision_id,origin\nMEN04,family,H04,other_text,FH1,1,TEXT04,family_history,uncle,reported,as reported,Parkinson’s disease,NO,family history of Parkinson’s disease,,YES,pd_derived,CONFLICT,OPEN,Reviewer A,2026-06-30,D04,SYNTHETIC\n"
  ],
  [
   "mappings",
   "Describe how a local term corresponds to a standard code or unit.",
   "mapping_id,source_system,source_version,source_field,source_code,source_label,meaning_scope,target_system,target_reference,target_code,target_label,target_domain,relationship,conversion,mapping_status,evidence_ref,reviewer,reviewed_on,effective_from,retired_on,origin\nMAP03,Local laboratory,v1,unit,mg/L,milligram per liter,laboratory unit,UCUM,HL7 FHIR R5 UCUM units list version 5.0.0,mg/L,milligram per liter,unit,exact,none,APPROVED,https://hl7.org/fhir/R5/valueset-ucum-units.html,Terminology reviewer,2026-06-28,2026-06-28,,SYNTHETIC\n"
  ],
  [
   "samples",
   "Track each shipped aliquot, including those without results.",
   "aliquot_id,participant_ref,visit_id,specimen_id,lab_barcode,material,collected_on,collection_protocol,handling_delay_minutes,storage_history_ref,freeze_thaw_count,deviation_ref,shipment_id,shipped_on,receipt_status,platform,panel_version,run_status,attempts_ref,result_due_on,result_status,result_file_id,lab_qc_status,reason_for_gap,owner,next_review_on,origin\nT03,P07,V01,SP03,LAB03,plasma,2026-04-30,COLL1,25,STORE03,unknown,,SHIP01,2026-05-01,UNCONFIRMED,Teaching assay,DEMO1,UNKNOWN,,2026-06-01,MISSING,,UNKNOWN,Awaiting laboratory confirmation,Laboratory liaison,2026-07-07,SYNTHETIC\n"
  ],
  [
   "files",
   "List versions, formats, checksums and restrictions on each file.",
   "file_id,original_name,modality,purpose,format,format_version,delivery_version,source_ref,received_on,bytes,checksum_method,sender_checksum,received_checksum,checksum_status,linked_record_type,linked_record_id,parent_file_id,supersedes_id,processing_ref,scale_or_unit,expected_count,observed_count,count_unit,metadata_ref,access_scope,approved_location_ref,review_status,owner,origin\nFILE03,session_03.csv,wrist movement,original signal,CSV,schema v1,v1,VENDOR01,2026-05-03,420106,SHA-256,,,PENDING,session_attempt,ATT03,,,RAW,g,15000,15000,time points,META03,restricted,STORE08,HOLD,Device liaison,SYNTHETIC\n"
  ],
  [
   "digital_sessions",
   "Link attempts to planned sessions and record missing timing details.",
   "session_id,attempt_id,participant_ref,visit_id,modality,task_version,language,setting,assistance,device_ref,model,firmware_version,app_version,placement,expected_seconds,started_local,ended_local,utc_offset,clock_source,duration_seconds,sampling_hz,gap_seconds,uploaded_utc,receipt_status,repeat_of,metadata_ref,qc_status,limitation,owner,origin\nS03,ATT03,P08,V01,wrist movement,TASK1,English,home,none reported,DEV03,Teaching wrist sensor,FW1,APP1,left wrist,300,2026-05-02T10:00:00,2026-05-02T10:05:00,,device clock,300,50,unknown,2026-05-03T13:00:00Z,RECEIVED,,META03,OPEN,UTC offset missing. Clock alignment unresolved.,Device liaison,SYNTHETIC\n"
  ],
  [
   "release_checklist",
   "Document evidence and authorization for each step of a release.",
   "release_id,cutoff_date,intended_use,recipient_ref,gate_id,check_description,acceptance_rule,evidence_ref,result,blocking,owner,checked_on,next_action,due_on,approval_ref,origin\nREL02,2026-06-30,Align sensor recordings to diaries,TEAM01,GATE03,Validate recording time and transfer integrity,Every included session must have a verified time basis and file integrity check,META03,HOLD,YES,Release lead,2026-06-30,Resolve the offset and pending checksums or revise the approved scope,2026-07-07,,SYNTHETIC\n"
  ],
  [
   "known_issues",
   "Give collaborators counts, scope, impact and next steps.",
   "issue_id,release_id,table_name,field_name,rule_id,impact,affected_count,eligible_count,count_unit,disposition,analysis_guidance,owner,status,as_of,next_review_on,correction_release_id,origin\nISS03,REL02,sensors,utc_offset,CLOCK,One recording cannot be aligned to a shared clock,1,3,session,Original local time retained,Omit the unresolved session from UTC joins. Duration remains recorded.,Device liaison,OPEN,2026-06-30,2026-07-07,,SYNTHETIC\n"
  ]
 ],
 "raw": {
  "assays": [
   {
    "row_id": "A01",
    "participant_id": "P05",
    "tube_id": "T01",
    "plate": "PLATE1",
    "relative_signal": "5.2",
    "qc": "PASS",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "A02",
    "participant_id": "P06",
    "tube_id": "T02",
    "plate": "PLATE1",
    "relative_signal": "6.1",
    "qc": "PASS",
    "origin": "SYNTHETIC"
   }
  ],
  "family": [
   {
    "row_id": "H01",
    "participant_id": "P01",
    "pd_choice": "UNMARKED",
    "ad_choice": "UNMARKED",
    "other_text": "Parkinson's (mother)",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "H02",
    "participant_id": "P02",
    "pd_choice": "UNMARKED",
    "ad_choice": "UNMARKED",
    "other_text": "Parkisons, Alzheimers",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "H03",
    "participant_id": "P03",
    "pd_choice": "YES",
    "ad_choice": "UNMARKED",
    "other_text": "Dad had dementia",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "H04",
    "participant_id": "P04",
    "pd_choice": "NO",
    "ad_choice": "UNMARKED",
    "other_text": "Parkinson's in an uncle",
    "origin": "SYNTHETIC"
   }
  ],
  "forms": [
   {
    "row_id": "F01",
    "participant_id": "P01",
    "submitted_on": "2026-03-01",
    "onset_date": "2023-01-01",
    "weight_lb": "9000",
    "country": "United States",
    "region": "Florida",
    "travel_shown": "YES",
    "travel_minutes": "30",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "F02",
    "participant_id": "P02",
    "submitted_on": "2026-03-01",
    "onset_date": "2099-04-15",
    "weight_lb": "145",
    "country": "India",
    "region": "Kerala",
    "travel_shown": "YES",
    "travel_minutes": "35",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "F03",
    "participant_id": "P03",
    "submitted_on": "2026-03-02",
    "onset_date": "2019-09-01",
    "weight_lb": "158",
    "country": "India",
    "region": "Florida",
    "travel_shown": "YES",
    "travel_minutes": "60",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "F04",
    "participant_id": "P04",
    "submitted_on": "2026-03-02",
    "onset_date": "2018-07-15",
    "weight_lb": "190",
    "country": "Canada",
    "region": "Ontario",
    "travel_shown": "YES",
    "travel_minutes": "25",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "F05",
    "participant_id": "P05",
    "submitted_on": "2026-03-03",
    "onset_date": "2019-11-11",
    "weight_lb": "172",
    "country": "United States",
    "region": "Ohio",
    "travel_shown": "YES",
    "travel_minutes": "0",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "F06",
    "participant_id": "P06",
    "submitted_on": "2026-03-04",
    "onset_date": "2020-04-11",
    "weight_lb": "127",
    "country": "Canada",
    "region": "Quebec",
    "travel_shown": "NO",
    "travel_minutes": "",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "F07",
    "participant_id": "P07",
    "submitted_on": "2026-03-05",
    "onset_date": "2017-11-15",
    "weight_lb": "160",
    "country": "United States",
    "region": "Ohio",
    "travel_shown": "YES",
    "travel_minutes": "",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "F08",
    "participant_id": "P08",
    "submitted_on": "2026-03-06",
    "onset_date": "2016-05-20",
    "weight_lb": "159",
    "country": "India",
    "region": "Kerala",
    "travel_shown": "YES",
    "travel_minutes": "15",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "F09",
    "participant_id": "TEST01",
    "submitted_on": "2026-02-15",
    "onset_date": "2025-10-01",
    "weight_lb": "180",
    "country": "Canada",
    "region": "Ontario",
    "travel_shown": "YES",
    "travel_minutes": "50",
    "origin": "SYNTHETIC"
   }
  ],
  "lab_export": [
   {
    "row_id": "X01",
    "participant_id": "P01",
    "source_id": "L01",
    "operator": "EQ",
    "value": "60",
    "unit": "U/mL",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "X02",
    "participant_id": "P02",
    "source_id": "L02",
    "operator": "EQ",
    "value": "60",
    "unit": "U/mL",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "X03",
    "participant_id": "P03",
    "source_id": "L03",
    "operator": "EQ",
    "value": "8",
    "unit": "",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "X04",
    "participant_id": "P04",
    "source_id": "L04",
    "operator": "EQ",
    "value": "8",
    "unit": "mg/L",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "X05",
    "participant_id": "P04",
    "source_id": "L04",
    "operator": "EQ",
    "value": "8",
    "unit": "mg/L",
    "origin": "SYNTHETIC"
   }
  ],
  "lab_source": [
   {
    "row_id": "L01",
    "participant_id": "P01",
    "test_code": "Q",
    "raw_result": ">60",
    "unit": "U/mL",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "L02",
    "participant_id": "P02",
    "test_code": "Q",
    "raw_result": "60",
    "unit": "U/mL",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "L03",
    "participant_id": "P03",
    "test_code": "Z",
    "raw_result": "8",
    "unit": "mg/L",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "L04",
    "participant_id": "P04",
    "test_code": "Z",
    "raw_result": "8",
    "unit": "mg/L",
    "origin": "SYNTHETIC"
   }
  ],
  "medications": [
   {
    "row_id": "M01",
    "participant_id": "P05",
    "entry_id": "COURSE1",
    "reported_on": "2026-02-10",
    "medication": "Teaching drug A",
    "start_year": "2025",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "M02",
    "participant_id": "P05",
    "entry_id": "COURSE1",
    "reported_on": "2026-04-10",
    "medication": "Teaching drug A",
    "start_year": "2025",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "M03",
    "participant_id": "P05",
    "entry_id": "COURSE1",
    "reported_on": "2026-06-10",
    "medication": "Teaching drug A",
    "start_year": "2025",
    "origin": "SYNTHETIC"
   }
  ],
  "participants": [
   {
    "participant_id": "P01",
    "enrolled_on": "2026-01-05",
    "origin": "SYNTHETIC"
   },
   {
    "participant_id": "P02",
    "enrolled_on": "2026-01-08",
    "origin": "SYNTHETIC"
   },
   {
    "participant_id": "P03",
    "enrolled_on": "2026-01-20",
    "origin": "SYNTHETIC"
   },
   {
    "participant_id": "P04",
    "enrolled_on": "2026-02-01",
    "origin": "SYNTHETIC"
   },
   {
    "participant_id": "P05",
    "enrolled_on": "2026-02-04",
    "origin": "SYNTHETIC"
   },
   {
    "participant_id": "P06",
    "enrolled_on": "2026-02-05",
    "origin": "SYNTHETIC"
   },
   {
    "participant_id": "P07",
    "enrolled_on": "2026-02-09",
    "origin": "SYNTHETIC"
   },
   {
    "participant_id": "P08",
    "enrolled_on": "2026-02-13",
    "origin": "SYNTHETIC"
   },
   {
    "participant_id": "TEST01",
    "enrolled_on": "2026-01-04",
    "origin": "SYNTHETIC"
   }
  ],
  "sensors": [
   {
    "row_id": "S01",
    "participant_id": "P06",
    "started_local": "2026-05-02T10:00:00",
    "utc_offset": "UTC-04:00",
    "duration_seconds": "300",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "S02",
    "participant_id": "P07",
    "started_local": "2026-05-02T10:00:00",
    "utc_offset": "UTC-04:00",
    "duration_seconds": "300",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "S03",
    "participant_id": "P08",
    "started_local": "2026-05-02T10:00:00",
    "utc_offset": "",
    "duration_seconds": "300",
    "origin": "SYNTHETIC"
   }
  ],
  "shipments": [
   {
    "row_id": "T01",
    "participant_id": "P05",
    "shipped_on": "2026-05-01",
    "panel": "DEMO1",
    "due_on": "2026-06-01",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "T02",
    "participant_id": "P06",
    "shipped_on": "2026-05-01",
    "panel": "DEMO1",
    "due_on": "2026-06-01",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "T03",
    "participant_id": "P07",
    "shipped_on": "2026-05-01",
    "panel": "DEMO1",
    "due_on": "2026-06-01",
    "origin": "SYNTHETIC"
   }
  ]
 },
 "after": {
  "assays": [
   {
    "row_id": "A01",
    "participant_id": "P05",
    "tube_id": "T01",
    "plate": "PLATE1",
    "relative_signal": "5.2",
    "qc": "PASS",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "A02",
    "participant_id": "P06",
    "tube_id": "T02",
    "plate": "PLATE1",
    "relative_signal": "6.1",
    "qc": "PASS",
    "origin": "SYNTHETIC"
   }
  ],
  "family": [
   {
    "row_id": "H01",
    "participant_id": "P01",
    "pd_choice": "UNMARKED",
    "ad_choice": "UNMARKED",
    "other_text": "Parkinson's (mother)",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "H02",
    "participant_id": "P02",
    "pd_choice": "UNMARKED",
    "ad_choice": "UNMARKED",
    "other_text": "Parkisons, Alzheimers",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "H03",
    "participant_id": "P03",
    "pd_choice": "YES",
    "ad_choice": "UNMARKED",
    "other_text": "Dad had dementia",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "H04",
    "participant_id": "P04",
    "pd_choice": "NO",
    "ad_choice": "UNMARKED",
    "other_text": "Parkinson's in an uncle",
    "origin": "SYNTHETIC"
   }
  ],
  "forms": [
   {
    "row_id": "F01",
    "participant_id": "P01",
    "submitted_on": "2026-03-01",
    "onset_date": "2023-01-01",
    "weight_lb": "9000",
    "country": "United States",
    "region": "Florida",
    "travel_shown": "YES",
    "travel_minutes": "30",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "F02",
    "participant_id": "P02",
    "submitted_on": "2026-03-01",
    "onset_date": "2099-04-15",
    "weight_lb": "145",
    "country": "India",
    "region": "Kerala",
    "travel_shown": "YES",
    "travel_minutes": "35",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "F03",
    "participant_id": "P03",
    "submitted_on": "2026-03-02",
    "onset_date": "2019-09-01",
    "weight_lb": "158",
    "country": "India",
    "region": "Florida",
    "travel_shown": "YES",
    "travel_minutes": "60",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "F04",
    "participant_id": "P04",
    "submitted_on": "2026-03-02",
    "onset_date": "2018-07-15",
    "weight_lb": "190",
    "country": "Canada",
    "region": "Ontario",
    "travel_shown": "YES",
    "travel_minutes": "25",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "F05",
    "participant_id": "P05",
    "submitted_on": "2026-03-03",
    "onset_date": "2019-11-11",
    "weight_lb": "172",
    "country": "United States",
    "region": "Ohio",
    "travel_shown": "YES",
    "travel_minutes": "0",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "F06",
    "participant_id": "P06",
    "submitted_on": "2026-03-04",
    "onset_date": "2020-04-11",
    "weight_lb": "127",
    "country": "Canada",
    "region": "Quebec",
    "travel_shown": "NO",
    "travel_minutes": "",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "F07",
    "participant_id": "P07",
    "submitted_on": "2026-03-05",
    "onset_date": "2017-11-15",
    "weight_lb": "160",
    "country": "United States",
    "region": "Ohio",
    "travel_shown": "YES",
    "travel_minutes": "",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "F08",
    "participant_id": "P08",
    "submitted_on": "2026-03-06",
    "onset_date": "2016-05-20",
    "weight_lb": "159",
    "country": "India",
    "region": "Kerala",
    "travel_shown": "YES",
    "travel_minutes": "15",
    "origin": "SYNTHETIC"
   }
  ],
  "lab_export": [
   {
    "row_id": "X01",
    "participant_id": "P01",
    "source_id": "L01",
    "operator": "GT",
    "value": "60",
    "unit": "U/mL",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "X02",
    "participant_id": "P02",
    "source_id": "L02",
    "operator": "EQ",
    "value": "60",
    "unit": "U/mL",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "X03",
    "participant_id": "P03",
    "source_id": "L03",
    "operator": "EQ",
    "value": "8",
    "unit": "mg/L",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "X04",
    "participant_id": "P04",
    "source_id": "L04",
    "operator": "EQ",
    "value": "8",
    "unit": "mg/L",
    "origin": "SYNTHETIC"
   }
  ],
  "lab_source": [
   {
    "row_id": "L01",
    "participant_id": "P01",
    "test_code": "Q",
    "raw_result": ">60",
    "unit": "U/mL",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "L02",
    "participant_id": "P02",
    "test_code": "Q",
    "raw_result": "60",
    "unit": "U/mL",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "L03",
    "participant_id": "P03",
    "test_code": "Z",
    "raw_result": "8",
    "unit": "mg/L",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "L04",
    "participant_id": "P04",
    "test_code": "Z",
    "raw_result": "8",
    "unit": "mg/L",
    "origin": "SYNTHETIC"
   }
  ],
  "medications": [
   {
    "row_id": "M01",
    "participant_id": "P05",
    "entry_id": "COURSE1",
    "reported_on": "2026-02-10",
    "medication": "Teaching drug A",
    "start_year": "2025",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "M02",
    "participant_id": "P05",
    "entry_id": "COURSE1",
    "reported_on": "2026-04-10",
    "medication": "Teaching drug A",
    "start_year": "2025",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "M03",
    "participant_id": "P05",
    "entry_id": "COURSE1",
    "reported_on": "2026-06-10",
    "medication": "Teaching drug A",
    "start_year": "2025",
    "origin": "SYNTHETIC"
   }
  ],
  "participants": [
   {
    "participant_id": "P01",
    "enrolled_on": "2026-01-05",
    "origin": "SYNTHETIC"
   },
   {
    "participant_id": "P02",
    "enrolled_on": "2026-01-08",
    "origin": "SYNTHETIC"
   },
   {
    "participant_id": "P03",
    "enrolled_on": "2026-01-20",
    "origin": "SYNTHETIC"
   },
   {
    "participant_id": "P04",
    "enrolled_on": "2026-02-01",
    "origin": "SYNTHETIC"
   },
   {
    "participant_id": "P05",
    "enrolled_on": "2026-02-04",
    "origin": "SYNTHETIC"
   },
   {
    "participant_id": "P06",
    "enrolled_on": "2026-02-05",
    "origin": "SYNTHETIC"
   },
   {
    "participant_id": "P07",
    "enrolled_on": "2026-02-09",
    "origin": "SYNTHETIC"
   },
   {
    "participant_id": "P08",
    "enrolled_on": "2026-02-13",
    "origin": "SYNTHETIC"
   }
  ],
  "sensors": [
   {
    "row_id": "S01",
    "participant_id": "P06",
    "started_local": "2026-05-02T10:00:00",
    "utc_offset": "UTC-04:00",
    "duration_seconds": "300",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "S02",
    "participant_id": "P07",
    "started_local": "2026-05-02T10:00:00",
    "utc_offset": "UTC-04:00",
    "duration_seconds": "300",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "S03",
    "participant_id": "P08",
    "started_local": "2026-05-02T10:00:00",
    "utc_offset": "",
    "duration_seconds": "300",
    "origin": "SYNTHETIC"
   }
  ],
  "shipments": [
   {
    "row_id": "T01",
    "participant_id": "P05",
    "shipped_on": "2026-05-01",
    "panel": "DEMO1",
    "due_on": "2026-06-01",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "T02",
    "participant_id": "P06",
    "shipped_on": "2026-05-01",
    "panel": "DEMO1",
    "due_on": "2026-06-01",
    "origin": "SYNTHETIC"
   },
   {
    "row_id": "T03",
    "participant_id": "P07",
    "shipped_on": "2026-05-01",
    "panel": "DEMO1",
    "due_on": "2026-06-01",
    "origin": "SYNTHETIC"
   }
  ]
 },
 "history": [
  {
   "row_id": "H01",
   "participant_id": "P01",
   "pd_derived": "YES",
   "ad_derived": "UNKNOWN",
   "dementia_unspecified": "NO_MENTION",
   "decision": "RESOLVED",
   "policy": "FH1"
  },
  {
   "row_id": "H02",
   "participant_id": "P02",
   "pd_derived": "YES",
   "ad_derived": "YES",
   "dementia_unspecified": "NO_MENTION",
   "decision": "RESOLVED",
   "policy": "FH1"
  },
  {
   "row_id": "H03",
   "participant_id": "P03",
   "pd_derived": "YES",
   "ad_derived": "UNKNOWN",
   "dementia_unspecified": "MENTIONED",
   "decision": "RESOLVED",
   "policy": "FH1"
  },
  {
   "row_id": "H04",
   "participant_id": "P04",
   "pd_derived": "CONFLICT",
   "ad_derived": "UNKNOWN",
   "dementia_unspecified": "NO_MENTION",
   "decision": "OPEN",
   "policy": "FH1"
  }
 ],
 "review": {
  "export_decisions": [
   {
    "row_id": "X01",
    "source_id": "L01",
    "action": "RESTORE_OPERATOR",
    "evidence": "The parser omitted a greater-than sign present in the verified source. The export must preserve it.",
    "reviewer": "Data steward",
    "reviewed_on": "2026-06-28"
   },
   {
    "row_id": "X03",
    "source_id": "L03",
    "action": "RESTORE_UNIT",
    "evidence": "The source and mapping record confirm mg/L. An export filter blanked the field.",
    "reviewer": "Data steward",
    "reviewed_on": "2026-06-28"
   },
   {
    "row_id": "X05",
    "source_id": "L04",
    "action": "OMIT_COPY",
    "evidence": "An export join generated X05 as an extra copy of X04. The source log shows one event.",
    "reviewer": "Data steward",
    "reviewed_on": "2026-06-28"
   }
  ],
  "family_decisions": [
   {
    "row_id": "H01",
    "participant_id": "P01",
    "pd_derived": "YES",
    "ad_derived": "UNKNOWN",
    "dementia_unspecified": "NO_MENTION",
    "decision": "RESOLVED",
    "evidence": "Explicit mention in family context moves to the existing category. Mother is the relative.",
    "reviewer": "Reviewer A",
    "reviewed_on": "2026-06-28",
    "policy": "FH1"
   },
   {
    "row_id": "H02",
    "participant_id": "P02",
    "pd_derived": "YES",
    "ad_derived": "YES",
    "dementia_unspecified": "NO_MENTION",
    "decision": "RESOLVED",
    "evidence": "Two reviewers independently accepted both spelling variants under the training codebook. The relative is unspecified.",
    "reviewer": "Reviewers A and B",
    "reviewed_on": "2026-06-28",
    "policy": "FH1"
   },
   {
    "row_id": "H03",
    "participant_id": "P03",
    "pd_derived": "YES",
    "ad_derived": "UNKNOWN",
    "dementia_unspecified": "MENTIONED",
    "decision": "RESOLVED",
    "evidence": "Keep the selected condition and code the separate broad dementia mention for the father. No specific type is supported.",
    "reviewer": "Reviewer A",
    "reviewed_on": "2026-06-28",
    "policy": "FH1"
   },
   {
    "row_id": "H04",
    "participant_id": "P04",
    "pd_derived": "CONFLICT",
    "ad_derived": "UNKNOWN",
    "dementia_unspecified": "NO_MENTION",
    "decision": "OPEN",
    "evidence": "Explicit denial disagrees with the uncle mention. Hold for authorized clarification.",
    "reviewer": "Reviewer A",
    "reviewed_on": "2026-06-28",
    "policy": "FH1"
   }
  ],
  "rules": [
   {
    "rule_id": "TEST",
    "source_table": "participants",
    "field": "participant_id",
    "category": "scope",
    "eligible_rows": "All accounts",
    "trigger": "ID appears on the confirmed test account list"
   },
   {
    "rule_id": "WEIGHT",
    "source_table": "forms",
    "field": "weight_lb",
    "category": "plausibility",
    "eligible_rows": "Rows with a weight",
    "trigger": "Weight at least 1000 lb under the exercise review policy"
   },
   {
    "rule_id": "FUTURE",
    "source_table": "forms",
    "field": "onset_date",
    "category": "plausibility",
    "eligible_rows": "Rows with a reported onset date",
    "trigger": "Past symptom onset later than submission or the release cut"
   },
   {
    "rule_id": "REGION",
    "source_table": "forms",
    "field": "region",
    "category": "consistency",
    "eligible_rows": "Forms with country and region",
    "trigger": "India paired with Florida for one current residence"
   },
   {
    "rule_id": "TRAVEL",
    "source_table": "forms",
    "field": "travel_minutes",
    "category": "completeness",
    "eligible_rows": "Forms where travel_shown is YES",
    "trigger": "Travel time blank"
   },
   {
    "rule_id": "HISTORY",
    "source_table": "family",
    "field": "other_text",
    "category": "review",
    "eligible_rows": "Nonempty family write-ins",
    "trigger": "No completed human decision or still open"
   },
   {
    "rule_id": "OPERATOR",
    "source_table": "lab_export",
    "field": "operator",
    "category": "consistency",
    "eligible_rows": "Export rows linked to a source result",
    "trigger": "Operator differs from verified source text"
   },
   {
    "rule_id": "UNIT",
    "source_table": "lab_export",
    "field": "unit",
    "category": "conformance",
    "eligible_rows": "Export rows linked to a source result",
    "trigger": "Unit missing or different from the source in a same-unit export"
   },
   {
    "rule_id": "COPY",
    "source_table": "lab_export",
    "field": "source_id",
    "category": "uniqueness",
    "eligible_rows": "Export rows in file order",
    "trigger": "Additional row for a source result already seen"
   },
   {
    "rule_id": "ASSAY",
    "source_table": "shipments",
    "field": "row_id",
    "category": "completeness",
    "eligible_rows": "Shipped tubes due by cutoff",
    "trigger": "No matching assay result for tube and participant"
   },
   {
    "rule_id": "CLOCK",
    "source_table": "sensors",
    "field": "utc_offset",
    "category": "completeness",
    "eligible_rows": "All recorded sessions",
    "trigger": "UTC offset absent"
   }
  ],
  "test_accounts": [
   {
    "participant_id": "TEST01",
    "confirmed_on": "2026-06-27",
    "reviewer": "Registry coordinator",
    "evidence": "The training account log and administrator both confirm a test account."
   }
  ]
 },
 "summary": [
  {
   "rule_id": "TEST",
   "before_eligible": "9",
   "before_flags": "1",
   "after_eligible": "8",
   "after_flags": "0"
  },
  {
   "rule_id": "WEIGHT",
   "before_eligible": "9",
   "before_flags": "1",
   "after_eligible": "8",
   "after_flags": "1"
  },
  {
   "rule_id": "FUTURE",
   "before_eligible": "9",
   "before_flags": "1",
   "after_eligible": "8",
   "after_flags": "1"
  },
  {
   "rule_id": "REGION",
   "before_eligible": "9",
   "before_flags": "1",
   "after_eligible": "8",
   "after_flags": "1"
  },
  {
   "rule_id": "TRAVEL",
   "before_eligible": "8",
   "before_flags": "1",
   "after_eligible": "7",
   "after_flags": "1"
  },
  {
   "rule_id": "HISTORY",
   "before_eligible": "4",
   "before_flags": "4",
   "after_eligible": "4",
   "after_flags": "1"
  },
  {
   "rule_id": "OPERATOR",
   "before_eligible": "5",
   "before_flags": "1",
   "after_eligible": "4",
   "after_flags": "0"
  },
  {
   "rule_id": "UNIT",
   "before_eligible": "5",
   "before_flags": "1",
   "after_eligible": "4",
   "after_flags": "0"
  },
  {
   "rule_id": "COPY",
   "before_eligible": "5",
   "before_flags": "1",
   "after_eligible": "4",
   "after_flags": "0"
  },
  {
   "rule_id": "ASSAY",
   "before_eligible": "3",
   "before_flags": "1",
   "after_eligible": "3",
   "after_flags": "1"
  },
  {
   "rule_id": "CLOCK",
   "before_eligible": "3",
   "before_flags": "1",
   "after_eligible": "3",
   "after_flags": "1"
  }
 ]
};

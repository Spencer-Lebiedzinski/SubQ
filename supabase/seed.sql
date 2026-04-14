-- Seed peptide reference data
-- Run this in the Supabase SQL Editor after running schema.sql

INSERT INTO peptides (id, name, category, typical_dose_mcg, half_life_hours, storage_notes, description, icon_name) VALUES
('pep-001', 'BPC-157', 'healing', 250, 4, 'Store reconstituted vial in refrigerator. Stable for 2-3 weeks.', 'Body Protection Compound. A synthetic peptide derived from gastric juice proteins. Researched for tissue repair, gut healing, and recovery support.', 'healing'),
('pep-002', 'TB-500', 'healing', 2500, 72, 'Refrigerate after reconstitution. Use within 20 days.', 'Thymosin Beta-4. A naturally occurring peptide researched for wound healing, flexibility, and tissue repair.', 'healing'),
('pep-003', 'Semaglutide', 'weight_loss', 250, 168, 'Refrigerate. Stable for 4-6 weeks after reconstitution.', 'GLP-1 receptor agonist. Researched for appetite regulation and metabolic support. Weekly dosing protocol.', 'weight_loss'),
('pep-004', 'Tirzepatide', 'weight_loss', 2500, 120, 'Refrigerate. Use within 4 weeks of reconstitution.', 'Dual GIP/GLP-1 receptor agonist. Researched for metabolic support and appetite regulation. Weekly dosing.', 'weight_loss'),
('pep-005', 'CJC-1295', 'growth', 100, 168, 'Refrigerate after reconstitution. Use within 3 weeks.', 'Growth hormone releasing hormone analog. Researched for sustained GH elevation. Often combined with Ipamorelin.', 'growth'),
('pep-006', 'Ipamorelin', 'growth', 200, 2, 'Refrigerate. Stable for 2-3 weeks after reconstitution.', 'Selective growth hormone secretagogue. Researched for GH release without appetite stimulation. Often paired with CJC-1295.', 'growth'),
('pep-007', 'Retatrutide', 'weight_loss', 1000, 168, 'Refrigerate. Use within 4 weeks.', 'Triple agonist (GIP/GLP-1/Glucagon). Researched for metabolic support. Weekly dosing protocol.', 'weight_loss'),
('pep-008', 'GHRP-6', 'growth', 100, 0.5, 'Refrigerate. Use within 3 weeks.', 'Growth hormone releasing peptide. Researched for GH release and appetite stimulation.', 'growth'),
('pep-009', 'GHRP-2', 'growth', 100, 0.5, 'Refrigerate. Use within 3 weeks.', 'Growth hormone releasing peptide. Similar to GHRP-6 but with less appetite stimulation.', 'growth'),
('pep-010', 'PT-141', 'immune', 1750, 4, 'Refrigerate. Use within 2 weeks.', 'Bremelanotide. A melanocortin receptor agonist researched for various physiological functions.', 'immune'),
('pep-011', 'Melanotan II', 'tanning', 250, 1, 'Refrigerate. Use within 4 weeks. Protect from light.', 'Melanocortin receptor agonist. Researched for melanogenesis stimulation.', 'tanning'),
('pep-012', 'AOD-9604', 'weight_loss', 300, 1, 'Refrigerate. Use within 3 weeks.', 'Fragment of human growth hormone. Researched for fat metabolism without GH side effects.', 'weight_loss'),
('pep-013', 'Sermorelin', 'growth', 200, 0.2, 'Refrigerate. Use within 2 weeks.', 'GHRH analog. Researched for natural GH release stimulation. Often dosed before bed.', 'growth'),
('pep-014', 'Tesamorelin', 'growth', 2000, 0.5, 'Refrigerate. Use within 2 weeks.', 'GHRH analog. FDA-approved for lipodystrophy. Researched for GH release and body composition.', 'growth'),
('pep-015', 'Epithalon', 'anti_aging', 5000, 2, 'Refrigerate. Use within 3 weeks.', 'Tetrapeptide researched for telomerase activation and cellular longevity.', 'anti_aging'),
('pep-016', 'GHK-Cu', 'anti_aging', 200, 2, 'Refrigerate. Use within 3 weeks.', 'Copper peptide. Researched for skin rejuvenation, wound healing, and collagen synthesis.', 'anti_aging'),
('pep-017', 'Selank', 'cognitive', 250, 0.5, 'Refrigerate. Use within 2 weeks. Often used intranasally.', 'Synthetic analog of tuftsin. Researched for anxiolytic and nootropic properties.', 'cognitive'),
('pep-018', 'Semax', 'cognitive', 600, 0.5, 'Refrigerate. Use within 2 weeks. Often used intranasally.', 'Synthetic ACTH analog. Researched for cognitive enhancement and neuroprotection.', 'cognitive'),
('pep-019', 'KPV', 'immune', 500, 2, 'Refrigerate. Use within 2 weeks.', 'Tripeptide derived from alpha-MSH. Researched for anti-inflammatory and antimicrobial properties.', 'immune'),
('pep-020', 'LL-37', 'immune', 100, 4, 'Refrigerate. Use within 2 weeks.', 'Human cathelicidin antimicrobial peptide. Researched for immune modulation and antimicrobial activity.', 'immune'),
('pep-021', 'MOTS-c', 'anti_aging', 5000, 24, 'Refrigerate. Use within 3 weeks.', 'Mitochondrial-derived peptide. Researched for metabolic regulation, exercise mimetic effects, and longevity.', 'anti_aging'),
('pep-022', 'SS-31', 'anti_aging', 500, 4, 'Refrigerate. Use within 2 weeks.', 'Elamipretide. Mitochondria-targeted peptide. Researched for mitochondrial function and cellular energy.', 'anti_aging'),
('pep-023', 'Dihexa', 'cognitive', 10, 12, 'Refrigerate. Very potent - accurate dosing critical. Use within 2 weeks.', 'Angiotensin IV analog. Researched for cognitive enhancement and neuroplasticity at very low doses.', 'cognitive'),
('pep-024', 'Thymosin Alpha-1', 'immune', 1600, 2, 'Refrigerate. Use within 3 weeks.', 'Immune-modulating peptide. Researched for immune system support and T-cell maturation.', 'immune'),
('pep-025', 'NAD+', 'anti_aging', 100000, 1, 'Refrigerate. Use within 2 weeks.', 'Nicotinamide adenine dinucleotide. Coenzyme researched for cellular energy, DNA repair, and longevity.', 'anti_aging'),
('pep-026', 'Hexarelin', 'growth', 100, 1, 'Refrigerate. Use within 3 weeks.', 'Growth hormone secretagogue. Researched for potent GH release. May cause desensitization with prolonged use.', 'growth'),
('pep-027', 'MK-677', 'growth', 25000, 24, 'Oral administration. Store in cool, dry place.', 'Ibutamoren. Non-peptide GH secretagogue. Oral dosing. Researched for sustained GH and IGF-1 elevation.', 'growth'),
('pep-028', 'BPC-157 + TB-500', 'healing', 500, 4, 'Refrigerate. Pre-mixed blend. Use within 2 weeks.', 'Popular healing stack combining BPC-157 and TB-500. Researched for synergistic tissue repair.', 'healing'),
('pep-029', 'CJC-1295 + Ipamorelin', 'growth', 300, 2, 'Refrigerate. Pre-mixed blend. Use within 2-3 weeks.', 'Popular GH stack combining CJC-1295 and Ipamorelin. Researched for synergistic GH release.', 'growth'),
('pep-030', 'PE-22-28', 'cognitive', 200, 6, 'Refrigerate. Use within 2 weeks.', 'Spadin analog. Researched for antidepressant-like effects and neuroplasticity via TREK-1 channel modulation.', 'cognitive')
ON CONFLICT (id) DO NOTHING;

-- Seed achievement definitions
INSERT INTO achievements (id, slug, name, description, icon_name, xp_reward, condition_type, condition_value) VALUES
('ach-001', 'first_pin', 'First Pin', 'Log your first injection', 'syringe', 50, 'first_log', 1),
('ach-002', 'scanner_pro', 'Scanner Pro', 'Use VialVision for the first time', 'camera', 50, 'first_scan', 1),
('ach-003', 'three_day_streak', 'Getting Started', 'Maintain a 3-day streak', 'flame', 75, 'streak', 3),
('ach-004', 'week_warrior', 'Week Warrior', 'Maintain a 7-day streak', 'flame', 150, 'streak', 7),
('ach-005', 'two_week_titan', 'Two Week Titan', 'Maintain a 14-day streak', 'flame', 300, 'streak', 14),
('ach-006', 'monthly_master', 'Monthly Master', 'Maintain a 30-day streak', 'crown', 500, 'streak', 30),
('ach-007', 'sixty_day_legend', '60-Day Legend', 'Maintain a 60-day streak', 'crown', 1000, 'streak', 60),
('ach-008', 'ninety_day_king', 'Quarter King', 'Maintain a 90-day streak', 'crown', 2000, 'streak', 90),
('ach-009', 'ten_doses', 'Double Digits', 'Log 10 total doses', 'chart', 100, 'total_logs', 10),
('ach-010', 'fifty_doses', 'Half Century', 'Log 50 total doses', 'chart', 250, 'total_logs', 50),
('ach-011', 'century_club', 'Century Club', 'Log 100 total doses', 'trophy', 500, 'total_logs', 100),
('ach-012', 'multi_stacker', 'Multi-Stacker', 'Run 3+ active protocols simultaneously', 'layers', 200, 'protocols_active', 3),
('ach-013', 'rotation_station', 'Rotation Station', 'Use 4+ different injection sites', 'rotate', 150, 'sites_used', 4),
('ach-014', 'calculator_whiz', 'Calculator Whiz', 'Save 10 reconstitution calculations', 'calculator', 100, 'calculations_saved', 10),
('ach-015', 'leveled_up', 'Leveled Up', 'Reach Level 5', 'star', 200, 'level_reached', 5),
('ach-016', 'elite_status', 'Elite Status', 'Reach Level 10', 'star', 500, 'level_reached', 10),
('ach-017', 'full_rotation', 'Full Rotation', 'Use all 8 injection sites', 'rotate', 300, 'sites_used', 8),
('ach-018', 'five_hundred_doses', 'Veteran', 'Log 500 total doses', 'medal', 1000, 'total_logs', 500),
('ach-019', 'half_year_streak', 'Half Year Hero', 'Maintain a 180-day streak', 'crown', 5000, 'streak', 180),
('ach-020', 'year_streak', '365 Legend', 'Maintain a full year streak', 'crown', 10000, 'streak', 365)
ON CONFLICT (id) DO NOTHING;

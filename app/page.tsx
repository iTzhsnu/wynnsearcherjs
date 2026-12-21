"use client";

import styles from "./styles.module.css";
import { useEffect } from 'react';
import { InitializeData } from "./scripts/DataManager";
import { changeItemType, changeTomeType, typeEquip, typeIng, typeOthers, resetFilter, allTypeToggle, idNameFromAbbreviation } from "./scripts/ui/filterUIManager";
import { search } from "./scripts/Search";

export default function Home() {
    useEffect(() => {
        InitializeData();
    });

    return (
    <div className={styles.main}>
            <div className="filter-area">
                <input className={styles.search_input} type="text" id="name-filter-field" placeholder="Name Filter"/>
                <button className={styles.search_button} id="search-button" onClick={() => {search();}}>Search</button>
                
                <div className={styles.inline_block}>
                    <div>
                        <select className={styles.item_type} id="item-type-select" onChange={(e) => {changeItemType(e.target.value);}}>
                            <option value={typeEquip}>Type: Equipments</option>
                            <option value={typeIng}>Type: Ingredients</option>
                            <option value={typeOthers}>Type: Others</option>
                        </select>
                    </div>

                    <div>
                        <select className={styles.item_type} id="rarity-type-select">
                            <option value="any">Rarity: Any</option>
                            <option value="no-normal">Rarity: No Normal</option>
                            <option value="mythic">Rarity: Mythic</option>
                            <option value="fabled">Rarity: Fabled</option>
                            <option value="legendary">Rarity: Legendary</option>
                            <option value="rare">Rarity: Rare</option>
                            <option value="unique">Rarity: Unique</option>
                            <option value="normal">Rarity: Normal</option>
                        </select>
                    </div>
                </div>
                

                <div id="equip-cb-parent" style={{display: "inline-block"}}>
                    <label className={styles.type_label}><input className={styles.type_checkbox} type="checkbox" id="bow-checkbox" />Bow</label>
                    <label className={styles.type_label}><input className={styles.type_checkbox} type="checkbox" id="spear-checkbox" />Spear</label>
                    <label className={styles.type_label}><input className={styles.type_checkbox} type="checkbox" id="wand-checkbox" />Wand</label>
                    <label className={styles.type_label}><input className={styles.type_checkbox} type="checkbox" id="dagger-checkbox" />Dagger</label>
                    <label className={styles.type_label}><input className={styles.type_checkbox} type="checkbox" id="relik-checkbox" />Relik</label>
                    
                    <label className={styles.type_label}><input className={styles.type_checkbox} type="checkbox" id="ring-checkbox" />Ring</label>
                    <label className={styles.type_label}><input className={styles.type_checkbox} type="checkbox" id="bracelet-checkbox" />Bracelet</label>

                    <div>
                        <label className={styles.type_label}><input className={styles.type_checkbox} type="checkbox" id="helmet-checkbox" />Helmet</label>
                        <label className={styles.type_label}><input className={styles.type_checkbox} type="checkbox" id="chestplate-checkbox" />Chestplate</label>
                        <label className={styles.type_label}><input className={styles.type_checkbox} type="checkbox" id="leggings-checkbox" />Leggings</label>
                        <label className={styles.type_label}><input className={styles.type_checkbox} type="checkbox" id="boots-checkbox" />Boots</label>
                        <label className={styles.type_label}><input className={styles.type_checkbox} type="checkbox" id="necklace-checkbox" />Necklace</label>
                    </div>
                </div>
                <div id="ing-cb-parent" style={{display: "none"}}>
                    <label className={styles.type_label}><input className={styles.type_checkbox} type="checkbox" id="armouring-checkbox" />Armouring</label>
                    <label className={styles.type_label}><input className={styles.type_checkbox} type="checkbox" id="tailoring-checkbox" />Tailoring</label>
                    <label className={styles.type_label}><input className={styles.type_checkbox} type="checkbox" id="weaponsmithing-checkbox" />Weaponsmithing</label>
                    <label className={styles.type_label}><input className={styles.type_checkbox} type="checkbox" id="woodworking-checkbox" />Woodworking</label>

                    <div>
                        <label className={styles.type_label}><input className={styles.type_checkbox} type="checkbox" id="jeweling-checkbox" />Jeweling</label>
                        <label className={styles.type_label}><input className={styles.type_checkbox} type="checkbox" id="scribing-checkbox" />Scribing</label>
                        <label className={styles.type_label}><input className={styles.type_checkbox} type="checkbox" id="cooking-checkbox" />Cooking</label>
                        <label className={styles.type_label}><input className={styles.type_checkbox} type="checkbox" id="alchemism-checkbox" />Alchemism</label>
                    </div>
                </div>
                <div id="other-cb-parent" style={{display: "none"}}>
                    <label className={styles.type_label}><input className={styles.type_checkbox} type="checkbox" id="tome-checkbox" onChange={(e) => {changeTomeType(e.target.checked);}} />Tome</label>
                    <label className={styles.type_label}><input className={styles.type_checkbox} type="checkbox" id="charm-checkbox" />Charm</label>
                    <label className={styles.type_label}><input className={styles.type_checkbox} type="checkbox" id="tool-checkbox" />Tool</label>
                    <label className={styles.type_label}><input className={styles.type_checkbox} type="checkbox" id="material-checkbox" />Material</label>

                    <div id="tome-cb-parent1" style={{display: "none"}}>
                        <label className={styles.type_label}><input className={styles.type_checkbox} type="checkbox" id="expertise-checkbox" defaultChecked={true} />Expertise</label>
                        <label className={styles.type_label}><input className={styles.type_checkbox} type="checkbox" id="mysticism-checkbox" defaultChecked={true} />Mysticism</label>
                    </div>

                    <div id="tome-cb-parent2" style={{display: "none"}}>
                        <label className={styles.type_label}><input className={styles.type_checkbox} type="checkbox" id="armour-checkbox" defaultChecked={true} />Armour</label>
                        <label className={styles.type_label}><input className={styles.type_checkbox} type="checkbox" id="guild-checkbox" defaultChecked={true} />Guild</label>
                        <label className={styles.type_label}><input className={styles.type_checkbox} type="checkbox" id="weapon-checkbox" defaultChecked={true} />Weapon</label>
                        <label className={styles.type_label}><input className={styles.type_checkbox} type="checkbox" id="marathon-checkbox" defaultChecked={true} />Marathon</label>
                        <label className={styles.type_label}><input className={styles.type_checkbox} type="checkbox" id="lootrun-checkbox" defaultChecked={true} />Lootrun</label>
                    </div>
                </div>

                <div>
                    Sort:
                    <input id="id-box-11" list="ids" className={styles.ids_box} style={{ marginLeft: "clamp(0px, 19px, 19px)"}} onBlur={(e) => {idNameFromAbbreviation(e.target)}} />
                    +
                    <input id="id-box-12" list="ids" className={styles.ids_box} onBlur={(e) => {idNameFromAbbreviation(e.target)}} />
                    +
                    <input id="id-box-13" list="ids" className={styles.ids_box} onBlur={(e) => {idNameFromAbbreviation(e.target)}} />
                    +
                    <input id="id-box-14" list="ids" className={styles.ids_box} onBlur={(e) => {idNameFromAbbreviation(e.target)}} />
                </div>
                <div>
                    <select className={styles.sort_type} id="sort-type">
                        <option value="max">Sort: Max</option>
                        <option value="min">Sort: Min</option>
                    </select>

                    <input id="id-range-min-1" className={styles.ids_range} style={{ marginLeft: "clamp(0px, 5px, 5px)"}} />
                    to
                    <input id="id-range-max-1" className={styles.ids_range} style={{ marginLeft: "0px" }} />
                </div>

                <div>
                    Filter 1:
                    <input id="id-box-21" list="ids" className={styles.ids_box} onBlur={(e) => {idNameFromAbbreviation(e.target)}} />
                    +
                    <input id="id-box-22" list="ids" className={styles.ids_box} onBlur={(e) => {idNameFromAbbreviation(e.target)}} />
                    +
                    <input id="id-box-23" list="ids" className={styles.ids_box} onBlur={(e) => {idNameFromAbbreviation(e.target)}} />
                    +
                    <input id="id-box-24" list="ids" className={styles.ids_box} onBlur={(e) => {idNameFromAbbreviation(e.target)}} />
                </div>
                <div>
                    <input id="id-range-min-2" className={styles.ids_range} />
                    to
                    <input id="id-range-max-2" className={styles.ids_range} style={{ marginLeft: "0px" }} />
                </div>

                <div>
                    Filter 2:
                    <input id="id-box-31" list="ids" className={styles.ids_box} onBlur={(e) => {idNameFromAbbreviation(e.target)}} />
                    +
                    <input id="id-box-32" list="ids" className={styles.ids_box} onBlur={(e) => {idNameFromAbbreviation(e.target)}} />
                    +
                    <input id="id-box-33" list="ids" className={styles.ids_box} onBlur={(e) => {idNameFromAbbreviation(e.target)}} />
                    +
                    <input id="id-box-34" list="ids" className={styles.ids_box} onBlur={(e) => {idNameFromAbbreviation(e.target)}} />
                </div>
                <div>
                    <input id="id-range-min-3" className={styles.ids_range} />
                    to
                    <input id="id-range-max-3" className={styles.ids_range} style={{ marginLeft: "0px" }} />
                </div>

                <div>
                    Filter 3:
                    <input id="id-box-41" list="ids" className={styles.ids_box} onBlur={(e) => {idNameFromAbbreviation(e.target)}} />
                    +
                    <input id="id-box-42" list="ids" className={styles.ids_box} onBlur={(e) => {idNameFromAbbreviation(e.target)}} />
                    +
                    <input id="id-box-43" list="ids" className={styles.ids_box} onBlur={(e) => {idNameFromAbbreviation(e.target)}} />
                    +
                    <input id="id-box-44" list="ids" className={styles.ids_box} onBlur={(e) => {idNameFromAbbreviation(e.target)}} />
                </div>
                <div className={styles.id_range_and_util}>
                    <input id="id-range-min-4" className={styles.ids_range} />
                    to
                    <input id="id-range-max-4" className={styles.ids_range} style={{ marginLeft: "0px" }} />

                    <div className={styles.displayed_count} id="displayed-count"></div>

                    <div className={styles.util_buttons}>
                        <span className={styles.help_ui} id="help-tooltip"><span id="help-tooltip-text" className={styles.tooltip_text}></span>?</span>
                        <button className={styles.reset_filter_button} onClick={() => {resetFilter();}}>Reset Filter</button>
                        <button className={styles.all_type_onoff_button} onClick={() => {allTypeToggle();}}>All Type On/Off</button>
                    </div>
                </div>


                <datalist id="ids">
                    <option value="Level"></option>
                    <option value="Sum (Spell appropriate)"></option>
                    <option value="Sum (Melee appropriate)"></option>
                    <option value="Strength Req"></option>
                    <option value="Dexterity Req"></option>
                    <option value="Intelligence Req"></option>
                    <option value="Defense Req"></option>
                    <option value="Agility Req"></option>
                    <option value="Quest Req"></option>
                    <option value="Restriction"></option>
                    <option value="Health"></option>
                    <option value="Health Bonus"></option>
                    <option value="Raw Health Regen"></option>
                    <option value="Health Regen %"></option>
                    <option value="Life Steal"></option>
                    <option value="Strength"></option>
                    <option value="Dexterity"></option>
                    <option value="Intelligence"></option>
                    <option value="Defense"></option>
                    <option value="Agility"></option>
                    <option value="Earth Defense"></option>
                    <option value="Thunder Defense"></option>
                    <option value="Water Defense"></option>
                    <option value="Fire Defense"></option>
                    <option value="Air Defense"></option>
                    <option value="Earth Defense %"></option>
                    <option value="Thunder Defense %"></option>
                    <option value="Water Defense %"></option>
                    <option value="Fire Defense %"></option>
                    <option value="Air Defense %"></option>
                    <option value="Elemental Defense %"></option>
                    <option value="Neutral Damage"></option>
                    <option value="Earth Damage"></option>
                    <option value="Thunder Damage"></option>
                    <option value="Water Damage"></option>
                    <option value="Fire Damage"></option>
                    <option value="Air Damage"></option>
                    <option value="Damage %"></option>
                    <option value="Neutral Damage %"></option>
                    <option value="Earth Damage %"></option>
                    <option value="Thunder Damage %"></option>
                    <option value="Water Damage %"></option>
                    <option value="Fire Damage %"></option>
                    <option value="Air Damage %"></option>
                    <option value="Elemental Damage %"></option>
                    <option value="Attack Speed"></option>
                    <option value="Attack Speed Bonus"></option>
                    <option value="Max Mana"></option>
                    <option value="Mana Regen"></option>
                    <option value="Mana Steal"></option>
                    <option value="Walk Speed"></option>
                    <option value="Sprint Bonus"></option>
                    <option value="Sprint Regen"></option>
                    <option value="Jump Height"></option>
                    <option value="Poison"></option>
                    <option value="Thorns"></option>
                    <option value="Reflection"></option>
                    <option value="Exploding"></option>
                    <option value="Critical Damage %"></option>
                    <option value="Stealing"></option>
                    <option value="Combat XP Bonus"></option>
                    <option value="Gathering XP Bonus"></option>
                    <option value="Gathering Speed Bonus"></option>
                    <option value="Loot Bonus"></option>
                    <option value="Loot Quality"></option>
                    <option value="Soul Point Regen"></option>
                    <option value="Powder Slots"></option>
                    <option value="Major ID"></option>
                    <option value="1st Spell Cost Raw"></option>
                    <option value="2nd Spell Cost Raw"></option>
                    <option value="3rd Spell Cost Raw"></option>
                    <option value="4th Spell Cost Raw"></option>
                    <option value="1st Spell Cost %"></option>
                    <option value="2nd Spell Cost %"></option>
                    <option value="3rd Spell Cost %"></option>
                    <option value="4th Spell Cost %"></option>
                    <option value="Raw Damage"></option>
                    <option value="Raw Neutral Damage"></option>
                    <option value="Raw Earth Damage"></option>
                    <option value="Raw Thunder Damage"></option>
                    <option value="Raw Water Damage"></option>
                    <option value="Raw Fire Damage"></option>
                    <option value="Raw Air Damage"></option>
                    <option value="Raw Elemental Damage"></option>
                    <option value="Melee Damage %"></option>
                    <option value="Neutral Melee Damage %"></option>
                    <option value="Earth Melee Damage %"></option>
                    <option value="Thunder Melee Damage %"></option>
                    <option value="Water Melee Damage %"></option>
                    <option value="Fire Melee Damage %"></option>
                    <option value="Air Melee Damage %"></option>
                    <option value="Elemental Melee Damage %"></option>
                    <option value="Raw Melee Damage"></option>
                    <option value="Raw Neutral Melee Damage"></option>
                    <option value="Raw Earth Melee Damage"></option>
                    <option value="Raw Thunder Melee Damage"></option>
                    <option value="Raw Water Melee Damage"></option>
                    <option value="Raw Fire Melee Damage"></option>
                    <option value="Raw Air Melee Damage"></option>
                    <option value="Raw Elemental Melee Damage"></option>
                    <option value="Spell Damage %"></option>
                    <option value="Neutral Spell Damage %"></option>
                    <option value="Earth Spell Damage %"></option>
                    <option value="Thunder Spell Damage %"></option>
                    <option value="Water Spell Damage %"></option>
                    <option value="Fire Spell Damage %"></option>
                    <option value="Air Spell Damage %"></option>
                    <option value="Elemental Spell Damage %"></option>
                    <option value="Raw Spell Damage"></option>
                    <option value="Raw Neutral Spell Damage"></option>
                    <option value="Raw Earth Spell Damage"></option>
                    <option value="Raw Thunder Spell Damage"></option>
                    <option value="Raw Water Spell Damage"></option>
                    <option value="Raw Fire Spell Damage"></option>
                    <option value="Raw Air Spell Damage"></option>
                    <option value="Raw Elemental Spell Damage"></option>
                    <option value="Melee Range"></option>
                    <option value="Knockback"></option>
                    <option value="Healing Efficiency"></option>
                    <option value="Weaken Enemy"></option>
                    <option value="Slow Enemy"></option>
                    <option value="Drop Type: Normal"></option>
                    <option value="Drop Type: Loot Chests"></option>
                    <option value="Drop Type: Raid Rewards"></option>
                    <option value="Drop Type: Dungeon Drop"></option>
                    <option value="Drop Type: Dungeon Merchant"></option>
                    <option value="Drop Type: Boss Altar"></option>
                    <option value="Drop Type: Discontinued"></option>
                    <option value="Drop Type: Unknown"></option>
                    <option value="Drop Type: Merchant"></option>
                    <option value="Drop Type: Quest"></option>
                    <option value="Drop Type: Unobtainable"></option>
                    <option value="Drop Type: Specific Drop"></option>
                    <option value="Drop Type: Secret Discovery"></option>
                    <option value="Drop Type: The Qira Hive"></option>
                    <option value="Drop Type: Legendary Island"></option>
                    <option value="Drop Type: World Event"></option>
                    <option value="Drop Type: Lootrun"></option>
                    <option value="Drop Type: Mini Boss"></option>
                    <option value="Drop Type: Challenge"></option>
                    <option value="Drop Type: Other"></option>
                    <option value="Set"></option>
                    <option value="Durability"></option>
                    <option value="Duration"></option>
                    <option value="Charges"></option>
                    <option value="Ingredient Effectiveness"></option>
                    <option value="Ingredient Effectiveness (Above)"></option>
                    <option value="Ingredient Effectiveness (Under)"></option>
                    <option value="Ingredient Effectiveness (Right)"></option>
                    <option value="Ingredient Effectiveness (Left)"></option>
                    <option value="Ingredient Effectiveness (Touching)"></option>
                    <option value="Ingredient Effectiveness (Not Touching)"></option>
                    <option value="Sum (Total Health)"></option>
                    <option value="Sum (Total Health Regen)"></option>
                    <option value="Sum (Raw Defenses)"></option>
                    <option value="Sum (Raw Rainbow Defenses)"></option>
                    <option value="Sum (Defenses %)"></option>
                    <option value="Sum (Rainbow Defenses %)"></option>
                    <option value="Sum (Skill Point Bonus)"></option>
                    <option value="Sum (Rainbow Skill Point Bonus)"></option>
                    <option value="Sum (Base DPS)"></option>
                    <option value="Sum (Neutral DPS)"></option>
                    <option value="Sum (Earth DPS)"></option>
                    <option value="Sum (Thunder DPS)"></option>
                    <option value="Sum (Water DPS)"></option>
                    <option value="Sum (Fire DPS)"></option>
                    <option value="Sum (Air DPS)"></option>
                    <option value="Sum (Base Damages)"></option>
                    <option value="Sum (Base Rainbow Damages)"></option>
                    <option value="Sum (Raw Damages)"></option>
                    <option value="Sum (Raw Spell Damages)"></option>
                    <option value="Sum (Raw Melee Damages)"></option>
                    <option value="Sum (Damages %)"></option>
                    <option value="Sum (Rainbow Damages %)"></option>
                    <option value="Sum (Total Melee Damage)"></option>
                    <option value="Sum (Total Neutral Melee Damage)"></option>
                    <option value="Sum (Total Earth Melee Damage)"></option>
                    <option value="Sum (Total Thunder Melee Damage)"></option>
                    <option value="Sum (Total Water Melee Damage)"></option>
                    <option value="Sum (Total Fire Melee Damage)"></option>
                    <option value="Sum (Total Air Melee Damage)"></option>
                    <option value="Sum (Total Melee DPS)"></option>
                    <option value="Sum (Total Neutral Melee DPS)"></option>
                    <option value="Sum (Total Earth Melee DPS)"></option>
                    <option value="Sum (Total Thunder Melee DPS)"></option>
                    <option value="Sum (Total Water Melee DPS)"></option>
                    <option value="Sum (Total Fire Melee DPS)"></option>
                    <option value="Sum (Total Air Melee DPS)"></option>
                    <option value="Sum (Total Spell DPS)"></option>
                    <option value="Sum (Total Neutral Spell DPS)"></option>
                    <option value="Sum (Total Earth Spell DPS)"></option>
                    <option value="Sum (Total Thunder Spell DPS)"></option>
                    <option value="Sum (Total Water Spell DPS)"></option>
                    <option value="Sum (Total Fire Spell DPS)"></option>
                    <option value="Sum (Total Air Spell DPS)"></option>
                    <option value="Sum (Raw Spell Costs)"></option>
                    <option value="Sum (Spell Costs %)"></option>

                    <option value="str"></option>
                    <option value="dex"></option>
                    <option value="int"></option>
                    <option value="def"></option>
                    <option value="agi"></option>
                    <option value="sdp"></option>
                    <option value="rsd"></option>
                    <option value="sdr"></option>
                    <option value="ndp"></option>
                    <option value="edp"></option>
                    <option value="tdp"></option>
                    <option value="wdp"></option>
                    <option value="fdp"></option>
                    <option value="adp"></option>
                    <option value="mr"></option>
                    <option value="ms"></option>
                    <option value="ls"></option>
                    <option value="hpr"></option>
                    <option value="hprp"></option>
                    <option value="1st"></option>
                    <option value="2nd"></option>
                    <option value="3rd"></option>
                    <option value="4th"></option>
                    <option value="1stp"></option>
                    <option value="2ndp"></option>
                    <option value="3rdp"></option>
                    <option value="4thp"></option>
                    <option value="ws"></option>
                    <option value="strr"></option>
                    <option value="dexr"></option>
                    <option value="intr"></option>
                    <option value="defr"></option>
                    <option value="agir"></option>
                    <option value="eff"></option>
                    <option value="effa"></option>
                    <option value="effu"></option>
                    <option value="effr"></option>
                    <option value="effl"></option>
                    <option value="efft"></option>
                    <option value="effnt"></option>
                    <option value="durb"></option>
                    <option value="durt"></option>
                </datalist>

                <div className={styles.result_box} id="result-box">
                </div>
            </div>
        </div>
    );
}

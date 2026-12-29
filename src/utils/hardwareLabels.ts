import {translate} from '@docusaurus/Translate';

/**
 * Display-only localization for the descriptive strings that live inside the
 * hardware catalog (`tier`, `biosNote`).
 *
 * The catalog keeps its original values on purpose: the compatibility rules in
 * `src/utils/compatibility` test those raw strings (e.g. the PSU tier check), so
 * translating the data itself would change how the rules behave. Only the text
 * shown to the user is localized here.
 */

const TIER_LABELS: Record<string, string> = {
    'Tier tham khảo: flagship': 'pcBuilder.tier.flagship',
    'Tier tham khảo: high-end': 'pcBuilder.tier.highEnd',
    'Tier tham khảo: upper high-end': 'pcBuilder.tier.upperHighEnd',
    'Tier tham khảo: upper mid-range': 'pcBuilder.tier.upperMidRange',
    'Tier tham khảo: mainstream': 'pcBuilder.tier.mainstream',
    'Tier cần đối chiếu database': 'pcBuilder.tier.verifyDatabase',
};

const BIOS_NOTES: Record<string, string> = {
    'Kiểm tra BIOS trước khi lắp CPU thế hệ mới.':
        'pcBuilder.biosNote.newerCpu',
    'Kiểm tra phiên bản BIOS cho CPU thế hệ 13/14.':
        'pcBuilder.biosNote.biosVersion1314',
    'Một số CPU có thể cần BIOS phù hợp; kiểm tra CPU Support List của hãng.':
        'pcBuilder.biosNote.vendorSupportList',
};

function localizeLookup(
    lookup: Record<string, string>,
    value?: string,
): string | undefined {
    if (!value) {
        return value;
    }

    const id = lookup[value.trim()];

    return id ? translate({id, message: value}) : value;
}

/** Localizes a hardware `tier` label for display. */
export function localizeTier(tier?: string): string | undefined {
    return localizeLookup(TIER_LABELS, tier);
}

/** Localizes a motherboard `biosNote` for display. */
export function localizeBiosNote(note?: string): string | undefined {
    return localizeLookup(BIOS_NOTES, note);
}

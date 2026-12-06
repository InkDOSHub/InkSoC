/* tslint:disable */
/* eslint-disable */

/**
 * JS-facing pager. `access` returns `[kind, frame, victim, to_slot, from_slot]`
 * with kind 0 = hit, 1 = load, 2 = evict-then-load; absent fields are -1.
 */
export class InkPager {
    free(): void;
    [Symbol.dispose](): void;
    access(vpage: number): Float64Array;
    constructor(frames: number, max_swap_pages: number);
    release(vpage: number): void;
    reset(): void;
    resident_count(): number;
    swap_high_water(): number;
    swapped_count(): number;
}

export class InkSoC {
    free(): void;
    [Symbol.dispose](): void;
    active_ram_bytes(): number;
    active_ram_pages(): number;
    bind_shared_memory(buffer: SharedArrayBuffer): void;
    /**
     * Emite módulo Wasm de shell 64-bit (assinaturas i64) com seção de imports explícita
     */
    emit_wasi_module(): Uint8Array;
    /**
     * Cria o SoC com memória fixa (em páginas de 64 KiB), dividida 50% RAM ativa / 50% Swap fixo.
     */
    constructor(requested_total_pages: number);
    page_size(): number;
    /**
     * Offset em bytes no pool compartilhado para uma página física de RAM ativa (0..active_ram_pages)
     */
    ram_page_offset_64(ram_page: number): bigint;
    swap_bytes(): number;
    swap_pages(): number;
    /**
     * Offset em bytes no pool compartilhado para um slot de Swap fixo (0..swap_pages)
     */
    swap_slot_offset_64(swap_slot: number): bigint;
    total_pages(): number;
    total_pool_bytes(): number;
    /**
     * Endereço virtual 64-bit da página `vpage`
     */
    virt_addr_64(vpage: bigint, offset_in_page: bigint): bigint;
    write_ram_page(ram_page: number, data: Uint8Array): number;
    write_swap_slot(swap_slot: number, data: Uint8Array): number;
}

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly __wbg_inkpager_free: (a: number, b: number) => void;
    readonly __wbg_inksoc_free: (a: number, b: number) => void;
    readonly inkpager_access: (a: number, b: number) => [number, number, number, number];
    readonly inkpager_new: (a: number, b: number) => number;
    readonly inkpager_release: (a: number, b: number) => void;
    readonly inkpager_reset: (a: number) => void;
    readonly inkpager_resident_count: (a: number) => number;
    readonly inkpager_swap_high_water: (a: number) => number;
    readonly inkpager_swapped_count: (a: number) => number;
    readonly inksoc_active_ram_bytes: (a: number) => number;
    readonly inksoc_active_ram_pages: (a: number) => number;
    readonly inksoc_bind_shared_memory: (a: number, b: any) => [number, number];
    readonly inksoc_emit_wasi_module: (a: number) => [number, number, number, number];
    readonly inksoc_new: (a: number) => [number, number, number];
    readonly inksoc_page_size: (a: number) => number;
    readonly inksoc_ram_page_offset_64: (a: number, b: number) => [bigint, number, number];
    readonly inksoc_swap_bytes: (a: number) => number;
    readonly inksoc_swap_pages: (a: number) => number;
    readonly inksoc_swap_slot_offset_64: (a: number, b: number) => [bigint, number, number];
    readonly inksoc_total_pages: (a: number) => number;
    readonly inksoc_total_pool_bytes: (a: number) => number;
    readonly inksoc_virt_addr_64: (a: number, b: bigint, c: bigint) => bigint;
    readonly inksoc_write_ram_page: (a: number, b: number, c: any) => [number, number, number];
    readonly inksoc_write_swap_slot: (a: number, b: number, c: any) => [number, number, number];
    readonly __wbindgen_externrefs: WebAssembly.Table;
    readonly __externref_table_dealloc: (a: number) => void;
    readonly __wbindgen_free: (a: number, b: number, c: number) => void;
    readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;

/**
 * Instantiates the given `module`, which can either be bytes or
 * a precompiled `WebAssembly.Module`.
 *
 * @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
 *
 * @returns {InitOutput}
 */
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
 * If `module_or_path` is {RequestInfo} or {URL}, makes a request and
 * for everything else, calls `WebAssembly.instantiate` directly.
 *
 * @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
 *
 * @returns {Promise<InitOutput>}
 */
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;

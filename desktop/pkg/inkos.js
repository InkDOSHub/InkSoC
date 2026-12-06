/* @ts-self-types="./inkos.d.ts" */

/**
 * JS-facing pager. `access` returns `[kind, frame, victim, to_slot, from_slot]`
 * with kind 0 = hit, 1 = load, 2 = evict-then-load; absent fields are -1.
 */
export class InkPager {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        InkPagerFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_inkpager_free(ptr, 0);
    }
    /**
     * @param {number} vpage
     * @returns {Float64Array}
     */
    access(vpage) {
        const ret = wasm.inkpager_access(this.__wbg_ptr, vpage);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @param {number} frames
     * @param {number} max_swap_pages
     */
    constructor(frames, max_swap_pages) {
        const ret = wasm.inkpager_new(frames, max_swap_pages);
        this.__wbg_ptr = ret;
        InkPagerFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @param {number} vpage
     */
    release(vpage) {
        wasm.inkpager_release(this.__wbg_ptr, vpage);
    }
    reset() {
        wasm.inkpager_reset(this.__wbg_ptr);
    }
    /**
     * @returns {number}
     */
    resident_count() {
        const ret = wasm.inkpager_resident_count(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @returns {number}
     */
    swap_high_water() {
        const ret = wasm.inkpager_swap_high_water(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @returns {number}
     */
    swapped_count() {
        const ret = wasm.inkpager_swapped_count(this.__wbg_ptr);
        return ret >>> 0;
    }
}
if (Symbol.dispose) InkPager.prototype[Symbol.dispose] = InkPager.prototype.free;

export class InkSoC {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        InkSoCFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_inksoc_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    active_ram_bytes() {
        const ret = wasm.inksoc_active_ram_bytes(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @returns {number}
     */
    active_ram_pages() {
        const ret = wasm.inksoc_active_ram_pages(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {SharedArrayBuffer} buffer
     */
    bind_shared_memory(buffer) {
        const ret = wasm.inksoc_bind_shared_memory(this.__wbg_ptr, buffer);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Emite módulo Wasm de shell 64-bit (assinaturas i64) com seção de imports explícita
     * @returns {Uint8Array}
     */
    emit_wasi_module() {
        const ret = wasm.inksoc_emit_wasi_module(this.__wbg_ptr);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        var v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v1;
    }
    /**
     * Cria o SoC com memória fixa (em páginas de 64 KiB), dividida 50% RAM ativa / 50% Swap fixo.
     * @param {number} requested_total_pages
     */
    constructor(requested_total_pages) {
        const ret = wasm.inksoc_new(requested_total_pages);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0];
        InkSoCFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @returns {number}
     */
    page_size() {
        const ret = wasm.inksoc_page_size(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * Offset em bytes no pool compartilhado para uma página física de RAM ativa (0..active_ram_pages)
     * @param {number} ram_page
     * @returns {bigint}
     */
    ram_page_offset_64(ram_page) {
        const ret = wasm.inksoc_ram_page_offset_64(this.__wbg_ptr, ram_page);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return BigInt.asUintN(64, ret[0]);
    }
    /**
     * @returns {number}
     */
    swap_bytes() {
        const ret = wasm.inksoc_swap_bytes(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @returns {number}
     */
    swap_pages() {
        const ret = wasm.inksoc_swap_pages(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * Offset em bytes no pool compartilhado para um slot de Swap fixo (0..swap_pages)
     * @param {number} swap_slot
     * @returns {bigint}
     */
    swap_slot_offset_64(swap_slot) {
        const ret = wasm.inksoc_swap_slot_offset_64(this.__wbg_ptr, swap_slot);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return BigInt.asUintN(64, ret[0]);
    }
    /**
     * @returns {number}
     */
    total_pages() {
        const ret = wasm.inksoc_total_pages(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @returns {number}
     */
    total_pool_bytes() {
        const ret = wasm.inksoc_total_pool_bytes(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * Endereço virtual 64-bit da página `vpage`
     * @param {bigint} vpage
     * @param {bigint} offset_in_page
     * @returns {bigint}
     */
    virt_addr_64(vpage, offset_in_page) {
        const ret = wasm.inksoc_virt_addr_64(this.__wbg_ptr, vpage, offset_in_page);
        return BigInt.asUintN(64, ret);
    }
    /**
     * @param {number} ram_page
     * @param {Uint8Array} data
     * @returns {number}
     */
    write_ram_page(ram_page, data) {
        const ret = wasm.inksoc_write_ram_page(this.__wbg_ptr, ram_page, data);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0] >>> 0;
    }
    /**
     * @param {number} swap_slot
     * @param {Uint8Array} data
     * @returns {number}
     */
    write_swap_slot(swap_slot, data) {
        const ret = wasm.inksoc_write_swap_slot(this.__wbg_ptr, swap_slot, data);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0] >>> 0;
    }
}
if (Symbol.dispose) InkSoC.prototype[Symbol.dispose] = InkSoC.prototype.free;
function __wbg_get_imports() {
    const import0 = {
        __proto__: null,
        __wbg___wbindgen_throw_4c88d8bf264fd984: function(arg0, arg1) {
            throw new Error(getStringFromWasm0(arg0, arg1));
        },
        __wbg_byteLength_c3cb2602a1785d77: function(arg0) {
            const ret = arg0.byteLength;
            return ret;
        },
        __wbg_length_186163212ffe79c3: function(arg0) {
            const ret = arg0.length;
            return ret;
        },
        __wbg_new_13de428334042d26: function(arg0) {
            const ret = new Uint8Array(arg0);
            return ret;
        },
        __wbg_set_118fefd528ab0a79: function(arg0, arg1, arg2) {
            arg0.set(arg1, arg2 >>> 0);
        },
        __wbindgen_generic_0000000000000001: function(arg0, arg1) {
            // Cast intrinsic for `Ref(String) -> Externref`.
            const ret = getStringFromWasm0(arg0, arg1);
            return ret;
        },
        __wbindgen_init_externref_table: function() {
            const table = wasm.__wbindgen_externrefs;
            table.set(0, undefined);
            table.set(1024, undefined);
            table.set(1025, null);
            table.set(1026, true);
            table.set(1027, false);
        },
    };
    return {
        __proto__: null,
        "./inkos_bg.js": import0,
    };
}

const InkPagerFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_inkpager_free(ptr, 1));
const InkSoCFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_inksoc_free(ptr, 1));

function getArrayF64FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getFloat64ArrayMemory0().subarray(ptr / 8, ptr / 8 + len);
}

function getArrayU8FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getUint8ArrayMemory0().subarray(ptr / 1, ptr / 1 + len);
}

let cachedFloat64ArrayMemory0 = null;
function getFloat64ArrayMemory0() {
    if (cachedFloat64ArrayMemory0 === null || cachedFloat64ArrayMemory0.byteLength === 0) {
        cachedFloat64ArrayMemory0 = new Float64Array(wasm.memory.buffer);
    }
    return cachedFloat64ArrayMemory0;
}

function getStringFromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return decodeText(getUint8ArrayMemory0().subarray(ptr, ptr + len));
}

let cachedUint8ArrayMemory0 = null;
function getUint8ArrayMemory0() {
    if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) {
        cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
    }
    return cachedUint8ArrayMemory0;
}

function takeFromExternrefTable0(idx) {
    const value = wasm.__wbindgen_externrefs.get(idx);
    wasm.__externref_table_dealloc(idx);
    return value;
}

let cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true });
cachedTextDecoder.decode();
const MAX_SAFARI_DECODE_BYTES = 2146435072;
let numBytesDecoded = 0;
function decodeText(bytes) {
    numBytesDecoded += bytes.length;
    if (numBytesDecoded >= MAX_SAFARI_DECODE_BYTES) {
        cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true });
        cachedTextDecoder.decode();
        numBytesDecoded = bytes.length;
    }
    return cachedTextDecoder.decode(bytes);
}

let wasmModule, wasmInstance, wasm;
function __wbg_finalize_init(instance, module) {
    wasmInstance = instance;
    wasm = instance.exports;
    wasmModule = module;
    cachedFloat64ArrayMemory0 = null;
    cachedUint8ArrayMemory0 = null;
    wasm.__wbindgen_start();
    return wasm;
}

async function __wbg_load(module, imports) {
    if (typeof Response === 'function' && module instanceof Response) {
        if (!module.ok) {
            throw new Error(`failed to fetch Wasm: ${module.status} ${module.statusText} fetching '${module.url}'`);
        }

        if (typeof WebAssembly.instantiateStreaming === 'function') {
            try {
                return await WebAssembly.instantiateStreaming(module, imports);
            } catch (e) {
                const validResponse = expectedResponseType(module.type);

                if (validResponse && module.headers.get('Content-Type') !== 'application/wasm') {
                    console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);

                } else { throw e; }
            }
        }

        const bytes = await module.arrayBuffer();
        return await WebAssembly.instantiate(bytes, imports);
    } else {
        const instance = await WebAssembly.instantiate(module, imports);

        if (instance instanceof WebAssembly.Instance) {
            return { instance, module };
        } else {
            return instance;
        }
    }

    function expectedResponseType(type) {
        switch (type) {
            case 'basic': case 'cors': case 'default': return true;
        }
        return false;
    }
}

function initSync(module) {
    if (wasm !== undefined) return wasm;


    if (module !== undefined) {
        if (Object.getPrototypeOf(module) === Object.prototype) {
            ({module} = module)
        } else {
            console.warn('using deprecated parameters for `initSync()`; pass a single object instead')
        }
    }

    const imports = __wbg_get_imports();
    if (!(module instanceof WebAssembly.Module)) {
        module = new WebAssembly.Module(module);
    }
    const instance = new WebAssembly.Instance(module, imports);
    return __wbg_finalize_init(instance, module);
}

let __wbg_init_promise;
async function __wbg_init(module_or_path) {
    if (wasm !== undefined) return wasm;
    if (__wbg_init_promise === undefined) {
        __wbg_init_promise = __wbg_init_once(module_or_path);
        __wbg_init_promise.catch(() => { __wbg_init_promise = undefined; });
    }
    return __wbg_init_promise;
}

async function __wbg_init_once(module_or_path) {

    if (module_or_path !== undefined) {
        if (Object.getPrototypeOf(module_or_path) === Object.prototype) {
            ({module_or_path} = module_or_path)
        } else {
            console.warn('using deprecated parameters for the initialization function; pass a single object instead')
        }
    }

    if (module_or_path === undefined) {
        module_or_path = new URL('inkos_bg.wasm', import.meta.url);
    }
    const imports = __wbg_get_imports();

    if (typeof module_or_path === 'string' || (typeof Request === 'function' && module_or_path instanceof Request) || (typeof URL === 'function' && module_or_path instanceof URL)) {
        module_or_path = fetch(module_or_path);
    }

    const { instance, module } = await __wbg_load(await module_or_path, imports);

    return __wbg_finalize_init(instance, module);
}

export { initSync, __wbg_init as default };

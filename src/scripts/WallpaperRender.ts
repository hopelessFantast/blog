let curPath: string = "";

const layerA = document.createElement("div");
const layerB = document.createElement("div");

[layerA, layerB].forEach((layer, i) => {
    layer.id = `wp-layer-${i === 0 ? "a" : "b"}`;
    layer.style.cssText = `
        position: fixed; inset: 0; z-index: -1;
        background-size: cover; background-position: center;
        transition: opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        pointer-events: none;
    `;
    document.body.prepend(layer);
});

let activeLayer = layerA;
let inactiveLayer = layerB;

let transitionTimer: any = null;

function swapLayers(): void {
    const tmp = activeLayer;
    activeLayer = inactiveLayer;
    inactiveLayer = tmp;
    return;
}

function clearWallpaper(): void {
    curPath = "";
    document.body.style.backgroundColor = "";
    activeLayer.style.opacity = "0";
    inactiveLayer.style.opacity = "0";
    return;
}

function applyWallpaper(src: string): void {
    if (src === "") {
        clearWallpaper();
        return;
    }

    if (src === curPath) return;

    document.body.style.backgroundColor = "transparent";

    if (curPath === "") {
        curPath = src;
        activeLayer.style.backgroundImage = `url("${src}")`;
        activeLayer.style.opacity = "1";
        inactiveLayer.style.opacity = "0";
        return;
    }

    if (transitionTimer !== null) clearTimeout(transitionTimer);

    inactiveLayer.style.backgroundImage = `url("${src}")`;
    inactiveLayer.offsetHeight; // 强制回流

    inactiveLayer.style.opacity = "1";
    activeLayer.style.opacity = "0";

    curPath = src;

    transitionTimer = setTimeout(() => {
        activeLayer.style.backgroundImage = "";
        swapLayers();
    }, 650);
}

// 导出到全局，供 WallpaperPicker 使用
(window as any).applyWallpaper = applyWallpaper;

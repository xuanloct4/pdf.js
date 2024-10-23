
import { LayoutAnalyzeLayer } from "pdfjs-lib";


class LayoutAnalyzeLayerBuilder {
    div = null
    layoutAnalyzeLayer = null;
    pageIndex;
    pageLayout;
    #onAppend = null;
    #eventAbortController = null;
    constructor({
      pdfPage,
      onAppend,
      pageIndex,
      pageLayout,
      canvasWidth,
      canvasHeight,
      typeWithColors
    }) {
      this.pdfPage = pdfPage;
      this.#onAppend = onAppend;
      this.div = null;
      this._cancelled = false;
      
      this.layoutAnalyzeLayer = null;
      this.pageIndex = pageIndex;
      this.pageLayout = pageLayout;
      this.canvasWidth = canvasWidth
      this.canvasHeight = canvasHeight
      this.typeWithColors = typeWithColors
    }
    async render(viewport, intent = "display") {
      console.log("render LayoutAnalyzerLayerBuilder");
      if (intent !== "display") {
        return;
      }
      if (this._cancelled) {
        return;
      }

      const clonedViewport = viewport.clone({
        dontFlip: true
      });
    //   if (this.div) {
    //     this.layoutAnalyzeLayer.update({
    //       viewport: clonedViewport
    //     });
    //     this.show();
    //     return;
    //   }
      const div = this.div = document.createElement("div");
      div.className = "layoutAnalyzeLayer";
      div.hidden = true;
      this.#onAppend?.(div);
      this.layoutAnalyzeLayer = new LayoutAnalyzeLayer({
        pageIndex: this.pageIndex,
        div: div,
        pageLayout: this.pageLayout,
        canvasWidth: this.canvasWidth,
        canvasHeight: this.canvasHeight,
        typeWithColors: this.typeWithColors
      });

      await this.layoutAnalyzeLayer.render({viewport: clonedViewport});
      this.show();
      
    }

    setParent(parent) {
        if (!this.div || this.layoutAnalyzeLayer.isInvisible) {
            return;
          }
        this.layoutAnalyzeLayer.setParent(parent);
    }
    cancel() {
      this._cancelled = true;
      this.#eventAbortController?.abort();
      this.#eventAbortController = null;
    }
    show() {
        if (!this.div || this.layoutAnalyzeLayer.isInvisible) {
          return;
        }
        this.div.hidden = false;
    }
    hide() {
      if (!this.div) {
        return;
      }
      this.div.hidden = true;
    }
  }

export { LayoutAnalyzeLayerBuilder };
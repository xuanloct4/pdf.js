import { DOMSVGFactory } from "./display_utils.js";
import { shadow } from "../shared/util.js";
import { setLayerDimensions } from "./display_utils.js";

class LayoutAnalyzeLayer {
    #parent = null;
    #id = 0;
    #mapping = new Map();
    div = null;
    pageLayout = null;
    canvasWidth = null;
    canvasHeight = null;
    typeWithColors = null;
    canvas = null;
    constructor({
      pageIndex,
      div,
      pageLayout,
      canvasWidth,
      canvasHeight,
      typeWithColors
    }) {
      this.pageIndex = pageIndex;
      this.div = div;
      this.pageLayout = pageLayout;
      this.canvasWidth = canvasWidth;
      this.canvasHeight = canvasHeight;
      this.typeWithColors = typeWithColors;
      
    }


    setParent(parent) {
      if (!this.#parent) {
        this.#parent = parent;
        return;
      }
      if (this.#parent !== parent) {
        if (this.#mapping.size > 0) {
          for (const root of this.#mapping.values()) {
            root.remove();
            parent.append(root);
          }
        }
        this.#parent = parent;
      }
    }
    static get _svgFactory() {
      return shadow(this, "_svgFactory", new DOMSVGFactory());
    }

    show(id, visible) {
      this.#mapping.get(id).classList.toggle("hidden", !visible);
    }
 
    addClass(id, className) {
      this.#mapping.get(id).classList.add(className);
    }
    removeClass(id, className) {
      this.#mapping.get(id).classList.remove(className);
    }
    remove(id) {
      if (this.#parent === null) {
        return;
      }
      this.#mapping.get(id).remove();
      this.#mapping.delete(id);
    }


    render({
        viewport
      }) {
        this.viewport = viewport;
        setLayerDimensions(this.div, viewport);





    //     this.canvas = this.#createCanvas();
    //     const ctx = this.canvas.getContext("2d");
       
    //   console.log("pageLayout: " + JSON.stringify(this.pageLayout));
      for (var i = 0; i < this.pageLayout.length; i++) {
        const layout = this.pageLayout[i];
        console.log("layout: " + JSON.stringify(this.pageLayout[i]));


        const page_width = layout.page_width;
        const page_height = layout.page_height;
        const viewportWidth = this.viewport.width;
        const viewportHeight = this.viewport.height;
        const xScale = viewportWidth/page_width;
        const yScale = viewportHeight/page_height;
        // * PixelsPerInch.PDF_TO_CSS_UNITS
        // const xScale = 2.68;
        // const yScale = 2.68;

        console.log("viewportWidth: " + viewportWidth);
        console.log("viewportHeight: " + viewportHeight);
        console.log("canvasWidth: " + this.canvasWidth);
        console.log("canvasHeight: " + this.canvasHeight);
        console.log("xScale: " + xScale);
        console.log("yScale: " + yScale);

        const x = layout.left * xScale;
        const y = layout.top * yScale;
        const width = layout.width * xScale;
        const height = layout.height  * yScale;
        const edgecolor= this.typeWithColors[layout.type];
        // this.drawRectangle(ctx, x, y, width, height, edgecolor);



        const rect = document.createElement("div");
        rect.style.position = "absolute";
        rect.style.left = x+'px';
        rect.style.top = y+'px';
        rect.style.width = width+'px';
        rect.style.height = height+'px';
        rect.style.border = "2px solid " + edgecolor;

        rect.setAttribute("title", layout.type + "\n" + layout.text);
        rect.classList.add("tooltip");

        // rect.addEventListener("mouseover", evt => {
        //     console.log("mouseover");
        // });
        this.div.append(rect);

      }

        console.log("LayoutAnalyzeLayer render");
      }
    
    destroy() {
      this.#parent = null;
      for (const root of this.#mapping.values()) {
        root.remove();
      }
      this.#mapping.clear();
    }


    #createCanvas() {
        const canvas = document.createElement("canvas");

        canvas.setAttribute("role", "presentation");
        canvas.setAttribute("width", this.canvasWidth);
        canvas.setAttribute("height", this.canvasHeight);
        // canvas.style.width = '816px';
        // canvas.style.height = '1056px';

        // canvas.style.width = canvas.style.height = '100%';
        // canvas.style.position = 'absolute';
        // canvas.className = "annotationLayoutCanvas";
        // canvas.setAttribute("data-l10n-id", "pdfjs-annatation-canvas");
        this.div.append(canvas);
        
        return canvas;
    }

    drawRectangle(ctx, x, y, w, h, color) {
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, w, h);
        }
    
  }

export { LayoutAnalyzeLayer };